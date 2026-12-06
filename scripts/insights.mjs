import { readFileSync } from 'node:fs';
import { externalServices, icons } from './external-links.mjs';

const template = readFileSync(new URL('../templates/insights.html', import.meta.url), 'utf8');
const origin = 'https://lateralthinkingmachines.ai';
const featuredUrl = '/research/ai-memory-economics/';
const channels = [
  { id: 'research', label: 'Research', href: '/research/', title: 'Website research',
    description: 'Original research, competitive intelligence, methodologies and interactive visualizations.',
    audience: 'Researchers, engineers and enterprise decision-makers' },
  { id: 'x', title: 'Ideas & conversations',
    description: 'Short observations, questions, diagrams and conversations as our research develops.',
    audience: 'The AI community, founders, researchers and early adopters' },
  { id: 'zenn', title: 'Engineering & technology',
    description: 'Technical deep dives into database architecture, Rust, graph theory and AI engineering.',
    audience: 'Japanese developers and technical professionals' },
  { id: 'note', title: 'Humans, technology & philosophy',
    description: 'Japanese essays on lateral thinking, intelligence, memory and creativity in everyday life.',
    audience: 'Japanese general readers' },
  { id: 'medium', title: 'Essays & perspectives',
    description: 'English-language essays and longer arguments connecting research with industry practice.',
    audience: 'International technology and business readers' },
].map(channel => ({ ...externalServices.find(service => service.id === channel.id), ...channel }));
const channelById = new Map(channels.map(channel => [channel.id, channel]));

const localeLabels = {
  en: ['Insights', 'Latest publications', 'Explore all insights'],
  ja: ['インサイト', '最新の投稿', 'すべてのインサイトを見る'],
  'zh-Hans': ['洞察', '最新发布', '查看全部洞察'],
  ko: ['인사이트', '최신 게시물', '모든 인사이트 보기'],
  es: ['Perspectivas', 'Últimas publicaciones', 'Explorar todas las perspectivas'],
  fr: ['Publications', 'Dernières publications', 'Explorer toutes les publications'],
  de: ['Einblicke', 'Neueste Beiträge', 'Alle Einblicke entdecken'],
  'pt-BR': ['Perspectivas', 'Publicações recentes', 'Explorar todas as perspectivas'],
};
const topicChoices = ['AI Memory', 'Graph Databases', 'AI Agents', 'Engineering', 'Human-Computer Interaction', 'Philosophy', 'Lateral Thinking'];
const typeChoices = ['Research', 'Engineering', 'Tutorial', 'Essay', 'Short Post', 'Announcement'];
const collections = [
  { id: 'ai-memory', label: 'AI Memory', description: 'Research and conversations on what agents retain, how they recall it and what that memory costs.' },
  { id: 'lateral-thinking', label: 'Lateral Thinking', description: 'Essays on creativity, human-computer interaction and looking at a question from a different angle.' },
];

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function textFromCard(card, pattern) {
  const value = card.match(pattern)?.[1]?.trim();
  if (!value) throw new Error('Missing research card field: ' + pattern);
  return value.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, name) =>
    ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" })[name]);
}

// Only these researched works have editorial topic/collection assignments.
// Future research cards still enter the library using their own published topic.
const memoryResearch = new Map([
  ['ai-memory-economics', []],
  ['controlled-recall-memory-policy', ['AI Agents']],
  ['ai-memory-landscape', ['Graph Databases', 'AI Agents']],
]);

