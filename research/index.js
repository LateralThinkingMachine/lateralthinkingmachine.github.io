'use strict';

(() => {
  const controls = document.getElementById('research-controls');
  const category = document.getElementById('research-category');
  const search = document.getElementById('research-search');
  const count = document.getElementById('result-count');
  const empty = document.getElementById('research-empty');
  const reset = document.getElementById('reset-research');
  const cards = Array.from(document.querySelectorAll('.research-card'));
  if (!controls || !category || !search || !count || !empty || !reset || cards.length === 0) return;

  const searchable = new Map(cards.map(card => [card, `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase()]));

  const update = () => {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const matchesCategory = category.value === 'all' || card.dataset.category === category.value;
      const matchesSearch = terms.every(term => searchable.get(card).includes(term));
      card.hidden = !(matchesCategory && matchesSearch);
      if (!card.hidden) visible += 1;
    }
    count.textContent = `${visible} ${visible === 1 ? 'article' : 'articles'}`;
    empty.hidden = visible !== 0;
  };

  category.addEventListener('change', update);
  search.addEventListener('input', update);
  search.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || !search.value) return;
    event.preventDefault();
    search.value = '';
    update();
  });
  reset.addEventListener('click', () => {
    category.value = 'all';
    search.value = '';
    update();
    search.focus();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target;
    if (target?.isContentEditable || target?.closest?.('input, textarea, select')) return;
    event.preventDefault();
    search.focus();
  });

  // Keep restored form values, card visibility and the live count in agreement.
  window.addEventListener('pageshow', update);
  update();
  controls.hidden = false;
})();
