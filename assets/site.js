(() => {
  const input = document.querySelector('#search');
  if (!input) return;
  const cards = [...document.querySelectorAll('.card')];
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#no-results');
  function update() {
    const query = input.value.trim().toLocaleLowerCase('zh-CN');
    let visible = 0;
    cards.forEach(card => {
      const show = card.dataset.search.toLocaleLowerCase('zh-CN').includes(query);
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `${visible} 篇`;
    empty.hidden = visible !== 0;
  }
  input.addEventListener('input', update);
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      input.focus();
    }
  });
})();
