import { initStickyBar, initNavShadow }      from './modules/sticky.js';
import { initFAQ }                            from './modules/faq.js';
import { initHeroGallery }                    from './modules/hero-gallery.js';
import { initCarousel }                       from './modules/carousel.js';
import { initCarouselZoom }                   from './modules/zoom.js';
import { initProcessTabs }                    from './modules/process-tabs.js';
import { initHamburger }                      from './modules/hamburger.js';
import {
  initModals,
  openModal, closeModal,
  openCatalogueModal, closeCatalogueModal,
} from './modules/modal.js';

// Expose modal controls globally — needed for inline onclick in HTML
window.openModal           = openModal;
window.closeModal          = closeModal;
window.openCatalogueModal  = openCatalogueModal;
window.closeCatalogueModal = closeCatalogueModal;

document.addEventListener('DOMContentLoaded', () => {
  initStickyBar();
  initNavShadow();
  initFAQ();
  initHeroGallery();
  initCarousel();
  initCarouselZoom();
  initProcessTabs();
  initHamburger();
  initModals();
});
