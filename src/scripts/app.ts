import { COFFEES, DEFAULT_COMPASS, MILK_OPTIONS } from '../data/coffees';
import { formatPrice, getCompassMatch, getTempServingNote } from '../lib/coffee';
import type {
  CoffeeFilter,
  CompassState,
  CompassVibe,
  FlavorNoteKey,
  Temperature,
  TrayItem,
} from '../types/coffee';

interface AppState {
  activeFilter: CoffeeFilter;
  compass: CompassState;
  tray: TrayItem[];
  milk: string;
  milkUpcharge: number;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function requireElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required element #${id}`);
  }
  return el as T;
}

export function initApp(): void {
  const defaultMilk = MILK_OPTIONS[0];
  const state: AppState = {
    activeFilter: 'all',
    compass: { ...DEFAULT_COMPASS },
    tray: [],
    milk: defaultMilk.value,
    milkUpcharge: defaultMilk.upcharge,
  };

  // DOM References
  const siteHeader = requireElement<HTMLElement>('siteHeader');
  const coffeeGrid = requireElement<HTMLElement>('coffeeGrid');
  const filterPills = document.querySelectorAll<HTMLButtonElement>('.filter-pill');
  const compassResult = requireElement<HTMLElement>('compassResult');
  const choiceGroups = document.querySelectorAll<HTMLElement>('.choice-group');

  const detailModal = requireElement<HTMLElement>('detailModal');
  const modalBody = requireElement<HTMLElement>('modalBody');
  const closeModalBtn = requireElement<HTMLButtonElement>('closeModalBtn');

  const openTrayBtn = requireElement<HTMLButtonElement>('openTrayBtn');
  const closeTrayBtn = requireElement<HTMLButtonElement>('closeTrayBtn');
  const trayDrawer = requireElement<HTMLElement>('trayDrawer');
  const trayBackdrop = requireElement<HTMLElement>('trayBackdrop');
  const trayItemsEl = requireElement<HTMLElement>('trayItems');
  const trayFooterEl = requireElement<HTMLElement>('trayFooter');
  const trayCountEl = requireElement<HTMLElement>('trayCount');
  const trayTotalEl = requireElement<HTMLElement>('trayTotal');
  const milkSelect = requireElement<HTMLSelectElement>('milkSelect');
  const reserveOrderBtn = requireElement<HTMLButtonElement>('reserveOrderBtn');

  const mobileMenuBtn = requireElement<HTMLButtonElement>('mobileMenuBtn');
  const mobileNav = requireElement<HTMLElement>('mobileNav');
  const mobileNavLinks = document.querySelectorAll<HTMLAnchorElement>('.mobile-nav-link');

  const newsletterForm = requireElement<HTMLFormElement>('newsletterForm');
  const newsletterEmail = requireElement<HTMLInputElement>('newsletterEmail');
  const newsletterFeedback = requireElement<HTMLElement>('newsletterFeedback');
  const toastEl = requireElement<HTMLElement>('toast');
  const footerYear = requireElement<HTMLElement>('footerYear');

  let toastTimer: number | undefined;

  function showToast(message: string): void {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer !== undefined) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  // Header scroll state
  function handleScroll(): void {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  // Filter server-rendered Coffee Menu Cards
  function applyMenuFilter(): void {
    const cards = coffeeGrid.querySelectorAll<HTMLElement>('.coffee-card');
    cards.forEach((card) => {
      const category = card.dataset.category;
      const matches = state.activeFilter === 'all' || category === state.activeFilter;
      card.hidden = !matches;
    });
  }

  // Flavor Compass
  function renderCompassResult(): void {
    const match = getCompassMatch(state.compass);
    const tempNote = getTempServingNote(state.compass.temp);

    compassResult.innerHTML = `
      <div class="result-kicker">Your Recommended Pour &middot; ${escapeHtml(tempNote)}</div>
      <div class="result-heading">
        <h4>${escapeHtml(match.name)}</h4>
        <span class="result-price">${formatPrice(match.price)}</span>
      </div>
      <p class="result-reason">${escapeHtml(match.shortDesc)}</p>
      <div class="result-actions">
        <button type="button" class="btn btn-primary" data-action="add" data-id="${escapeHtml(match.id)}">Add to Tasting Tray</button>
        <button type="button" class="btn btn-ghost" data-action="detail" data-id="${escapeHtml(match.id)}">Read Tasting Story</button>
      </div>
    `;
  }

  // Tasting Detail Modal
  function openDetailModal(coffeeId: string): void {
    const coffee = COFFEES.find((c) => c.id === coffeeId);
    if (!coffee) return;

    modalBody.innerHTML = `
      <span class="eyebrow">${escapeHtml(coffee.categoryLabel)}</span>
      <h2 id="modalTitle" class="section-title" style="font-size: 2.2rem; margin-bottom: 0.75rem;">${escapeHtml(coffee.name)}</h2>
      <p style="margin: 0 0 1rem; color: var(--ink-secondary);">${escapeHtml(coffee.story)}</p>

      <div class="modal-origin-grid">
        <div class="origin-cell">
          <span>Bean Origin</span>
          <strong>${escapeHtml(coffee.origin)}</strong>
        </div>
        <div class="origin-cell">
          <span>Brew Craft</span>
          <strong>${escapeHtml(coffee.method)}</strong>
        </div>
      </div>

      <div class="card-notes" style="margin-bottom: 1.5rem;">
        ${coffee.notes.map((n) => `<span class="note-chip">${escapeHtml(n)}</span>`).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
        <span style="font-family:var(--font-mono); font-size:1.15rem; color:var(--accent-terracotta); font-weight:500;">${formatPrice(coffee.price)}</span>
        <button type="button" class="btn btn-primary" data-action="add-from-modal" data-id="${escapeHtml(coffee.id)}">Add to Tasting Tray</button>
      </div>
    `;

    detailModal.classList.add('is-open');
    detailModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal(): void {
    detailModal.classList.remove('is-open');
    detailModal.setAttribute('aria-hidden', 'true');
    if (!trayDrawer.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }

  // Tasting Tray (Cart) Operations
  function getTrayTotal(): number {
    const count = state.tray.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.tray.reduce((sum, item) => sum + item.price * item.qty, 0);
    return subtotal + count * state.milkUpcharge;
  }

  function openTray(): void {
    trayDrawer.classList.add('is-open');
    trayBackdrop.classList.add('is-open');
    trayDrawer.setAttribute('aria-hidden', 'false');
    trayBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeTray(): void {
    trayDrawer.classList.remove('is-open');
    trayBackdrop.classList.remove('is-open');
    trayDrawer.setAttribute('aria-hidden', 'true');
    trayBackdrop.setAttribute('aria-hidden', 'true');
    if (!detailModal.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }

  function renderTray(): void {
    const totalCount = state.tray.reduce((sum, item) => sum + item.qty, 0);
    trayCountEl.textContent = String(totalCount);

    if (state.tray.length === 0) {
      trayItemsEl.innerHTML = `
        <div class="tray-empty">
          <span class="mono-tag">EMPTY TRAY</span>
          <p>Your tasting tray is waiting for its first pour. Explore our signature creations or try the Flavor Compass.</p>
          <a href="#menu" class="btn btn-subtle" id="browseMenuFromTray">Browse Unique Brews</a>
        </div>
      `;
      trayFooterEl.style.display = 'none';
      const browseBtn = document.getElementById('browseMenuFromTray');
      browseBtn?.addEventListener('click', closeTray);
      return;
    }

    trayFooterEl.style.display = 'block';
    trayItemsEl.innerHTML = state.tray
      .map(
        (item) => `
      <div class="tray-item">
        <div class="tray-item-info">
          <h4>${escapeHtml(item.name)}</h4>
          <span class="tray-item-meta">${escapeHtml(item.temp)} &middot; ${formatPrice(item.price)} each</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
      )
      .join('');

    trayTotalEl.textContent = formatPrice(getTrayTotal());
  }

  function addToTray(coffeeId: string): void {
    const coffee = COFFEES.find((c) => c.id === coffeeId);
    if (!coffee) return;

    const existing = state.tray.find((item) => item.id === coffeeId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.tray.push({
        id: coffee.id,
        name: coffee.name,
        price: coffee.price,
        temp: coffee.temp === 'iced' ? 'Iced' : 'Hot',
        qty: 1,
      });
    }

    renderTray();
    showToast(`Added "${coffee.name}" to your Tasting Tray`);
  }

  function updateTrayQty(coffeeId: string, delta: number): void {
    const item = state.tray.find((i) => i.id === coffeeId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.tray = state.tray.filter((i) => i.id !== coffeeId);
    }
    renderTray();
  }

  function handleReserveOrder(): void {
    if (state.tray.length === 0) return;

    const ticketNum = `OS-${Math.floor(100 + Math.random() * 899)}`;
    const cupCount = state.tray.reduce((sum, i) => sum + i.qty, 0);
    const total = formatPrice(getTrayTotal());

    trayItemsEl.innerHTML = `
      <div class="ticket-box">
        <span class="mono-tag">RESERVATION CONFIRMED</span>
        <h3 style="font-family:var(--font-serif); font-size:1.8rem; margin:0.4rem 0;">We're warming the clay cups</h3>
        <div class="ticket-code">${escapeHtml(ticketNum)}</div>
        <p style="font-size:0.9rem; color:var(--ink-secondary); margin:0.6rem 0 0;">
          ${cupCount} ${cupCount === 1 ? 'cup' : 'cups'} with <strong>${escapeHtml(state.milk)}</strong> (${escapeHtml(total)}).<br/>
          Mention this ticket at the oak bar within 45 minutes.
        </p>
      </div>
    `;

    state.tray = [];
    trayCountEl.textContent = '0';
    trayFooterEl.style.display = 'none';
    showToast(`Bar ticket ${ticketNum} reserved!`);
  }

  // Event Listeners
  window.addEventListener('scroll', handleScroll, { passive: true });

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const nextFilter = pill.dataset.filter as CoffeeFilter | undefined;
      if (!nextFilter) return;

      filterPills.forEach((p) => {
        p.classList.remove('is-active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('is-active');
      pill.setAttribute('aria-selected', 'true');
      state.activeFilter = nextFilter;
      applyMenuFilter();
    });
  });

  choiceGroups.forEach((group) => {
    const key = group.dataset.group as keyof CompassState | undefined;
    if (!key) return;

    group.addEventListener('click', (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const btn = target.closest<HTMLButtonElement>('.choice-chip');
      if (!btn || !btn.dataset.value) return;

      group.querySelectorAll('.choice-chip').forEach((c) => c.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      if (key === 'temp') {
        state.compass.temp = btn.dataset.value as Temperature;
      } else if (key === 'note') {
        state.compass.note = btn.dataset.value as FlavorNoteKey;
      } else if (key === 'vibe') {
        state.compass.vibe = btn.dataset.value as CompassVibe;
      }

      renderCompassResult();
    });
  });

  // Delegated click handler for menu cards, compass result, modal CTA, and tray quantities
  document.addEventListener('click', (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const actionEl = target.closest<HTMLElement>('[data-action]');
    if (actionEl) {
      const { action, id } = actionEl.dataset;
      if (id) {
        if (action === 'detail') {
          openDetailModal(id);
        } else if (action === 'add') {
          addToTray(id);
        } else if (action === 'add-from-modal') {
          addToTray(id);
          closeDetailModal();
        }
      }
    }

    const qtyBtn = target.closest<HTMLElement>('[data-qty-id]');
    if (qtyBtn) {
      const qtyId = qtyBtn.dataset.qtyId;
      const delta = Number(qtyBtn.dataset.delta);
      if (qtyId && Number.isFinite(delta)) {
        updateTrayQty(qtyId, delta);
      }
    }
  });

  closeModalBtn.addEventListener('click', closeDetailModal);
  detailModal.addEventListener('click', (event: MouseEvent) => {
    if (event.target === detailModal) closeDetailModal();
  });

  openTrayBtn.addEventListener('click', openTray);
  closeTrayBtn.addEventListener('click', closeTray);
  trayBackdrop.addEventListener('click', closeTray);

  milkSelect.addEventListener('change', () => {
    const selected = MILK_OPTIONS.find((opt) => opt.value === milkSelect.value);
    state.milk = selected ? selected.value : milkSelect.value;
    state.milkUpcharge = selected ? selected.upcharge : 0;
    trayTotalEl.textContent = formatPrice(getTrayTotal());
  });

  reserveOrderBtn.addEventListener('click', handleReserveOrder);

  // Mobile Menu
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });

  // Escape key closes modal/tray
  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      closeDetailModal();
      closeTray();
    }
  });

  // Newsletter form
  newsletterForm.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) return;

    newsletterFeedback.textContent = `Welcome to the First-Pour Club — your autumn recipe card is on its way to ${email}.`;
    newsletterEmail.value = '';
    showToast('Subscribed to the Apothecary Letter');
  });

  // Scroll Reveal Observer
  function initReveal(): void {
    const revealEls = document.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  // Initialize
  footerYear.textContent = String(new Date().getFullYear());
  handleScroll();
  applyMenuFilter();
  renderCompassResult();
  renderTray();
  initReveal();
}
