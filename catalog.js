(() => {
  const input = document.querySelector('#catalog-search');
  if (!input) return;
  const normalize = value => String(value || '').toLowerCase()
    .replace(/(\d)\s+(mg|mcg|g|ml)\b/g, '$1$2')
    .replace(/[-\u2010-\u2015]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  const cards = [...document.querySelectorAll('[data-catalog-item]')].map(card => ({
    card,
    searchable: normalize([
      card.dataset.search,
      card.querySelector('h2')?.textContent,
      card.querySelector('.catalog-formats')?.textContent
    ].filter(Boolean).join(' '))
  }));
  const clear = document.querySelector("#catalog-clear");
  const update = () => {
    const terms = normalize(input.value).split(' ').filter(Boolean);
    let count = 0;
    cards.forEach(({ card, searchable }) => {
      // Numeric specifications and catalog codes must match complete tokens:
      // 5mg is not 15mg, and TR10 is not TR100. Product-name fragments
      // still work for buyers who have only typed part of a name.
      const words = searchable.split(' ');
      const match = terms.every(term => /^(?:\d+(?:mg|mcg|g|ml)|[a-z]+\d+)$/.test(term)
        ? words.includes(term)
        : searchable.includes(term));
      card.hidden = !match;
      if (match) count++;
    });
    const status = document.querySelector('#catalog-count');
    const empty = document.querySelector('#catalog-empty');
    if (status) status.textContent = `Showing ${count} of ${cards.length} products`;
    if (empty) empty.hidden = count !== 0;
    if (clear) clear.hidden = input.value.length === 0;
  };
  input.addEventListener('input', update);
  clear?.addEventListener('click', () => { input.value = ''; update(); input.focus(); });
  update();
})();