function researchEntries(html) {
  const rows = [];
  for (const [, attributes, card] of html.matchAll(/<article class="research-card"([^>]*)>([\s\S]*?)<\/article>/g)) {
    const url = textFromCard(card, /<a class="research-card-link" href="([^"]+)"/);
    const work = url.split('/').filter(Boolean).at(-1);
    const topic = textFromCard(card, /<p class="research-card-topic">([^<]+)<\/p>/);
    const topics = memoryResearch.has(work) ? ['AI Memory', topic, ...memoryResearch.get(work)] : [topic];
    rows.push({
      platform: 'research', url, work, topics,
      collection: memoryResearch.has(work) ? 'ai-memory' : '',
      lang: attributes.match(/\bdata-language="([^"]+)"/)?.[1] || 'en',
      type: attributes.match(/\bdata-type="([^"]+)"/)?.[1] || 'Research',
      title: textFromCard(card, /<h3[^>]*>([^<]+)<\/h3>/),
      description: textFromCard(card, /<p class="research-card-description">([^<]+)<\/p>/),
      publishedAt: textFromCard(card, /<time datetime="([^"]+)"/),
    });
  }
  if (!rows.length) throw new Error('No research cards found');
  return rows;
}

const destinations = new Map([
  ['research', /^\/research\/[a-z0-9-]+\/$/],
  ['x', /^https:\/\/x\.com\/atoposdb\/status\/\d+$/i],
  ['zenn', /^https:\/\/zenn\.dev\/atopos\/articles\/[a-z0-9-]+$/i],
  ['note', /^https:\/\/note\.com\/atoposdb\/n\/[a-z0-9]+$/i],
  ['medium', /^https:\/\/(?:medium\.com\/(?:atoposdb|lateral-thinking-machines|@lateralthinkingmachines)\/|lateralthinkingmachines\.medium\.com\/)(?:[a-z0-9-]+-)?[a-f0-9]{12}$/i],
]);

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) return false;
  const day = value.slice(0, 10);
  return Number.isFinite(Date.parse(value)) && Number.isFinite(Date.parse(day))
    && new Date(day).toISOString().startsWith(day);
}

const workId = entry => entry.work || entry.url;
const canonicalLabel = (value, choices) => choices.find(label => label.toLowerCase() === value.toLowerCase()) || value;
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

export function registry(research, external) {
  const seen = new Set();
  const entries = [];
  for (const entry of [...researchEntries(research), ...external]) {
    const valid = typeof entry?.url === 'string' && entry.url === entry.url.trim()
      && destinations.get(entry.platform)?.test(entry.url) && nonempty(entry.title)
      && typeof entry.description === 'string' && nonempty(entry.type) && validDate(entry.publishedAt)
      && Array.isArray(entry.topics) && entry.topics.every(nonempty)
      && (!entry.work || nonempty(entry.work)) && (!entry.collection || nonempty(entry.collection));
    if (!valid) throw new Error('Invalid publication: ' + entry?.url);
    let language;
    try { [language] = Intl.getCanonicalLocales(entry.lang); } catch { /* reported with source URL below */ }
    if (!language || typeof entry.lang !== 'string') throw new Error('Invalid publication language: ' + entry.url);
    const identity = entry.platform === 'medium' ? entry.url.slice(-12).toLowerCase() : entry.url.toLowerCase();
    if (!seen.has(identity)) {
      seen.add(identity);
      entries.push({ ...entry, lang: language, type: canonicalLabel(entry.type, typeChoices),
        topics: [...new Set(entry.topics.map(topic => canonicalLabel(topic, topicChoices)))] });
    }
  }
  // Equal timestamps prefer the first-party edition; otherwise the latest
  // publication of a work represents it in the default feed and home previews.
  return entries.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
    || Number(b.platform === 'research') - Number(a.platform === 'research') || a.url.localeCompare(b.url, 'en'));
}

function editionsByWork(rows) {
  const groups = new Map();
  for (const entry of rows) {
    const id = workId(entry);
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(entry);
  }
  return groups;
}

export function navLabel(locale) {
  return (localeLabels[locale] || localeLabels.en)[0];
}

export function addNav(html, locale = 'en') {
  return html.replace(/^([ \t]*)<a href="\/research\/" hreflang="en"[^>]*>[^<]*<\/a>(?!\n[ \t]*<a href="\/insights\/")/gm,
    (link, indent) => `${link}\n${indent}<a href="/insights/" hreflang="en">${escape(navLabel(locale))}</a>`);
}

function icon(id) {
  const mark = id === 'research' ? '<img src="/favicon-layered-l.png" alt="" width="24" height="24">' : icons[id];
  return `<span class="pub-icon pub-icon-${id}" aria-hidden="true">${mark}</span>`;
}

