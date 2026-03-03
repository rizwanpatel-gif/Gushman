export function initCarousel() {
  const track   = document.getElementById('carouselTrack');
  const outer   = document.getElementById('carouselOuter');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  if (!track || !outer) return;

  const cards = track.querySelectorAll('.carousel-card');
  let offset      = 0;
  let isDragging  = false;
  let startX      = 0;
  let startOffset = 0;

  const getCardWidth  = () => (cards[0] ? cards[0].offsetWidth + 20 : 280);
  const getMaxOffset  = () => Math.max(0, track.scrollWidth - outer.offsetWidth);

  function applyOffset(val) {
    offset = Math.max(0, Math.min(val, getMaxOffset()));
    track.style.transform = `translateX(-${offset}px)`;
  }

  if (prevBtn) prevBtn.addEventListener('click', () => applyOffset(offset - getCardWidth()));
  if (nextBtn) nextBtn.addEventListener('click', () => applyOffset(offset + getCardWidth()));

  // Mouse drag
  outer.addEventListener('mousedown', e => {
    isDragging  = true;
    startX      = e.clientX;
    startOffset = offset;
    track.style.transition = 'none';
    outer.style.cursor = 'grabbing';
  });
  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    applyOffset(startOffset + (startX - e.clientX));
  });
  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = 'transform 0.45s cubic-bezier(0.4,0,0.2,1)';
    outer.style.cursor = 'grab';
  });

  // Touch drag
  outer.addEventListener('touchstart', e => {
    startX      = e.touches[0].clientX;
    startOffset = offset;
    track.style.transition = 'none';
  }, { passive: true });
  outer.addEventListener('touchmove', e => {
    applyOffset(startOffset + (startX - e.touches[0].clientX));
  }, { passive: true });
  outer.addEventListener('touchend', () => {
    track.style.transition = 'transform 0.45s cubic-bezier(0.4,0,0.2,1)';
  });
}
