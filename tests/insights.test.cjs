'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const research = read('research/index.html');
const external = JSON.parse(read('scripts/publications.json'));
const hub = import('../scripts/insights.mjs');

test('the static library and eight localized previews use the same current registry', async () => {
  const { registry, renderInsights, renderLatest } = await hub;
  const rows = registry(research, external);
  const html = read('insights/index.html');
  assert.equal(html, renderInsights(rows, research));
  const works = new Set(rows.map(entry => entry.work || entry.url));
  const cards = [...html.matchAll(/<article class="publication-card"[^>]*>/gs)].map(match => match[0]);
  assert.equal(cards.length, rows.length);
  assert.equal(cards.filter(card => !card.endsWith(' hidden>')).length, works.size);
  const structured = JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1]);
  assert.equal(structured.mainEntity.itemListElement.length, works.size);
  assert.ok(rows.filter(e => e.platform === 'research').length >= 3);
  for (const e of rows) assert.ok(html.includes(e.url), e.url);
  for (const id of ['research', 'x', 'zenn', 'note', 'medium']) {
    assert.ok(html.includes('data-filter-platform="' + id + '"'));
    assert.ok(html.includes('pub-icon-' + id));
  }
  assert.ok(html.includes('href="/insights/" hreflang="en" aria-current="page"'));
  assert.doesNotMatch(html, /Illustrative entry|Placeholder publication/);
  assert.match(html, /<fieldset id="publication-controls" disabled>/);
  const fallback = html.match(/<noscript><div class="collection-grid">([\s\S]*?)<\/noscript>/)[1];
  assert.match(fallback, /<h3>AI Memory<\/h3>/);
  assert.match(fallback, /<h3>Lateral Thinking<\/h3>/);
  assert.ok(fallback.includes('href="/research/ai-memory-economics/"'));
  for (const [prefix, lang] of [['', 'en'], ['ja/', 'ja'], ['zh-hans/', 'zh-Hans'], ['ko/', 'ko'], ['es/', 'es'], ['fr/', 'fr'], ['de/', 'de'], ['pt-br/', 'pt-BR']]) {
    const preview = renderLatest(rows, lang);
    assert.ok(read(prefix + 'index.html').includes(preview), prefix);
    assert.equal((preview.match(/class="publication-preview-card"/g) || []).length, 3);
  }
});

test('edition identity handles Medium aliases, chronological offsets, and language metadata', async () => {
  const { registry, renderInsights, renderLatest } = await hub;
  const first = { ...external.find(e => e.platform === 'medium'),
    url: 'https://medium.com/atoposdb/corrections-adcb12345678',
    publishedAt: '2026-12-05T01:00:00+09:00', lang: 'fr-ca', title: 'Ma version mise à jour' };
  const alias = { ...first, url: 'https://lateralthinkingmachines.medium.com/same-story-adcb12345678' };
  const second = { ...external.find(e => e.platform === 'x'), url: 'https://x.com/AtoposDB/status/1',
    title: 'Conversation', publishedAt: '2026-12-04T18:00:00Z', lang: 'und' };
  // Keep this ordering fixture independent of new real publications.
  const earlierResearch = research.replace(/datetime="[^"]+"/g, 'datetime="2026-11-29"');
  const rows = registry(earlierResearch, [first, alias, second]);
  assert.equal(rows.filter(e => e.platform === 'medium').length, 1);
  assert.equal(rows[0].url, second.url);
  assert.equal(rows[1].lang, 'fr-CA');
  const html = renderInsights(rows, research);
  assert.match(html, /<option value="fr-CA">Canadian French<\/option>/);
  assert.ok(html.includes('class="featured-link" href="/research/ai-memory-economics/"'));
  const preview = renderLatest(rows);
  assert.ok(preview.includes(first.url));
  assert.ok(preview.includes('Canadian French'));
  assert.ok(preview.includes('Language unspecified'));
  assert.ok(!preview.includes('hreflang="und"'));
});

test('first-party Japanese engineering articles retain language, format and stable work identity', async () => {
  const { registry, renderLatest } = await hub;
  const rows = registry(research, external);
  const article = rows.find(entry => entry.url === '/research/json-hash-evidence-binding/');
  assert.ok(article);
  assert.equal(article.lang, 'ja');
  assert.equal(article.type, 'Engineering');
  assert.equal(article.work, 'json-hash-evidence-binding');
  const original = rows.find(entry => entry.url === '/research/controlled-recall-memory-policy/');
  assert.equal(original.lang, 'en');
  assert.equal(original.type, 'Research');
  const preview = renderLatest([article]);
  assert.match(preview, /hreflang="ja"/);
  assert.match(preview, /Japanese/);
});

