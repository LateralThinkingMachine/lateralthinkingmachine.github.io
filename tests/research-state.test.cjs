"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const indexSource = read("research/index.js");
const exampleSource = read("research/controlled-recall-memory-policy/example.js");
const landscapeHTML = read("research/ai-memory-landscape/index.html");
const landscapeSource = landscapeHTML.match(/<script>([\s\S]*?)<\/script>/)[1];
const panelData = JSON.parse(landscapeHTML.match(/<script id="selection-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
const aliases = JSON.parse(landscapeHTML.match(/<script id="route-aliases"[^>]*>([\s\S]*?)<\/script>/)[1]);
const decode = value => value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt);/gi, (_, entity) => {
  if (entity.startsWith("#x")) return String.fromCodePoint(parseInt(entity.slice(2), 16));
  if (entity.startsWith("#")) return String.fromCodePoint(Number(entity.slice(1)));
  return { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" }[entity];
});
const attributes = source => Object.fromEntries([...source.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map(([, key, value]) => [key, decode(value)]));

// Event/DOM primitives only: the production scripts determine all transitions.
class Events {
  listeners = new Map();
  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(callback);
  }
  emit(type, values = {}) {
    const event = { target: this, button: 0, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...values };
    for (const callback of this.listeners.get(type) || []) callback(event);
    return event;
  }
}

function dom() {
  const document = new Events();
  const window = new Events();
  const ids = new Map();
  class Element extends Events {
    constructor({ id, tag = "div", classes = "", value = "", text = "", dataset = {}, hidden = false } = {}) {
      super();
      Object.assign(this, { id, tag, value, dataset, hidden, open: false, scrolls: 0, children: [], parent: null });
      this.attributes = new Map();
      this.text = text;
      const names = new Set(classes.split(/\s+/).filter(Boolean));
      this.classList = {
        contains: name => names.has(name),
        add: name => names.add(name),
        remove: name => names.delete(name),
        toggle: (name, force) => {
          const next = force ?? !names.has(name);
          if (next) names.add(name); else names.delete(name);
          return next;
        },
      };
      if (id) ids.set(id, this);
    }
    setAttribute(name, value) { this.attributes.set(name, String(value)); }
    getAttribute(name) { return this.attributes.get(name) ?? null; }
    hasAttribute(name) { return this.attributes.has(name); }
    focus() { document.activeElement = this; }
    scrollIntoView() { this.scrolls += 1; }
    append(...children) {
      for (const child of children) { child.parent = this; this.children.push(child); }
    }
    replaceChildren(...children) { this.text = ""; this.children = []; this.append(...children); }
    get textContent() { return this.text + this.children.map(child => child.textContent).join(""); }
    set textContent(value) { this.text = String(value); this.children = []; }
    querySelector(selector) {
      if (selector === "summary") return this.summary ?? null;
      throw new Error(`Unexpected element selector ${selector}`);
    }
    closest(selector) {
      if (selector === "a.record-link") {
        for (let element = this; element; element = element.parent) {
          if (element.tag === "a" && element.classList.contains("record-link")) return element;
        }
        return null;
      }
      if (selector === "input, textarea, select") return ["input", "textarea", "select"].includes(this.tag) ? this : null;
      throw new Error(`Unexpected closest selector ${selector}`);
    }
  }
  document.getElementById = id => ids.get(id) ?? null;
  document.createElement = tag => new Element({ tag });
  document.createTextNode = text => new Element({ tag: "#text", text });
  document.activeElement = null;
  return { document, window, ids, Element };
}

function example({ person = "reviewer", view = "then" } = {}) {
  const h = dom();
  const { Element } = h;
  const fields = Object.fromEntries(["policy-example", "example-person", "example-view", "example-label", "example-title", "example-output", "example-boundary"].map(id => [id, new Element({ id })]));
  fields["example-person"].value = person;
  fields["example-view"].value = view;
  const controls = new Element({ hidden: true });
  const result = new Element();
  fields["example-label"].textContent = "Current access permits this view";
  fields["example-output"].textContent = "The retained forecast version says 50,000 orders.";
  fields["policy-example"].querySelector = selector => ({ ".example-controls": controls, ".example-result": result })[selector];
  vm.runInNewContext(exampleSource, { document: h.document, window: h.window });
  return { ...h, fields, controls, result };
}

test("the teaching example renders all four restored control combinations before enabling interaction", () => {
  for (const person of ["reviewer", "former"]) {
    for (const view of ["then", "corrected"]) {
      const h = example({ person, view });
      assert.equal(h.controls.hidden, false);
      assert.equal(h.result.dataset.denied, String(person === "former"));
      const output = h.fields["example-output"].textContent;
      if (person === "former") {
        assert.match(output, /history is not returned/);
        assert.doesNotMatch(output, /50,000|5,000|\$100,000/);
      } else {
        assert.match(output, view === "then" ? /50,000/ : /5,000/);
        assert.match(output, /\$100,000/);
      }
    }
  }
});

test("the teaching example reconciles late form restoration and current permission changes", () => {
  const h = example();
  h.fields["example-person"].value = "former";
  h.fields["example-view"].value = "corrected";
  h.window.emit("pageshow", { persisted: true });
  assert.equal(h.result.dataset.denied, "true");
  assert.match(h.fields["example-title"].textContent, /does not restore access/);
  h.fields["example-person"].value = "reviewer";
  h.fields["example-person"].emit("change");
  assert.equal(h.result.dataset.denied, "false");
  assert.match(h.fields["example-output"].textContent, /5,000/);
});

function index({ category = "all", search = "" } = {}) {
  const h = dom();
  const { Element } = h;
  const fields = Object.fromEntries(["research-controls", "research-category", "research-search", "result-count", "research-empty", "reset-research"].map(id => [id, new Element({ id })]));
  fields["research-controls"].hidden = true;
  fields["research-category"].value = category;
  fields["research-search"].value = search;
  fields["research-search"].tag = "input";
  const cards = [
    new Element({ text: "Controlled recall and memory policy", dataset: { category: "memory-policy", search: "permissions history" } }),
    new Element({ text: "The AI memory landscape", dataset: { category: "landscape", search: "comparison history" } }),
  ];
  h.document.querySelectorAll = selector => { assert.equal(selector, ".research-card"); return cards; };
  vm.runInNewContext(indexSource, { document: h.document, window: h.window });
  return { ...h, fields, cards };
}

test("research filters use both category and all query terms, recover from no results, and restore focus", () => {
  const h = index({ search: "MEMORY history" });
  assert.equal(h.fields["result-count"].textContent, "2 articles");
  h.fields["research-category"].value = "landscape";
  h.fields["research-search"].value = "permissions";
  h.fields["research-search"].emit("input");
  assert.equal(h.fields["result-count"].textContent, "0 articles");
  assert.equal(h.fields["research-empty"].hidden, false);
  h.fields["research-search"].emit("keydown", { key: "Escape" });
  assert.equal(h.fields["research-category"].value, "landscape", "Escape clears only the query");
  assert.equal(h.fields["result-count"].textContent, "1 article");
  h.fields["reset-research"].emit("click");
  assert.equal(h.fields["research-category"].value, "all");
  assert.equal(h.fields["result-count"].textContent, "2 articles");
  assert.equal(h.document.activeElement, h.fields["research-search"]);
  h.fields["research-category"].value = "memory-policy";
  h.window.emit("pageshow", { persisted: true });
  assert.deepEqual(h.cards.map(card => card.hidden), [false, true]);
});

test("the research search shortcut respects editing, composition, and modifier keys", () => {
  const h = index();
  const outside = new h.Element();
  for (const values of [{ target: h.fields["research-search"] }, { target: outside, isComposing: true }, { target: outside, ctrlKey: true }, { target: outside, metaKey: true }]) {
    const event = h.document.emit("keydown", { key: "/", ...values });
    assert.equal(event.defaultPrevented, false);
    assert.equal(h.document.activeElement, null);
  }
  assert.equal(h.document.emit("keydown", { key: "/", target: outside }).defaultPrevented, true);
  assert.equal(h.document.activeElement, h.fields["research-search"]);
});

function landscape({ hash = "", offering = "duckdb_duckpgq", search = "", category = "" } = {}) {
  const h = dom();
  const { Element } = h;
  const location = new URL("https://lateralthinkingmachines.ai/research/ai-memory-landscape/" + hash);
  const frames = [];
  const history = { entries: [], pushState(_state, _title, url) { this.entries.push(url); location.href = new URL(url, location.href).href; } };
  const fields = Object.fromEntries(["selection-data", "route-aliases", "offering-select", "selected-panel", "search", "category", "record-count", "no-results", "reset", "expand", "collapse", "method", "pending"].map(id => [id, new Element({ id })]));
  fields["selection-data"].textContent = JSON.stringify(panelData);
  fields["route-aliases"].textContent = JSON.stringify(aliases);
  fields["offering-select"].value = offering;
  fields.search.value = search;
  fields.category.value = category;
  const records = [...landscapeHTML.matchAll(/<details\b([^>]*class="product-record"[^>]*)>/g)].map(([, source]) => {
    const attrs = attributes(source);
    const record = new Element({ id: attrs.id, classes: "product-record", dataset: { id: attrs["data-id"], category: attrs["data-category"], search: attrs["data-search"] } });
    record.summary = new Element({ tag: "summary" });
    return record;
  });
  const references = [...landscapeHTML.matchAll(/<details\b([^>]*class="reference-record"[^>]*)>/g)].map(([, source]) => {
    const attrs = attributes(source);
    const record = new Element({ id: attrs.id, classes: "reference-record" });
    record.summary = new Element({ tag: "summary" });
    return record;
  });
  const labels = records.map(record => new Element({ classes: "product-label", dataset: { id: record.dataset.id } }));
  const explorer = new Element();
  const chart = new Element();
  const controls = Array.from({ length: 3 }, () => new Element({ hidden: true }));
  h.document.querySelector = selector => ({ ".explorer": explorer, ".chart-viewport svg": chart })[selector] ?? null;
  h.document.querySelectorAll = selector => ({ ".product-record": records, ".product-label": labels, "[data-landscape-controls]": controls, ".product-record>summary, .reference-record>summary": [...records, ...references].map(record => record.summary) })[selector] ?? [];
  vm.runInNewContext(landscapeSource, { document: h.document, window: h.window, location, history, URL, requestAnimationFrame: callback => frames.push(callback) });
  const flush = () => { while (frames.length) frames.shift()(); };
  const link = (hash, options = {}) => Object.assign(new Element({ tag: "a", classes: "record-link" }), { href: new URL(hash, location.href).href, target: "", ...options });
  const getRecord = id => h.ids.get("profile-" + id);
  const changeHash = hash => { location.hash = hash; h.window.emit("popstate"); h.window.emit("hashchange"); };
  return { ...h, fields, records, references, labels, explorer, chart, controls, location, history, flush, link, getRecord, changeHash };
}

test("landscape restoration keeps the select, panel, highlight, filters and live count consistent", () => {
  const h = landscape({ offering: "graphiti", search: "graphiti", category: "FW" });
  assert.ok(h.controls.every(control => !control.hidden));
  assert.equal(h.chart.getAttribute("role"), "group");
  assert.match(h.fields["selected-panel"].textContent, /^Graphiti/);
  assert.equal(h.labels.filter(label => label.getAttribute("aria-pressed") === "true").length, 1);
  assert.equal(h.labels.find(label => label.dataset.id === "graphiti").classList.contains("is-selected"), true);
  const visible = h.records.filter(record => !record.hidden);
  assert.ok(visible.length > 0);
  assert.ok(visible.every(record => record.dataset.category === "FW" && record.dataset.search.includes("graphiti")));
  assert.equal(h.fields["record-count"].textContent, `${visible.length} of 31 offering records`);
  h.fields["offering-select"].value = "xtdb";
  h.fields.search.value = "not-a-real-offering-xyz";
  h.window.emit("pageshow", { persisted: true });
  assert.match(h.fields["selected-panel"].textContent, /^XTDB/);
  assert.equal(h.fields["no-results"].hidden, false);
  h.fields.reset.emit("click");
  assert.equal(h.records.filter(record => !record.hidden).length, 31);
  assert.equal(h.fields["no-results"].hidden, true);
});

test("landscape expand matches and collapse all preserve the visibility/open-state distinction", () => {
  const h = landscape({ category: "FW" });
  h.fields.expand.emit("click");
  assert.ok(h.records.every(record => record.open === !record.hidden));
  const framework = h.records.find(record => record.dataset.category === "FW");
  h.fields.category.value = "DB";
  h.fields.category.emit("change");
  assert.equal(framework.hidden, true);
  assert.equal(framework.open, true, "filtering preserves the record's disclosure state");
  h.fields.collapse.emit("click");
  assert.ok(h.records.every(record => !record.open));
});

test("chart keyboard activation synchronizes selection and transfers focus to the detail panel", () => {
  const h = landscape();
  const label = h.labels.find(label => label.dataset.id === "xtdb");
  assert.equal(label.getAttribute("role"), "button");
  assert.equal(label.emit("keydown", { key: " " }).defaultPrevented, true);
  assert.equal(h.fields["offering-select"].value, "xtdb");
  assert.equal(h.document.activeElement, h.fields["selected-panel"]);
  assert.equal(label.getAttribute("aria-pressed"), "true");
});

test("explicit deep links win on new loads; restored BFCache views retain later in-page choices", () => {
  const h = landscape({ hash: "#neo4j_db", offering: "graphiti", search: "graphiti", category: "FW" });
  h.flush();
  assert.equal(h.getRecord("neo4j_database").open, true);
  assert.equal(h.fields["offering-select"].value, "neo4j_database");
  assert.equal(h.fields.search.value, "");
  assert.equal(h.fields.category.value, "");
  h.fields["offering-select"].value = "xtdb";
  h.fields.category.value = "MS";
  h.window.emit("pageshow", { persisted: false });
  assert.equal(h.fields["offering-select"].value, "neo4j_database", "new-document fragment wins over late form restoration");
  assert.equal(h.fields.category.value, "");
  h.fields["offering-select"].value = "xtdb";
  h.fields.category.value = "DB";
  h.window.emit("pageshow", { persisted: true });
  h.window.emit("popstate");
  h.window.emit("hashchange");
  assert.equal(h.fields["offering-select"].value, "xtdb", "unchanged history notifications do not replay the fragment");
  assert.equal(h.fields.category.value, "DB");
  h.changeHash("#profile-zep");
  assert.equal(h.fields["offering-select"].value, "zep");
  assert.equal(h.fields.category.value, "");
  assert.equal(h.getRecord("zep").scrolls, 1, "popstate and hashchange are one effective transition");
  h.changeHash("#mem0");
  assert.equal(h.ids.get("reference-mem0").open, true);
  assert.doesNotThrow(() => h.changeHash("#%E0%A4%A"));
});

test("record links retain native modified-click behavior and focus opened records on direct activation", () => {
  for (const modifier of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }, { defaultPrevented: true }]) {
    const h = landscape();
    h.document.emit("click", { target: h.link("#profile-xtdb"), ...modifier });
    assert.equal(h.history.entries.length, 0);
    assert.equal(h.getRecord("xtdb").open, false);
    assert.equal(h.document.activeElement, null);
  }
  const h = landscape({ search: "graphiti", category: "FW" });
  const nativeLink = h.link("#profile-xtdb", { target: "_blank" });
  assert.equal(h.document.emit("click", { target: nativeLink }).defaultPrevented, false);
  const event = h.document.emit("click", { target: h.link("#profile-xtdb") });
  assert.equal(event.defaultPrevented, true);
  assert.equal(h.location.hash, "#profile-xtdb");
  assert.equal(h.getRecord("xtdb").hidden, false);
  assert.equal(h.getRecord("xtdb").open, true);
  assert.equal(h.document.activeElement, h.getRecord("xtdb").summary);
  h.document.emit("click", { target: h.link("#profile-xtdb") });
  assert.equal(h.history.entries.length, 1, "activating the same fragment does not add a duplicate history entry");
  assert.equal(h.document.emit("click", { target: h.link("#missing-record") }).defaultPrevented, false);
});

