// Shared gallery: opens the actual local JPEGs, including any replacements.
(() => {
  const tiles = [...document.querySelectorAll('.gallery-tile')];
  const dialog = document.getElementById('photo-lightbox');
  if (!tiles.length || !dialog) return;
  const image = dialog.querySelector('.lightbox-image');
  const count = dialog.querySelector('.lightbox-count');
  const close = dialog.querySelector('.lightbox-close');
  let index = 0, previousFocus = null;
  function show(i) {
    index = (i + tiles.length) % tiles.length;
    const thumb = tiles[index].querySelector('img');
    image.src = thumb.currentSrc || thumb.src;
    image.alt = thumb.alt;
    count.textContent = (index + 1) + ' / ' + tiles.length;
  }
  tiles.forEach((tile, i) => tile.addEventListener('click', () => {
    previousFocus = tile; show(i); dialog.showModal(); close.focus();
  }));
  close.addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    if (previousFocus) previousFocus.focus();
  });
  let startX = null;
  image.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX; }, {passive:true});
  image.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].screenX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  }, {passive:true});
})();
