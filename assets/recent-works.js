(function () {
  const nav = document.querySelector('.recent-works-filters');
  const tiles = document.querySelectorAll('.recent-works-tile');
  let active = null;

  function setActive(button, on) {
    button.classList.toggle('is-active', on);
    button.setAttribute('aria-pressed', on);

    if (on) button.dataset.defaultTitle = button.title;
    button.title = on ? 'Click to clear filter' : button.dataset.defaultTitle;
  }

  nav.addEventListener('click', (event) => {
    const clicked = event.target.closest('.filter-btn');
    if (!clicked) return;

    // Turn off the old button, then toggle the clicked one
    if (active) setActive(active, false);
    active = (clicked === active) ? null : clicked;
    if (active) setActive(active, true);

    // Show every tile if no filter, otherwise only tiles with the tag
    const tag = active?.dataset.filter;
    tiles.forEach((tile) => {
      const tileTags = (tile.dataset.tags || '').split(' ');
      tile.hidden = Boolean(tag) && !tileTags.includes(tag);
    });
  });
})();

