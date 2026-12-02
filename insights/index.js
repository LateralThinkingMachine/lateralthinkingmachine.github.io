(() => {
  'use strict';

  const controls = document.getElementById('publication-controls');
  const grid = document.getElementById('publication-grid');
  if (!controls || !grid) return;
  const count = document.getElementById('publication-count');
  const empty = document.getElementById('publication-empty');
  const search = document.getElementById('publication-search');
  const tabs = [...controls.querySelectorAll('[data-filter-platform]')];
  const selects = new Map(['topic', 'type', 'language'].map(name =>
    [name, document.getElementById('publication-' + name)]));
  const collections = new Map([...document.querySelectorAll('[data-collection-link]')].map(link =>
    [link.dataset.collectionLink, link.dataset.label]));
  const normalize = text => text.normalize('NFKC').toLowerCase();
  const cards = [...grid.querySelectorAll('.publication-card')].map(card => ({
    card, data: card.dataset, topics: JSON.parse(card.dataset.topics), searchText: normalize(card.dataset.search),
  }));
  let platform = 'all';
  let collection = '';

  function render() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    const seen = new Set();
    let visible = 0;
    // Card order is newest first. Match each edition against all criteria
    // before choosing the first matching representative of a work.
    for (const { card, data, topics, searchText } of cards) {
      const matches = (platform === 'all' || platform === data.platform)
        && (!collection || data.collection === collection)
        && (selects.get('topic').value === 'all' || topics.includes(selects.get('topic').value))
        && (selects.get('type').value === 'all' || selects.get('type').value === data.type)
        && (selects.get('language').value === 'all' || selects.get('language').value === data.language)
        && terms.every(term => searchText.includes(term));
      card.hidden = !matches || (platform === 'all' && seen.has(data.work));
      if (!card.hidden) {
        seen.add(data.work);
        visible++;
      }
    }
    for (const button of tabs) button.setAttribute('aria-pressed', String(button.dataset.filterPlatform === platform));
    count.textContent = `${visible} ${visible === 1 ? 'entry' : 'entries'}${collection ? ' · ' + collections.get(collection) : ''}`;
    empty.hidden = visible > 0;
  }

  function restoreFromUrl() {
    const params = new URLSearchParams(location.search);
    const requested = params.get('platform');
    platform = tabs.some(button => button.dataset.filterPlatform === requested) ? requested : 'all';
    collection = collections.has(params.get('collection')) ? params.get('collection') : '';
    for (const [key, select] of selects) {
      const option = [...select.options].find(item => normalize(item.value) === normalize(params.get(key) || 'all'));
      select.value = option?.value || 'all';
    }
    search.value = params.get('q') || '';
    render();
  }

  function update() {
    const url = new URL(location.href);
    const filters = new Map([...selects].map(([name, select]) => [name, select.value]));
    filters.set('platform', platform);
    filters.set('collection', collection);
    filters.set('q', search.value.trim());
    for (const [key, value] of filters) {
      if (value && (key === 'q' || value !== 'all')) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url.href);
    render();
  }

  function reset() {
    platform = 'all';
    collection = '';
    search.value = '';
    for (const select of selects.values()) select.value = 'all';
    update();
    search.focus();
  }

  for (const button of tabs) button.addEventListener('click', () => {
    platform = button.dataset.filterPlatform;
    update();
  });
  for (const select of selects.values()) select.addEventListener('change', update);
  search.addEventListener('input', update);
  document.getElementById('publication-reset').addEventListener('click', reset);
  document.getElementById('publication-empty-reset').addEventListener('click', reset);
  window.addEventListener('popstate', restoreFromUrl);
  window.addEventListener('pageshow', restoreFromUrl);
  restoreFromUrl();
  controls.disabled = false;
})();
