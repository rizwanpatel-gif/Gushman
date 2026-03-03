export function initStickyBar() {
  const stickyBar = document.getElementById('stickyBar');
  const mainNav   = document.getElementById('mainNav');
  const hero      = document.getElementById('hero');
  if (!stickyBar || !hero) return;

  const STICKY_H = 73;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        stickyBar.classList.add('visible');
        mainNav.classList.add('sticky-pushed');
        mainNav.style.top = STICKY_H + 'px';
      } else {
        stickyBar.classList.remove('visible');
        mainNav.classList.remove('sticky-pushed');
        mainNav.style.top = '0';
      }
    },
    { threshold: 0, rootMargin: '-72px 0px 0px 0px' }
  );

  observer.observe(hero);
}

export function initNavShadow() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}