test('invalid records fail the build and feed text is always rendered as text', async () => {
  const { registry, renderInsights } = await hub;
  const original = external.find(entry => entry.platform === 'x');
  for (const changed of [{ url: 'javascript:invalid' }, { url: 'https://x.com/another-account/status/1' },
    { publishedAt: '2026-02-31' }, { lang: 'no markup"' }, { topics: [{}] }, { title: '' }]) {
    assert.throws(() => registry(research, [{ ...original, ...changed }]), /Invalid publication/);
  }
  const content = '</script><b>untrusted text</b>';
  const rows = registry(research, [{ ...original, title: content, topics: [content] }]);
  const html = renderInsights(rows, research);
  assert.ok(html.includes('&lt;/script&gt;&lt;b&gt;untrusted text&lt;/b&gt;'));
  assert.ok(!html.includes(content));
});

// Exercise the shipped client with two editions of one work and a separate
// essay in its collection. Simulate DOM events and browser history only.
function filters(query) {
  function element(extra = {}) {
    return { value: '', listeners: {}, attrs: {}, ...extra,
      addEventListener(name, listener) { this.listeners[name] = listener; },
      emit(name) { this.listeners[name](); },
      setAttribute(name, value) { this.attrs[name] = value; },
      focus() { this.focused = true; },
    };
  }
  const cards = [
    { work: 'memory', platform: 'medium', language: 'ja', type: 'Essay', search: '別の視点', topics: ['AI Memory'] },
    { work: 'other', platform: 'note', language: 'ja', type: 'Essay', search: '日記', topics: ['Philosophy'] },
    { work: 'memory', platform: 'research', language: 'en', type: 'Research', search: 'Evidence and correction', topics: ['AI Memory'] },
  ].map(data => element({ dataset: { ...data, collection: 'ai-memory', topics: JSON.stringify(data.topics) } }));
  const tabs = ['all', 'research', 'x', 'zenn', 'note', 'medium'].map(filterPlatform => element({ dataset: { filterPlatform } }));
  const ids = new Map(['controls', 'grid', 'count', 'empty', 'empty-reset', 'reset', 'search', 'topic', 'type', 'language']
    .map(name => ['publication-' + name, element()]));
  const field = name => ids.get('publication-' + name);
  field('grid').querySelectorAll = () => cards;
  field('controls').querySelectorAll = () => tabs;
  field('controls').disabled = true;
  for (const [name, options] of [['type', ['Essay', 'Research']], ['topic', ['AI Memory', 'Philosophy']], ['language', ['en', 'ja']]]) {
    field(name).options = ['all', ...options].map(value => ({ value }));
  }
  const location = new URL('https://example.test/insights/' + query);
  const history = { state: null, replaceState(_state, _title, url) { location.href = url; } };
  const window = element();
  const document = { getElementById: id => ids.get(id), querySelectorAll: () =>
    [{ dataset: { collectionLink: 'ai-memory', label: 'AI Memory' } }] };
  vm.runInNewContext(read('insights/index.js'), { document, window, location, history, URL, URLSearchParams });
  const active = () => cards.filter(c => !c.hidden).map(c => c.dataset.platform);
  const select = (name, value) => { field(name).value = value; field(name).emit('change'); };
  const tab = platform => tabs.find(button => button.dataset.filterPlatform === platform);
  return { active, field, select, tab, window, location };
}

test('filters match individual editions before grouping and preserve collection and URL state', () => {
  const view = filters('?collection=ai-memory&utm_source=research#library-title');
  assert.equal(view.field('controls').disabled, false);
  assert.deepEqual(view.active(), ['medium', 'note']);
  view.select('language', 'en');
  assert.deepEqual(view.active(), ['research']);
  view.select('type', 'Research');
  view.select('topic', 'AI Memory');
  view.field('search').value = 'CORRECTION evidence';
  view.field('search').emit('input');
  assert.deepEqual(view.active(), ['research']);
  view.tab('medium').emit('click');
  assert.deepEqual(view.active(), []);
  assert.equal(view.field('empty').hidden, false);
  assert.equal(view.field('count').textContent, '0 entries · AI Memory');
  assert.equal(view.location.searchParams.get('collection'), 'ai-memory');
  assert.equal(view.location.searchParams.get('q'), 'CORRECTION evidence');
  assert.equal(view.tab('medium').attrs['aria-pressed'], 'true');
  view.field('empty-reset').emit('click');
  assert.deepEqual(view.active(), ['medium', 'note']);
  assert.equal(view.field('search').focused, true);
  assert.equal(view.location.search, '?utm_source=research');
  assert.equal(view.location.hash, '#library-title');
  view.location.search = '?type=research&q=evidence';
  view.window.emit('popstate');
  assert.deepEqual(view.active(), ['research']);
  view.field('search').value = 'restored browser value';
  view.window.emit('pageshow');
  assert.equal(view.field('search').value, 'evidence');
});
