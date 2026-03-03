export function initCarouselZoom() {
  const cards       = document.querySelectorAll('.carousel-card');
  const zoomPreview = document.getElementById('zoomPreview');
  const zoomImg     = document.getElementById('zoomImg');
  if (!zoomPreview || !zoomImg) return;

  const OFFSET_X = 20;
  const OFFSET_Y = -110;

  function positionZoom(e) {
    const pw = zoomPreview.offsetWidth  || 320;
    const ph = zoomPreview.offsetHeight || 220;
    let left = e.clientX + OFFSET_X;
    let top  = e.clientY + OFFSET_Y;
    if (left + pw > window.innerWidth  - 16) left = e.clientX - pw - OFFSET_X;
    if (top < 16) top = 16;
    if (top + ph > window.innerHeight - 16) top = window.innerHeight - ph - 16;
    zoomPreview.style.left = left + 'px';
    zoomPreview.style.top  = top  + 'px';
  }

  cards.forEach(card => {
    const zoomSrc = card.dataset.zoom;
    if (!zoomSrc) return;
    card.addEventListener('mouseenter', e => {
      zoomImg.src = zoomSrc;
      positionZoom(e);
      zoomPreview.classList.add('visible');
    });
    card.addEventListener('mousemove', positionZoom);
    card.addEventListener('mouseleave', () => zoomPreview.classList.remove('visible'));
  });
}
