// ── Contact modal ──────────────────────────────────────────
export function openModal() {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ── Catalogue modal ────────────────────────────────────────
export function openCatalogueModal() {
  const overlay = document.getElementById('catalogueOverlay');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closeCatalogueModal() {
  const overlay = document.getElementById('catalogueOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ── Wire up overlay-click + Escape ────────────────────────
export function initModals() {
  const contactOverlay   = document.getElementById('modalOverlay');
  const catalogueOverlay = document.getElementById('catalogueOverlay');
  const closeBtn         = document.getElementById('modalClose');

  contactOverlay?.addEventListener('click',   e => { if (e.target === contactOverlay)   closeModal(); });
  catalogueOverlay?.addEventListener('click', e => { if (e.target === catalogueOverlay) closeCatalogueModal(); });
  closeBtn?.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeCatalogueModal(); }
  });
}
