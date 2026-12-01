'use strict';

(() => {
  const controls = document.getElementById('research-controls');
  const search = document.getElementById('research-search');
  const count = document.getElementById('result-count');
  const empty = document.getElementById('research-empty');
  const reset = document.getElementById('reset-research');
  const cards = Array.from(document.querySelectorAll('.research-card'));
  const buttons = Array.from(document.querySelectorAll('[data-category][aria-pressed]'));
  if (!controls || !search || !count || !empty || !reset || cards.length === 0) return;

  let category = 'all';
  const searchable = new Map(cards.map(card => [card, `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase()]));

  const update = () => {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const matchesCategory = category === 'all' || card.dataset.category === category;
      const matchesSearch = terms.every(term => searchable.get(card).includes(term));
      card.hidden = !(matchesCategory && matchesSearch);
      if (!card.hidden) visible += 1;
    }
    count.textContent = `${visible} ${visible === 1 ? 'article' : 'articles'}`;
    empty.hidden = visible !== 0;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.category === category));
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      category = button.dataset.category;
      update();
    });
  }
  search.addEventListener('input', update);
  reset.addEventListener('click', () => {
    category = 'all';
    search.value = '';
    update();
    search.focus();
  });
  controls.hidden = false;
  update();
})();