function languageName(tag, locale = 'en') {
  if (tag === 'und') {
    return ({ en: 'Language unspecified', ja: '言語未確認', 'zh-Hans': '语言未确认', ko: '언어 미확인',
      es: 'Idioma sin confirmar', fr: 'Langue non précisée', de: 'Sprache unbestätigt', 'pt-BR': 'Idioma não confirmado' })[locale];
  }
  return new Intl.DisplayNames([locale], { type: 'language' }).of(tag);
}

function time(entry, locale = 'en') {
  // Preserve the publisher's calendar date even if it included an offset.
  const display = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(entry.publishedAt.slice(0, 10)));
  return `<time datetime="${escape(entry.publishedAt)}">${escape(display)}</time>`;
}

const linkLang = entry => entry.lang === 'und' ? '' : ` hreflang="${escape(entry.lang)}"`;
const contentLang = entry => ` lang="${entry.lang === 'und' ? '' : escape(entry.lang)}"`;

export function renderLatest(rows, locale = 'en') {
  const [, title, more] = localeLabels[locale] || localeLabels.en;
  const groups = [...editionsByWork(rows).values()].slice(0, 3);
  const cards = groups.map(([entry]) => `          <article class="publication-preview-card"><a href="${escape(entry.url)}"${linkLang(entry)}>
            <span class="publication-preview-meta"><span lang="en">${channelById.get(entry.platform).label}</span> · ${escape(languageName(entry.lang, locale))} · ${time(entry, locale)}</span>
            <h3${contentLang(entry)}>${escape(entry.title)}</h3>
          </a></article>`);
  return `
      <section class="publication-preview wrap section-rule" aria-labelledby="latest-publications-title">
        <div class="section-heading"><h2 id="latest-publications-title">${escape(title)}</h2></div>
        <div class="publication-preview-grid">
${cards.join('\n')}
        </div>
        <a class="text-link publication-preview-more" href="/insights/" hreflang="en">${escape(more)}</a>
      </section>
`;
}

function renderCard(entry, i, editions) {
  const { platform, lang, type, topics, title, description, collection, url } = entry;
  const { label } = channelById.get(platform);
  const secondary = editions[0] !== entry;
  const related = editions.filter(edition => edition !== entry).map(edition =>
    `<li><a href="${escape(edition.url)}"${linkLang(edition)}>${channelById.get(edition.platform).label} · ${escape(languageName(edition.lang))}</a> · ${time(edition)}</li>`);
  return `          <article class="publication-card" data-work="${escape(workId(entry))}" data-platform="${platform}" data-language="${escape(lang)}" data-type="${escape(type)}"
            data-topics="${escape(JSON.stringify(topics))}" data-collection="${escape(collection || '')}"
            data-search="${escape([title, description, label, type, ...topics].join(' '))}" data-variant="${secondary}"${secondary ? ' hidden' : ''}>
            <div class="publication-meta">${icon(platform)}<span>${label} · ${escape(type)}</span><span class="publication-language">${escape(languageName(lang))}</span></div>
            <a class="publication-main" href="${escape(url)}"${linkLang(entry)}>
              <h3 id="publication-${i}"${contentLang(entry)}>${escape(title)}</h3>
              ${description ? `<p${contentLang(entry)}>${escape(description)}</p>` : ''}
              <span class="publication-bottom">${time(entry)}<span class="publication-action">${platform === 'research' ? 'Read article' : `Read on ${label} ↗`}</span></span>
            </a>${related.length ? `
            <div class="publication-variants"><span>Other editions</span><ul>${related.join('')}</ul></div>` : ''}
          </article>`;
}

