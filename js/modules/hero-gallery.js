export function initHeroGallery() {
  const mainImg = document.getElementById('heroMainImg');
  const thumbs  = document.querySelectorAll('.hero__thumb');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  if (!mainImg || !thumbs.length) return;

  let current = 0;

  function showImage(index) {
    current = (index + thumbs.length) % thumbs.length;
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = thumbs[current].dataset.src;
      mainImg.style.opacity = '1';
    }, 200);
    thumbs.forEach((t, i) => t.classList.toggle('active', i === current));
  }

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => showImage(i)));
  if (prevBtn) prevBtn.addEventListener('click', () => showImage(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showImage(current + 1));
}
