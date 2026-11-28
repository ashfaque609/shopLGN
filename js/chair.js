/* ==========================================================================
   SHOP. LETS GAME NOW — Dedicated CELL BELL ISGL Gaming Chair Page Engine
   ========================================================================== */

import { MEGA_MENU_GROUPS, PRODUCTS } from './data.js?v=3';

const CHAIR_PRODUCT_ID = 'cellbell-transformer-chair';
const CHAIR_PRICE = 11999;

const CHAIR_GALLERY = [
  {
    id: 'studio',
    label: 'Studio View',
    caption: 'Official ISGL Purple, Black & Gold Studio View',
    kind: 'studio',
    src: './public/images/hero-gaming-chair.jpg',
    alt: 'CELL BELL ISGL Transformer Series Gaming Chair in dark studio lighting'
  },
  {
    id: 'dimensions',
    label: 'Dimensions',
    caption: 'Official Dimensions Schematic — 132 cm H × 71 cm W',
    kind: 'official',
    src: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at6.47.17PM.jpg?v=1790797454&width=1200',
    alt: 'CELL BELL ISGL Gaming Chair front and side dimensions diagram'
  },
  {
    id: 'headrest',
    label: 'Headrest',
    caption: 'Adjustable Memory Foam Headrest Cushion',
    kind: 'official',
    src: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at6.47.24PM.jpg?v=1790797454&width=1200',
    alt: 'Memory foam headrest pillow close-up on CELL BELL ISGL chair'
  },
  {
    id: 'lumbar',
    label: 'Lumbar',
    caption: 'Ergonomic Lumbar Support — Comfort in Every Curve',
    kind: 'official',
    src: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at6.52.45PM.jpg?v=1790797454&width=1200',
    alt: 'Ergonomic lower-back lumbar support cushion close-up'
  },
  {
    id: 'crest',
    label: 'ISGL Crest',
    caption: 'Official Indian Super Gaming League Backrest Edition',
    kind: 'official',
    src: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at7.11.14PM.jpg?v=1790797454&width=1200',
    alt: 'CELL BELL ISGL backrest crest and headrest cushion view'
  }
];

const RECLINE_MODES = {
  90: {
    mode: 'Focus Mode',
    tip: 'Upright competitive posture that keeps shoulders aligned and mouse aim locked in during ranked Valorant, CS2, and desk sprints.'
  },
  120: {
    mode: 'Chill Mode',
    tip: 'Relaxed controller-friendly lean ideal for GTA VI, story-driven RPGs, streaming commentary, and casual co-op sessions.'
  },
  160: {
    mode: 'Relax Mode',
    tip: 'Deep ergonomic recline paired with memory foam neck support for watching esports tournaments, streams, or taking a mid-session breather.'
  },
  180: {
    mode: 'Full Recline',
    tip: 'Full lay-back recovery posture supported by the heavy-duty 5-star metal base so you can recharge right at your battle station.'
  }
};

const PAIR_PRODUCT_IDS = [
  'ps5-digital-1tb',
  'lg-ultragear-24',
  'aula-f75-keyboard',
  'logitech-g515-tkl'
];