function renderDirectory(channel) {
  const extra = channel.id === 'medium' ? `<p class="medium-publications"><a href="https://medium.com/lateral-thinking-machines">Lateral Thinking Machines</a> for concepts and broader research. <a href="https://medium.com/atoposdb">AtoposDB</a> for technical write-ups about AtoposDB.</p>` : '';
  return `          <article class="channel-card">${icon(channel.id)}<div>
            <h3><a href="${escape(channel.href)}">${channel.label} <span aria-hidden="true">↗</span></a></h3>
            <p class="channel-purpose">${escape(channel.title)}</p><p>${escape(channel.description)}</p>
            <p class="channel-audience">For ${escape(channel.audience.replace(/^The /, 'the '))}.</p>${extra}
          </div></article>`;
}

function selectOptions(values, label = value => value) {
  return ['<option value="all">All</option>', ...[...new Set(values)].sort().map(value =>
    `<option value="${escape(value)}">${escape(label(value))}</option>`)].join('');
}

export function renderInsights(rows, research) {
  const featured = rows.find(entry => entry.url === featuredUrl);
  if (!featured) throw new Error('Missing featured research publication: ' + featuredUrl);
  const groups = editionsByWork(rows);
  // Reuse the published research navigation, including the site language links.
  const header = addNav(research.slice(research.indexOf('<body'), research.indexOf('<main id="main"')).trimEnd())
    .replace(/<body[^>]*>/, '<body id="top" class="insights-page">')
    .replace('href="/research/" hreflang="en" aria-current="page"', 'href="/research/" hreflang="en"')
    .replace('href="/insights/" hreflang="en"', 'href="/insights/" hreflang="en" aria-current="page"')
    .replace(/Research is available in English\.|Research articles retain their original language\./, 'The Insights interface is in English. Each publication retains its original language.')
    .replace(' aria-current="true"', '').replace('<span class="language-current" lang="en">Current language</span>', '');
  const footer = addNav(research.slice(research.indexOf('<footer class="site-footer')).trimEnd())
    .replace('href="/insights/" hreflang="en"', 'href="/insights/" hreflang="en" aria-current="page"');
  const items = [...groups.values()].map(([entry], i) => ({
    '@type': 'ListItem', position: i + 1, url: new URL(entry.url, origin).href, name: entry.title,
  }));
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Insights — Lateral Thinking Machines',
    url: origin + '/insights/', inLanguage: 'en', mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items } };
  const values = {
    header, footer, schema: JSON.stringify(schema).replaceAll('<', '\\u003c'),
    channelLinks: channels.map(c => `<a href="${escape(c.href)}">${icon(c.id)}<span>${c.label}</span></a>`).join('\n          '),
    featuredUrl, featuredDate: time(featured), featuredTitle: escape(featured.title), featuredDescription: escape(featured.description),
    platformTabs: channels.map(c => `<button type="button" data-filter-platform="${c.id}" aria-controls="publication-grid" aria-pressed="false">${icon(c.id)}${c.label}</button>`).join('\n            '),
    topics: selectOptions([...topicChoices, ...rows.flatMap(e => e.topics)]), types: selectOptions([...typeChoices, ...rows.map(e => e.type)]),
    languages: selectOptions(rows.map(e => e.lang), tag => languageName(tag)),
    count: `${groups.size} ${groups.size === 1 ? 'entry' : 'entries'}`,
    cards: rows.map((entry, i) => renderCard(entry, i, groups.get(workId(entry)))).join('\n'),
    collections: collections.map(c => `<a href="?collection=${c.id}#library-title" data-collection-link="${c.id}" data-label="${escape(c.label)}"><h3>${escape(c.label)} <span aria-hidden="true">→</span></h3><p>${escape(c.description)}</p></a>`).join('\n          '),
    directory: channels.map(renderDirectory).join('\n'),
    staticCollections: collections.map(c => {
      const works = editionsByWork(rows.filter(entry => entry.collection === c.id));
      const links = [...works.values()].map(([entry]) =>
        `<li><a href="${escape(entry.url)}"${linkLang(entry)}${contentLang(entry)}>${escape(entry.title)}</a></li>`);
      return `<div><h3>${escape(c.label)}</h3><ul class="collection-reading-list">${links.join('')}</ul></div>`;
    }).join('\n'),
  };
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) throw new Error('Unknown Insights template field: ' + key);
    return values[key];
  });
}