test("a late first-load pageshow cannot undo a newer reader choice", () => {
  const h = landscape({ hash: "#profile-neo4j_database" });
  h.flush();
  h.fields["offering-select"].value = "xtdb";
  h.fields["offering-select"].emit("change");
  h.fields.search.value = "not-a-real-offering-xyz";
  h.fields.search.emit("input");
  h.window.emit("pageshow", { persisted: false });
  assert.equal(h.fields["offering-select"].value, "xtdb");
  assert.equal(h.fields.search.value, "not-a-real-offering-xyz");
  assert.equal(h.fields["no-results"].hidden, false);

  const early = landscape({ hash: "#profile-neo4j_database" });
  early.fields["offering-select"].value = "xtdb";
  early.fields["offering-select"].emit("change");
  early.flush();
  assert.equal(early.fields["offering-select"].value, "xtdb", "queued initialization cannot override a newer action");

  const disclosure = landscape({ hash: "#profile-neo4j_database" });
  disclosure.flush();
  const record = disclosure.getRecord("neo4j_database");
  record.summary.emit("click");
  record.open = false;
  disclosure.window.emit("pageshow", { persisted: false });
  assert.equal(record.open, false, "a disclosure closed by the reader stays closed");
});

test("landscape static markup supplies a consistent readable fallback without dead interactive controls", () => {
  const controls = [...landscapeHTML.matchAll(/<div\b[^>]*data-landscape-controls[^>]*>/g)].map(match => match[0]);
  assert.equal(controls.length, 3);
  assert.ok(controls.every(tag => /\bhidden\b/.test(tag)));
  assert.match(landscapeHTML, /<option value="duckdb_duckpgq" selected>DuckDB \+ DuckPGQ<\/option>/);
  const labels = [...landscapeHTML.matchAll(/<g class="product-label"[^>]*>/g)].map(match => match[0]);
  assert.equal(labels.length, 31);
  assert.ok(labels.every(tag => !/\b(?:role|tabindex)=/.test(tag)));
  assert.equal([...landscapeHTML.matchAll(/<details\b[^>]*class="product-record"/g)].length, 31, "native disclosures remain readable without scripts");
});