const state = {
  galleryIdx: 0,
  qty: 1,
  cart: loadCart()
};

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" fill="none">
      <rect width="240" height="160" rx="12" fill="#E8EEF5"/>
      <rect x="70" y="24" width="100" height="112" rx="12" fill="#131926" stroke="#5CD4DC" stroke-width="2.5"/>
    </svg>`
  );

window.__lgnFallback = (img) => {
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = FALLBACK_SVG;
};

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function getDiscountPercent(price, mrp) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

function calculateTierDiscount(subtotal) {
  if (subtotal >= 60000) return 1000;
  if (subtotal >= 30000) return 500;
  return 0;
}

function loadCart() {
  try {
    const saved = localStorage.getItem('lgn_cart_v1');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('lgn_cart_v1', JSON.stringify(state.cart));
  } catch {
    // ignore storage errors
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.innerHTML = `<span style="color:var(--lgn-cyan-bright)">●</span> ${message}`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ---------- Gallery ----------
function renderGallery() {
  const thumbsEl = document.getElementById('chairThumbs');
  if (!thumbsEl) return;

  thumbsEl.innerHTML = CHAIR_GALLERY.map(
    (item, idx) => `
      <button
        type="button"
        class="chair-thumb-btn ${idx === state.galleryIdx ? 'active' : ''}"
        role="tab"
        aria-selected="${idx === state.galleryIdx ? 'true' : 'false'}"
        data-gallery-idx="${idx}"
      >
        <div class="chair-thumb-img-wrap ${item.kind}">
          <img src="${item.src}" alt="${item.label}" onerror="window.__lgnFallback(this)" />
        </div>
        <span>${item.label}</span>
      </button>
    `
  ).join('');

  syncActiveGallery();
}

function syncActiveGallery() {
  const item = CHAIR_GALLERY[state.galleryIdx];
  const stage = document.getElementById('chairGalleryStage');
  const mainImg = document.getElementById('chairMainImg');
  const caption = document.getElementById('chairGalleryCaption');
  const counter = document.getElementById('chairGalleryCounter');

  if (!item || !mainImg) return;
  if (stage) stage.dataset.viewKind = item.kind;
  mainImg.src = item.src;
  mainImg.alt = item.alt;
  if (caption) caption.textContent = item.caption;
  if (counter) counter.textContent = `${state.galleryIdx + 1} / ${CHAIR_GALLERY.length}`;

  document.querySelectorAll('.chair-thumb-btn').forEach((btn, i) => {
    const active = i === state.galleryIdx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
}

function stepGallery(delta) {
  state.galleryIdx = (state.galleryIdx + delta + CHAIR_GALLERY.length) % CHAIR_GALLERY.length;
  syncActiveGallery();
}

// ---------- Dynamic Delivery Timeline ----------
function renderDeliveryTimeline() {
  const stepsEl = document.getElementById('chairTimelineSteps');
  const rangeEl = document.getElementById('chairDeliveryRange');
  if (!stepsEl) return;

  const fmt = (date) =>
    date.toLocaleDateString('en-IN', { month: 'short', day: '2-digit' });

  const today = new Date();
  const addDays = (d) => new Date(today.getTime() + d * 86400000);
  const dispatchStart = fmt(addDays(1));
  const dispatchEnd = fmt(addDays(2));
  const delivStart = fmt(addDays(2));
  const delivEnd = fmt(addDays(7));

  if (rangeEl) rangeEl.textContent = `${delivStart} – ${delivEnd}`;

  stepsEl.innerHTML = `
    <div class="chair-tl-step active">
      <span class="chair-tl-dot"></span>
      <strong>Order Placed</strong>
      <span>${fmt(today)}</span>
    </div>
    <div class="chair-tl-step">
      <span class="chair-tl-dot"></span>
      <strong>Dispatches</strong>
      <span>${dispatchStart} – ${dispatchEnd}</span>
    </div>
    <div class="chair-tl-step">
      <span class="chair-tl-dot"></span>
      <strong>Delivered</strong>
      <span>${delivStart} – ${delivEnd}</span>
    </div>
  `;
}

// ---------- Quantity & Cart ----------
function syncQuantityUI() {
  const qtyEl = document.getElementById('chairQtyVal');
  const labelEl = document.getElementById('chairAddBtnLabel');
  if (qtyEl) qtyEl.textContent = String(state.qty);
  if (labelEl) labelEl.textContent = `Add to Cart — ${formatINR(CHAIR_PRICE * state.qty)}`;
}

function addToCart(productId, qty = 1, openDrawer = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !product.inStock) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }
  saveCart();
  renderCart();
  showToast(`Added ${qty > 1 ? `${qty}× ` : ''}${product.name.slice(0, 34)}...`);
  if (openDrawer) openCart();
}

function updateCartQty(productId, delta) {
  const idx = state.cart.findIndex((i) => i.id === productId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const badge = document.getElementById('cartCountBadge');
  const tracker = document.getElementById('discountTracker');
  const list = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
  if (badge) badge.textContent = totalCount;

  let subtotal = 0;
  const enriched = state.cart
    .map((entry) => {
      const p = PRODUCTS.find((prod) => prod.id === entry.id);
      if (!p) return null;
      subtotal += p.price * entry.qty;
      return { ...p, qty: entry.qty };
    })
    .filter(Boolean);

  const discount = calculateTierDiscount(subtotal);
  const grandTotal = Math.max(0, subtotal - discount);

  let trackerText = '';
  let progressPct = Math.min(100, (subtotal / 60000) * 100);
  if (subtotal === 0) {
    trackerText = `Add <strong>₹30,000</strong> to unlock <strong>₹500 instant off</strong> (₹1,000 off at ₹60k+)`;
  } else if (subtotal < 30000) {
    trackerText = `Add <strong>${formatINR(30000 - subtotal)}</strong> more to unlock <strong>₹500 instant checkout off</strong>!`;
  } else if (subtotal < 60000) {
    trackerText = `<strong>₹500 off unlocked!</strong> Add <strong>${formatINR(60000 - subtotal)}</strong> more for <strong>₹1,000 off</strong>.`;
  } else {
    trackerText = `<strong>Maximum tier unlocked!</strong> You're saving <strong>₹1,000</strong> + Free Insured Shipping.`;
    progressPct = 100;
  }

  if (tracker) {
    tracker.innerHTML = `
      <div class="discount-tracker-text">${trackerText}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>
    `;
  }

  if (list) {
    if (enriched.length === 0) {
      list.innerHTML = `
        <div class="cart-empty">
          <div style="font-size:2rem; margin-bottom:10px; opacity:0.6;">🛒</div>
          <h4 style="color:var(--ink-primary); margin-bottom:6px;">Your loadout cart is empty</h4>
          <p style="font-size:0.84rem;">Add the CELL BELL ISGL Chair or companion gaming gear to start building.</p>
        </div>
      `;
    } else {
      list.innerHTML = enriched
        .map(
          (item) => `
          <div class="cart-item">
            <div class="cart-item-img">
              <img src="${item.image}" alt="${item.name}" onerror="window.__lgnFallback(this)" />
            </div>
            <div>
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-price">${formatINR(item.price * item.qty)}</div>
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Decrease quantity">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Increase quantity">+</button>
                <button type="button" class="remove-item" data-remove-cart="${item.id}">Remove</button>
              </div>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  if (footer) {
    footer.innerHTML = `
      <div class="cart-summary-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
      ${discount > 0 ? `<div class="cart-summary-row savings"><span>Auto Tier Discount</span><span>-${formatINR(discount)}</span></div>` : ''}
      <div class="cart-summary-row"><span>Insured Pan-India Shipping</span><span style="color:var(--lgn-cyan-bright);">FREE</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>${formatINR(grandTotal)}</span></div>
      <button type="button" class="btn btn-primary" style="width:100%; margin-top:14px;" id="checkoutBtn" ${enriched.length === 0 ? 'disabled style="opacity:0.45; cursor:not-allowed; width:100%; margin-top:14px;"' : ''}>
        Proceed to Secure Checkout →
      </button>
    `;
    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
      if (enriched.length === 0) return;
      showToast('Checkout demo ready · Redirects to Shop LetsGameNow Checkout');
    });
  }
}

// ---------- Companion Gear & Reviews ----------
function renderCompanionGrid() {
  const grid = document.getElementById('chairPairGrid');
  if (!grid) return;

  const items = PAIR_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  grid.innerHTML = items
    .map((p) => {
      const savePct = getDiscountPercent(p.price, p.mrp);
      const badgeClass = p.badgeType === 'red' ? 'badge-red' : 'badge-cyan';
      return `
        <article class="product-card">
          <div class="product-stage">
            <span class="product-badge ${badgeClass}">${p.badge}</span>
            <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="window.__lgnFallback(this)" />
          </div>
          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-brand">${p.brand} · ${p.categoryLabel}</span>
              <span class="product-rating">★ ${p.rating.toFixed(1)}</span>
            </div>
            <h3 class="product-title">${p.name}</h3>
            <div class="spec-row">
              ${p.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}
            </div>
            <div class="product-footer">
              <div class="price-row">
                <span class="price-main">${formatINR(p.price)}</span>
                ${savePct > 0 ? `<div class="price-compare"><span class="price-mrp">${formatINR(p.mrp)}</span><span class="price-save">-${savePct}%</span></div>` : ''}
              </div>
              <button type="button" class="add-btn" data-add-cart="${p.id}">+ Add</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

const CHAIR_COMMUNITY_REVIEWS = [
  {
    name: 'Dipesh Singh',
    rating: 5,
    title: 'Great experience overall',
    body: 'Had a really good experience with this website. I was looking for some gaming hardware and found most of the things I needed in one place. The ordering process was simple and everything went smoothly.',
    tag: 'Verified Buyer'
  },
  {
    name: 'Gurunath Adgaonkar',
    rating: 5,
    title: 'Good place for gamers',
    body: 'As someone who likes gaming, I found this website pretty useful. There are different options for PC components and gaming accessories, so it’s easier to compare things before buying. Definitely worth checking out.',
    tag: 'Verified Buyer'
  },
  {
    name: 'Abhishek Gore',
    rating: 4,
    title: 'Worth checking before buying',
    body: 'I checked this website while searching for computer parts and liked the range of products available. The prices were worth comparing with other websites. Overall, a decent experience and a useful option for PC builders.',
    tag: 'Verified Buyer'
  },
  {
    name: 'Avdhoot Deshmukh',
    rating: 5,
    title: 'Smooth ordering experience',
    body: 'I purchased computer hardware from this website and the overall process was quite smooth. The website was easy to use, and placing the order didn’t take much time. Would consider buying here again.',
    tag: 'Verified Buyer'
  }
];

function renderReviews() {
  const grid = document.getElementById('chairReviewsGrid');
  if (!grid) return;

  grid.innerHTML = CHAIR_COMMUNITY_REVIEWS.map(
    (r) => `
      <article class="review-card">
        <div class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        <h4>${r.title}</h4>
        <p>"${r.body}"</p>
        <div class="review-author">
          <span>${r.name}</span>
          <span class="verified-tag">✓ ${r.tag}</span>
        </div>
      </article>
    `
  ).join('');
}

// ---------- Mega Menu ----------
function renderMegaMenu() {
  const grid = document.getElementById('megaMenuGrid');
  if (!grid) return;
  const colsHtml = MEGA_MENU_GROUPS.map(
    (group) => `
      <div>
        <div class="mega-col-title">${group.title}</div>
        <ul class="mega-list">
          ${group.items
            .map((item) => {
              if (item.external) {
                return `<li><a href="${item.external}" target="_blank" rel="noopener" class="mega-link"><span>${item.label}</span></a></li>`;
              }
              if (item.href) {
                return `<li><a href="${item.href}" class="mega-link"><span>${item.label}</span>${item.badge ? `<span class="mega-badge">${item.badge}</span>` : ''}</a></li>`;
              }
              return `<li>
                <a href="./catalog.html?category=${item.category}" class="mega-link">
                  <span>${item.label}</span>
                  <span class="mega-link-meta">
                    ${item.badge ? `<span class="mega-badge">${item.badge}</span>` : ''}
                    ${item.count !== null ? `<span class="mega-count">${item.count}</span>` : ''}
                  </span>
                </a>
              </li>`;
            })
            .join('')}
        </ul>
      </div>
    `
  ).join('');

  const spotlightHtml = `
    <div class="mega-spotlight">
      <div>
        <img src="./public/images/hero-ps5-chair.jpg" alt="PS5 + Free CellBell Chair Combo" />
        <div style="margin-top:12px;">
          <span class="bundle-tag" style="margin-bottom:6px; font-size:0.64rem;">Free Chair Deal</span>
          <h4>PS5 + Free ISGL Chair</h4>
          <p>Worth ₹11,999 free on console combos + ₹1,000 auto checkout savings.</p>
        </div>
      </div>
      <a href="./bundles.html?bundle=ps5-chair" class="btn btn-primary btn-sm">Configure Bundle →</a>
    </div>
  `;

  grid.innerHTML = colsHtml + spotlightHtml;
}

// ---------- Search Modal ----------
function renderSearchResults(query = '') {
  const resultsEl = document.getElementById('searchResults');
  if (!resultsEl) return;
  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter((p) => {
    if (!q) return p.tags.includes('featured');
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.specs.some((s) => s.toLowerCase().includes(q))
    );
  }).slice(0, 8);

  if (matches.length === 0) {
    resultsEl.innerHTML = `<div style="text-align:center; padding:32px; color:var(--ink-muted);">No hardware found for "${query}".</div>`;
    return;
  }

  resultsEl.innerHTML = matches
    .map(
      (p) => `
      <a href="${p.id === CHAIR_PRODUCT_ID ? './chair.html' : `./catalog.html?q=${encodeURIComponent(p.name.split(' ').slice(0, 3).join(' '))}`}" class="search-result-row">
        <div class="search-result-thumb">
          <img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" />
        </div>
        <div>
          <div style="font-size:0.86rem; font-weight:600;">${p.name}</div>
          <div style="font-family:var(--font-mono); font-size:0.72rem; color:var(--ink-muted);">${p.brand} · ${p.categoryLabel}</div>
        </div>
        <div style="font-family:var(--font-mono); font-weight:700; color:var(--lgn-cyan-bright);">${formatINR(p.price)}</div>
      </a>
    `
    )
    .join('');
}

// ---------- Overlays ----------
function closeAllOverlays() {
  document.getElementById('overlayBackdrop')?.classList.remove('open');
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('searchModal')?.classList.remove('open');
  document.getElementById('mobileNavDrawer')?.classList.remove('open');
  document.body.style.overflow = '';
}

function openCart() {
  closeAllOverlays();
  document.getElementById('overlayBackdrop')?.classList.add('open');
  document.getElementById('cartDrawer')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openSearch() {
  closeAllOverlays();
  document.getElementById('overlayBackdrop')?.classList.add('open');
  document.getElementById('searchModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  const input = document.getElementById('searchInput');
  if (input) {
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 40);
  }
}

function openMobileNav() {
  closeAllOverlays();
  document.getElementById('overlayBackdrop')?.classList.add('open');
  document.getElementById('mobileNavDrawer')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ---------- Interactive Recline Studio ----------
function bindReclineStudio() {
  const studio = document.getElementById('chairAngleStudio');
  const degEl = document.getElementById('chairStudioDeg');
  const modeEl = document.getElementById('chairStudioMode');
  const tipEl = document.getElementById('chairStudioTip');
  const btns = document.querySelectorAll('[data-studio-angle]');
  if (!studio || !btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const angle = Number(btn.dataset.studioAngle);
      const info = RECLINE_MODES[angle];
      if (!info) return;
      studio.dataset.angle = String(angle);
      if (degEl) degEl.textContent = `${angle}°`;
      if (modeEl) modeEl.textContent = info.mode;
      if (tipEl) tipEl.textContent = info.tip;
      btns.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });
}

// ---------- Event Binding ----------
function bindEvents() {
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 14);
  });

  document.addEventListener('click', (e) => {
    // Dropdowns
    const toggle = e.target.closest('[data-dropdown-toggle]');
    if (toggle) {
      const targetId = toggle.dataset.dropdownToggle;
      document.querySelectorAll('.nav-item.open').forEach((item) => {
        if (item.id !== targetId) item.classList.remove('open');
      });
      const parent = document.getElementById(targetId);
      const isOpen = parent?.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      return;
    }

    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.nav-item.open').forEach((item) => item.classList.remove('open'));
    }

    // Gallery thumbnail click
    const thumb = e.target.closest('[data-gallery-idx]');
    if (thumb) {
      state.galleryIdx = Number(thumb.dataset.galleryIdx);
      syncActiveGallery();
      return;
    }

    // Companion Add to Cart
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart, 1, true);
      return;
    }

    // Cart controls
    const dec = e.target.closest('[data-qty-dec]');
    if (dec) {
      updateCartQty(dec.dataset.qtyDec, -1);
      return;
    }
    const inc = e.target.closest('[data-qty-inc]');
    if (inc) {
      updateCartQty(inc.dataset.qtyInc, 1);
      return;
    }
    const rem = e.target.closest('[data-remove-cart]');
    if (rem) {
      state.cart = state.cart.filter((i) => i.id !== rem.dataset.removeCart);
      saveCart();
      renderCart();
      return;
    }
  });

  // Gallery arrows
  document.getElementById('chairGalleryPrev')?.addEventListener('click', () => stepGallery(-1));
  document.getElementById('chairGalleryNext')?.addEventListener('click', () => stepGallery(1));

  // Quantity stepper + main Add to Cart
  document.getElementById('chairQtyDec')?.addEventListener('click', () => {
    state.qty = Math.max(1, state.qty - 1);
    syncQuantityUI();
  });
  document.getElementById('chairQtyInc')?.addEventListener('click', () => {
    state.qty = Math.min(20, state.qty + 1);
    syncQuantityUI();
  });
  document.getElementById('chairAddToCartBtn')?.addEventListener('click', () => {
    addToCart(CHAIR_PRODUCT_ID, state.qty, true);
  });

  // Copy Link button
  document.getElementById('chairShareBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Chair page link copied to clipboard');
    } catch {
      showToast('Share: shop.letsgamenow.com/products/isgl-transformer-series-gaming-chair');
    }
  });

  // Overlays
  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('openSearchBtn')?.addEventListener('click', openSearch);
  document.getElementById('openMobileNavBtn')?.addEventListener('click', openMobileNav);
  document.getElementById('closeMobileNavBtn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('overlayBackdrop')?.addEventListener('click', closeAllOverlays);

  document.getElementById('searchInput')?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeAllOverlays();
    }
  });

  window.addEventListener('lgn:cart-updated', () => {
    state.cart = loadCart();
    renderCart();
  });
}

function init() {
  renderMegaMenu();
  renderGallery();
  renderDeliveryTimeline();
  syncQuantityUI();
  renderCompanionGrid();
  renderReviews();
  renderCart();
  bindReclineStudio();
  bindEvents();
}

init();
