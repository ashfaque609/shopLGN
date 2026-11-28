/* ==========================================================================
   SHOP. LETS GAME NOW — Interactive Redesign Engine
   ========================================================================== */

import {
  CATEGORIES,
  MEGA_MENU_GROUPS,
  PRODUCTS,
  RIG_TIERS,
  BRANDS,
  REVIEWS,
  FAQS
} from './data.js?v=3';

// ---------- State ----------
const state = {
  activeTab: 'all',
  activeCategory: 'all',
  inStockOnly: true,
  sortBy: 'featured',
  activeRigTier: RIG_TIERS[0].id,
  cart: loadCart()
};

// ---------- Helpers ----------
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
    // Ignore storage quota issues
  }
}

// Crisp inline SVG fallback if any external CDN image fails to load
const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" fill="none">
      <rect width="240" height="160" rx="12" fill="#E8EEF5"/>
      <rect x="52" y="34" width="136" height="92" rx="10" fill="#0C111B" stroke="#00B4D8" stroke-width="2.5"/>
      <circle cx="92" cy="80" r="22" stroke="#00B4D8" stroke-width="3"/>
      <circle cx="148" cy="80" r="22" stroke="#EF233C" stroke-width="3"/>
      <circle cx="92" cy="80" r="6" fill="#00B4D8"/>
      <circle cx="148" cy="80" r="6" fill="#EF233C"/>
    </svg>`
  );

window.__lgnFallback = (img) => {
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = FALLBACK_SVG;
};

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.innerHTML = `<span style="color:var(--lgn-cyan-bright)">●</span> ${message}`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ---------- Render: Mega Menu ----------
function renderMegaMenu() {
  const grid = document.getElementById('megaMenuGrid');
  const colsHtml = MEGA_MENU_GROUPS.map(
    (group) => `
      <div>
        <div class="mega-col-title">${group.title}</div>
        <ul class="mega-list">
          ${group.items
            .map((item) => {
              if (item.external) {
                return `<li>
                  <a href="${item.external}" target="_blank" rel="noopener" class="mega-link">
                    <span>${item.label}</span>
                  </a>
                </li>`;
              }
              if (item.href) {
                return `<li>
                  <a href="${item.href}" class="mega-link">
                    <span>${item.label}</span>
                    ${item.badge ? `<span class="mega-badge">${item.badge}</span>` : ''}
                  </a>
                </li>`;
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
        <img src="./public/images/bundle-ps5.jpg" alt="PS5 GTA VI Bundle" />
        <div style="margin-top:12px;">
          <span class="bundle-tag" style="margin-bottom:6px; font-size:0.64rem;">Limited Bundle</span>
          <h4>PS5 + Free CellBell Chair</h4>
          <p>Worth ₹11,999 free on console combos + ₹1,000 auto checkout savings.</p>
        </div>
      </div>
      <a href="./bundles.html?bundle=ps5-chair" class="btn btn-primary btn-sm" id="megaBundleCta">Configure Bundle →</a>
    </div>
  `;

  grid.innerHTML = colsHtml + spotlightHtml;
}

// ---------- Render: Category Bento Grid (Top 6 Featured + Secondary Strip) ----------
function renderCategoryBento() {
  const grid = document.getElementById('categoryBentoGrid');
  const featured = CATEGORIES.filter((c) => c.featured);
  const secondary = CATEGORIES.filter((c) => !c.featured);

  grid.innerHTML = featured
    .map(
      (cat) => `
      <a
        href="./catalog.html?category=${cat.id}"
        class="bento-card ${cat.span === 'wide' ? 'wide' : cat.span === 'compact' ? 'compact' : ''}"
        data-accent="${cat.accent}"
        data-cat="${cat.id}"
      >
        <div class="bento-info">
          <div>
            <div class="bento-count">${cat.count} IN CATALOG</div>
            <h3>${cat.name}</h3>
            <p>${cat.tagline}</p>
          </div>
          <span class="bento-link-arrow">
            Browse ${cat.shortName}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </span>
        </div>
        <div class="bento-visual">
          <img src="${cat.image}" alt="${cat.name}" loading="lazy" onerror="window.__lgnFallback(this)" />
        </div>
      </a>
    `
    )
    .join('');

  const strip = document.getElementById('secondaryCategoriesStrip');
  if (strip) {
    strip.innerHTML =
      `<span class="secondary-cat-label">More Categories:</span>` +
      secondary
        .map(
          (cat) => `
          <a href="${cat.id === 'gaming-chairs' ? './chair.html' : `./catalog.html?category=${cat.id}`}" class="secondary-cat-link">
            ${cat.name} <span>${cat.count}</span>
          </a>
        `
        )
        .join('');
  }
}

// ---------- Render: Category Filter Pills ----------
function renderCategoryPills() {
  const container = document.getElementById('categoryFilterPills');
  const pills = [{ id: 'all', shortName: 'All Categories' }, ...CATEGORIES];
  container.innerHTML = pills
    .map(
      (cat) => `
      <button
        type="button"
        class="cat-pill ${state.activeCategory === cat.id ? 'active' : ''}"
        data-filter-cat="${cat.id}"
      >
        ${cat.shortName}
      </button>
    `
    )
    .join('');
}

// ---------- Render: Product Grid ----------
function renderProducts() {
  const grid = document.getElementById('productGrid');
  let items = [...PRODUCTS];

  if (state.activeTab === 'all' && state.activeCategory === 'all') {
    items = items.filter((p) => p.tags.includes('featured') || !p.inStock);
  } else if (state.activeTab !== 'all') {
    items = items.filter((p) => p.tags.includes(state.activeTab));
  }
  if (state.activeCategory !== 'all') {
    items = items.filter((p) => p.category === state.activeCategory);
  }
  if (state.inStockOnly) {
    items = items.filter((p) => p.inStock);
  }

  // Always keep in-stock items ahead of sold-out items when showing all stock
  items.sort((a, b) => {
    if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
    if (state.sortBy === 'price-asc') return a.price - b.price;
    if (state.sortBy === 'price-desc') return b.price - a.price;
    if (state.sortBy === 'savings') {
      return getDiscountPercent(b.price, b.mrp) - getDiscountPercent(a.price, a.mrp);
    }
    return 0;
  });

  if (items.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:48px 20px; border-radius:var(--radius-lg); background:var(--bg-surface); border:1px solid var(--border-subtle);">
        <p style="font-size:1rem; margin-bottom:12px;">No hardware matches this exact filter combination.</p>
        <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Reset Filters</button>
      </div>
    `;
    document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
      state.activeTab = 'all';
      state.activeCategory = 'all';
      state.inStockOnly = false;
      document.getElementById('inStockToggle').checked = false;
      syncTabsUI();
      renderCategoryPills();
      renderProducts();
    });
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const savePct = getDiscountPercent(p.price, p.mrp);
      const badgeClass =
        p.badgeType === 'red' ? 'badge-red' : p.badgeType === 'muted' ? 'badge-muted' : 'badge-cyan';

      return `
        <article class="product-card ${!p.inStock ? 'sold-out' : ''}">
          <div class="product-stage" data-quickview="${p.id}">
            <span class="product-badge ${badgeClass}">${p.badge}</span>
            <button type="button" class="quick-view-fab" data-quickview="${p.id}" aria-label="Quick view ${p.name}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="window.__lgnFallback(this)" />
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-brand">${p.brand} · ${p.categoryLabel}</span>
              <span class="product-rating">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ${p.rating.toFixed(1)}
              </span>
            </div>

            <h3 class="product-title" data-quickview="${p.id}">${p.name}</h3>

            <div class="spec-row">
              ${p.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}
            </div>

            <div class="product-footer">
              <div class="price-row">
                <span class="price-main">${formatINR(p.price)}</span>
                ${
                  savePct > 0
                    ? `<div class="price-compare">
                        <span class="price-mrp">${formatINR(p.mrp)}</span>
                        <span class="price-save">-${savePct}%</span>
                      </div>`
                    : ''
                }
              </div>

              <button
                type="button"
                class="add-cart-btn"
                data-add-cart="${p.id}"
                ${!p.inStock ? 'disabled' : ''}
              >
                ${
                  p.inStock
                    ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 5v14M5 12h14"/></svg> Add to Cart`
                    : 'Restocking Soon'
                }
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function groupRigParts(parts) {
  const sections = [
    { key: 'core', title: 'Core Build', cats: ['gpus', 'processors', 'motherboards', 'consoles', 'smps', 'laptops'], items: [] },
    { key: 'memory', title: 'Memory & Storage', cats: ['rams', 'ssds'], items: [] },
    { key: 'peripherals', title: 'Peripherals & Setup', cats: ['monitors', 'keyboards', 'gaming-chairs'], items: [] }
  ];
  parts.forEach((p) => {
    const bucket = sections.find((s) => s.cats.includes(p.category)) || sections[0];
    bucket.items.push(p);
  });
  return sections.filter((s) => s.items.length > 0);
}

// ---------- Render: Interactive Rig Tier Builder ----------
function renderRigBuilder() {
  const tabsEl = document.getElementById('rigTierTabs');
  const bodyEl = document.getElementById('rigTierContent');

  tabsEl.innerHTML = RIG_TIERS.map(
    (tier) => `
      <button type="button" class="rig-tab ${tier.id === state.activeRigTier ? 'active' : ''}" data-rig-tier="${tier.id}">
        <span class="rig-tab-title">${tier.label}</span>
        <span class="rig-tab-fps">${tier.fpsBadge}</span>
      </button>
    `
  ).join('');

  const tier = RIG_TIERS.find((t) => t.id === state.activeRigTier) || RIG_TIERS[0];
  const parts = tier.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const grouped = groupRigParts(parts);
  const subtotal = parts.reduce((sum, p) => sum + p.price, 0);
  const autoDiscount = calculateTierDiscount(subtotal);
  const grandTotal = subtotal - autoDiscount;

  bodyEl.innerHTML = `
    <div class="rig-parts-list">
      ${grouped
        .map(
          (sec) => `
          <div class="rig-part-group">
            <div class="rig-part-group-head">
              <span class="rig-part-group-title">${sec.title}</span>
              <span class="rig-part-group-count">${sec.items.length} ${sec.items.length === 1 ? 'Item' : 'Items'}</span>
            </div>
            <div class="rig-part-group-items">
              ${sec.items
                .map(
                  (p) => `
                  <div class="rig-part-item interactive" data-hover-product="${p.id}" data-quickview="${p.id}">
                    <div class="rig-part-thumb">
                      <img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" />
                    </div>
                    <div class="rig-part-info">
                      <div class="rig-part-cat">${p.categoryLabel} · ${p.brand}</div>
                      <div class="rig-part-name">${p.name}</div>
                    </div>
                    <div class="rig-part-price">${formatINR(p.price)}</div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        `
        )
        .join('')}
    </div>

    <div class="rig-summary-box">
      <div>
        <span class="badge-cyan product-badge" style="position:static; display:inline-block; margin-bottom:10px;">${tier.fpsBadge}</span>
        <h3>${tier.label}</h3>
        <p style="margin-top:6px;">${tier.subtitle}</p>
      </div>

      <ul class="rig-highlights">
        ${tier.highlights
          .map(
            (h) => `
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${h}</span>
            </li>
          `
          )
          .join('')}
      </ul>

      <div class="rig-totals">
        <div class="rig-total-row">
          <span>Loadout Components (${parts.length})</span>
          <span class="mono">${formatINR(subtotal)}</span>
        </div>
        <div class="rig-total-row discount">
          <span>LetsGameNow Auto Tier Off</span>
          <span class="mono">-${formatINR(autoDiscount)}</span>
        </div>
        <div class="rig-total-row">
          <span>Insured Pan-India Shipping</span>
          <span class="mono text-cyan">FREE</span>
        </div>
        <div class="rig-total-row grand">
          <span>Estimated Total</span>
          <span class="mono">${formatINR(grandTotal)}</span>
        </div>
      </div>

      <button type="button" class="btn btn-primary" id="addFullRigBtn">
        Add Full Loadout to Cart (${parts.length} Items)
      </button>
    </div>
  `;

  document.getElementById('addFullRigBtn').addEventListener('click', () => {
    parts.forEach((p) => addToCart(p.id, false));
    openCart();
    showToast(`Added ${tier.label} (${parts.length} parts) to your cart`);
  });
}

// ---------- Render: Brands, Reviews & FAQs ----------
function renderBrands() {
  document.getElementById('brandsGrid').innerHTML = BRANDS.map(
    (b) => `
      <a href="./catalog.html?brand=${encodeURIComponent(b.filterBrand)}" class="brand-tile" title="Shop ${b.name} Hardware" aria-label="Shop ${b.name} ${b.tagline}">
        <div class="brand-icon-wrap">${b.svg || `<strong>${b.name}</strong>`}</div>
        <span>${b.tagline}</span>
      </a>
    `
  ).join('');
}

function renderReviews() {
  document.getElementById('reviewsGrid').innerHTML = REVIEWS.map(
    (r) => `
      <article class="review-card">
        <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        <div class="review-title">${r.title}</div>
        <p class="review-body">"${r.body}"</p>
        <div class="review-author">
          <div>
            <strong>${r.name} · ${r.city}</strong>
            <span>${r.product}</span>
          </div>
          <span class="verified-pill">Verified</span>
        </div>
      </article>
    `
  ).join('');
}

function renderFaqs() {
  const list = document.getElementById('faqList');
  list.innerHTML = FAQS.map(
    (f, i) => `
      <div class="faq-item ${i === 0 ? 'open' : ''}">
        <button class="faq-trigger" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}">
          <span>${f.question}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer" style="${i === 0 ? 'max-height: 260px;' : ''}">
          <div class="faq-answer-inner">${f.answer}</div>
        </div>
      </div>
    `
  ).join('');

  list.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      list.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('open');
        el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        el.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// ---------- Cart Logic ----------
function addToCart(productId, notify = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !product.inStock) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
  if (notify) {
    showToast(`Added ${product.brand} ${product.categoryLabel} to cart`);
  }
}

function updateCartQty(productId, delta) {
  const idx = state.cart.findIndex((i) => i.id === productId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCountBadge').textContent = totalQty;

  const enriched = state.cart
    .map((item) => {
      if (item.customItem) return { id: item.id, qty: item.qty, ...item.customItem };
      const product = PRODUCTS.find((p) => p.id === item.id);
      return product ? { ...product, qty: item.qty } : null;
    })
    .filter(Boolean);

  const subtotal = enriched.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = calculateTierDiscount(subtotal);
  const grandTotal = subtotal - discount;

  // Dynamic Auto-Discount Progress Tracker
  const tracker = document.getElementById('discountTracker');
  let trackerText = '';
  let pct = 0;

  if (subtotal < 30000) {
    const rem = 30000 - subtotal;
    pct = Math.min(50, Math.round((subtotal / 30000) * 50));
    trackerText = `Add <strong class="text-cyan">${formatINR(rem)}</strong> more to unlock <strong>₹500 instant off</strong>`;
  } else if (subtotal < 60000) {
    const rem = 60000 - subtotal;
    pct = 50 + Math.min(50, Math.round(((subtotal - 30000) / 30000) * 50));
    trackerText = `<strong>₹500 OFF unlocked!</strong> Add <strong class="text-cyan">${formatINR(rem)}</strong> more for <strong>₹1,000 off</strong>`;
  } else {
    pct = 100;
    trackerText = `Max tier unlocked: <strong style="color:#34D399;">₹1,000 instant off</strong> + Free Insured Shipping!`;
  }

  tracker.innerHTML = `
    <div class="discount-tracker-text">${trackerText}</div>
    <div class="discount-bar-track">
      <div class="discount-bar-fill" style="width:${pct}%"></div>
    </div>
  `;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (enriched.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <p style="font-size:1rem; font-weight:600; color:var(--ink-primary); margin-bottom:8px;">Your loadout cart is empty</p>
        <p style="font-size:0.86rem; margin-bottom:18px;">Explore GPUs, consoles, or pick a curated Rig Tier to start building.</p>
        <button type="button" class="btn btn-primary btn-sm" id="emptyCartBrowseBtn">Browse Hardware</button>
      </div>
    `;
    footerEl.innerHTML = '';
    document.getElementById('emptyCartBrowseBtn')?.addEventListener('click', () => {
      closeAllOverlays();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  itemsEl.innerHTML = enriched
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="window.__lgnFallback(this)" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatINR(item.price)}</div>
          <div class="cart-qty-row">
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-minus="${item.id}">−</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-plus="${item.id}">+</button>
            </div>
            <button type="button" class="remove-btn" data-remove-item="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  footerEl.innerHTML = `
    <div class="rig-total-row">
      <span>Subtotal</span>
      <span class="mono">${formatINR(subtotal)}</span>
    </div>
    ${
      discount > 0
        ? `<div class="rig-total-row discount">
            <span>Auto Checkout Discount</span>
            <span class="mono">-${formatINR(discount)}</span>
          </div>`
        : ''
    }
    <div class="rig-total-row">
      <span>Insured Delivery</span>
      <span class="mono text-cyan">FREE</span>
    </div>
    <div class="rig-total-row grand" style="margin-bottom:6px;">
      <span>Total (incl. GST)</span>
      <span class="mono">${formatINR(grandTotal)}</span>
    </div>
    <button type="button" class="btn btn-primary" id="checkoutBtn">
      Proceed to Checkout · ${formatINR(grandTotal)}
    </button>
  `;

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    showToast(`Checkout ready for ${formatINR(grandTotal)} (GST invoice + free shipping)`);
  });
}

// ---------- Overlays (Search, Quick View, Cart) ----------
const backdrop = document.getElementById('overlayBackdrop');
const searchModal = document.getElementById('searchModal');
const quickViewModal = document.getElementById('quickViewModal');
const cartDrawer = document.getElementById('cartDrawer');
const mobileNavDrawer = document.getElementById('mobileNavDrawer');

function closeAllOverlays() {
  backdrop.classList.remove('open');
  searchModal.classList.remove('open');
  quickViewModal.classList.remove('open');
  cartDrawer.classList.remove('open');
  mobileNavDrawer?.classList.remove('open');
  document.body.style.overflow = '';
}

function openMobileNav() {
  closeAllOverlays();
  backdrop.classList.add('open');
  mobileNavDrawer?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openSearch() {
  closeAllOverlays();
  backdrop.classList.add('open');
  searchModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  const input = document.getElementById('searchInput');
  input.value = '';
  renderSearchResults('');
  setTimeout(() => input.focus(), 60);
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.specs.some((s) => s.toLowerCase().includes(q))
      )
    : PRODUCTS.slice(0, 6);

  const container = document.getElementById('searchResults');
  if (matches.length === 0) {
    container.innerHTML = `<div style="padding:24px; text-align:center; color:var(--ink-secondary);">No hardware found matching "${query}".</div>`;
    return;
  }

  container.innerHTML = matches
    .map(
      (p) => `
      <div class="search-result-row" data-quickview="${p.id}">
        <img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" />
        <div style="flex:1; min-width:0;">
          <div style="font-size:0.88rem; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</div>
          <div style="font-size:0.75rem; color:var(--ink-secondary);">${p.brand} · ${p.specs.join(' · ')}</div>
        </div>
        <div class="mono" style="font-weight:700; color:var(--lgn-cyan-bright); font-size:0.88rem;">${formatINR(p.price)}</div>
      </div>
    `
    )
    .join('');
}

function openQuickView(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  closeAllOverlays();
  backdrop.classList.add('open');
  quickViewModal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const savePct = getDiscountPercent(p.price, p.mrp);
  document.getElementById('quickViewContent').innerHTML = `
    <div class="qv-grid">
      <div class="qv-stage">
        <img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" />
      </div>
      <div class="qv-details">
        <button type="button" class="modal-close" id="closeQvBtn" aria-label="Close quick view">✕</button>
        <div class="product-brand">${p.brand} · ${p.categoryLabel}</div>
        <h3 style="font-family:var(--font-display); font-size:1.6rem; line-height:1.12; padding-right:34px;">${p.name}</h3>
        <p style="font-size:0.88rem; color:var(--ink-secondary);">${p.summary}</p>

        <div class="spec-row">
          ${p.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}
        </div>

        <div style="padding:12px; border-radius:var(--radius-sm); background:rgba(0,180,216,0.08); border:1px solid rgba(0,180,216,0.22); font-size:0.8rem; color:var(--ink-primary);">
          ✓ ${p.warranty} · GST Invoice Included
        </div>

        <div class="price-row" style="margin-top:4px;">
          <span class="price-main" style="font-size:1.45rem;">${formatINR(p.price)}</span>
          ${
            savePct > 0
              ? `<div class="price-compare">
                  <span class="price-mrp">${formatINR(p.mrp)}</span>
                  <span class="price-save">Save ${savePct}%</span>
                </div>`
              : ''
          }
        </div>

        <div style="display:flex; gap:10px; margin-top:auto;">
          <button type="button" class="btn btn-primary" style="flex:1;" id="qvAddBtn" ${!p.inStock ? 'disabled' : ''}>
            ${p.inStock ? 'Add to Cart' : 'Currently Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('closeQvBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('qvAddBtn')?.addEventListener('click', () => {
    addToCart(p.id, false);
    openCart();
    showToast(`Added ${p.brand} ${p.categoryLabel} to cart`);
  });
}

function openCart() {
  closeAllOverlays();
  backdrop.classList.add('open');
  cartDrawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ---------- Nav Dropdown & Filter Sync ----------
function closeNavDropdowns() {
  document.querySelectorAll('.nav-item.open').forEach((el) => {
    el.classList.remove('open');
    el.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
  });
}

function syncTabsUI() {
  document.querySelectorAll('#collectionTabs .tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
  });
}

function jumpToCategory(catId) {
  closeNavDropdowns();
  state.activeCategory = catId;
  state.activeTab = 'all';
  syncTabsUI();
  renderCategoryPills();
  renderProducts();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- Pointer Spotlight Effect for Tactile Hardware Feel ----------
function bindSpotlightEffect() {
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.bento-card, .product-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}

// ---------- Event Listeners ----------
function bindEvents() {
  // Sticky header elevation
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 18);
  });

  // Dropdown toggles
  document.querySelectorAll('[data-dropdown-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = btn.dataset.dropdownToggle;
      const navItem = document.getElementById(targetId);
      const willOpen = !navItem.classList.contains('open');
      closeNavDropdowns();
      if (willOpen) {
        navItem.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) closeNavDropdowns();

    // Delegated actions
    const jumpEl = e.target.closest('[data-jump-cat]');
    if (jumpEl) {
      jumpToCategory(jumpEl.dataset.jumpCat);
      return;
    }

    const filterEl = e.target.closest('[data-filter-cat]');
    if (filterEl) {
      state.activeCategory = filterEl.dataset.filterCat;
      renderCategoryPills();
      renderProducts();
      return;
    }

    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.addCart);
      return;
    }

    const qvEl = e.target.closest('[data-quickview]');
    if (qvEl) {
      openQuickView(qvEl.dataset.quickview);
      return;
    }

    const rigBtn = e.target.closest('[data-rig-tier]');
    if (rigBtn) {
      state.activeRigTier = rigBtn.dataset.rigTier;
      renderRigBuilder();
      return;
    }

    const minusBtn = e.target.closest('[data-qty-minus]');
    if (minusBtn) {
      updateCartQty(minusBtn.dataset.qtyMinus, -1);
      return;
    }

    const plusBtn = e.target.closest('[data-qty-plus]');
    if (plusBtn) {
      updateCartQty(plusBtn.dataset.qtyPlus, 1);
      return;
    }

    const removeBtn = e.target.closest('[data-remove-item]');
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeItem);
      return;
    }
  });

  // Collection tabs
  document.getElementById('collectionTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    state.activeTab = btn.dataset.tab;
    syncTabsUI();
    renderProducts();
  });

  // In-stock toggle & sort
  document.getElementById('inStockToggle').addEventListener('change', (e) => {
    state.inStockOnly = e.target.checked;
    renderProducts();
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // PS5 Bundle button
  document.getElementById('addPs5BundleBtn').addEventListener('click', () => {
    addToCart('ps5-digital-1tb', false);
    addToCart('cellbell-transformer-chair', false);
    openCart();
    showToast('Added PS5 + CellBell Gaming Chair bundle to cart!');
  });

  // Search, Cart, Backdrop
  document.getElementById('openSearchBtn').addEventListener('click', openSearch);
  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('openMobileNavBtn')?.addEventListener('click', openMobileNav);
  document.getElementById('closeMobileNavBtn')?.addEventListener('click', closeAllOverlays);
  backdrop.addEventListener('click', closeAllOverlays);

  document.getElementById('searchInput').addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  // Keyboard shortcuts (⌘K / Ctrl+K & Escape)
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeAllOverlays();
      closeNavDropdowns();
    }
  });

  // Newsletter form
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Subscribed! You will get early drop alerts from LetsGameNow.');
  });
}

// ---------- Init ----------
function init() {
  renderMegaMenu();
  renderCategoryBento();
  renderCategoryPills();
  renderProducts();
  renderRigBuilder();
  renderBrands();
  renderReviews();
  renderFaqs();
  renderCart();
  bindEvents();
  bindSpotlightEffect();
  bindRigHoverPreview();
  initHeroAnimations();
}

// ---------- Animated Flagship Multi-Product Hero Showcase ----------
function initHeroAnimations() {
  const frame = document.getElementById('heroFrame');
  const showcaseWrap = document.getElementById('heroShowcaseWrap') || frame;
  if (!frame) return;

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const mediaLayers = Array.from(frame.querySelectorAll('.hero-media-layer'));
  const copyPanels = Array.from(frame.querySelectorAll('.hero-slide-panel'));
  const stageCallouts = Array.from(frame.querySelectorAll('.hero-stage-callout'));
  const dockTabs = Array.from(showcaseWrap.querySelectorAll('.hero-dock-tab'));
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');

  // Telemetry metadata per flagship slide
  const TELEMETRY_SLIDES = [
    {
      label: 'Flagship In Stock',
      name: 'MSI RTX 5090 Trio OC · 32GB',
      price: '₹9,65,500 · Quick View →',
      quickview: 'msi-rtx-5090',
      href: null,
      palette: ['92, 212, 220', '220, 92, 92'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`
    },
    {
      label: 'Combo Bonus · Free Chair',
      name: 'PS5 1TB + CellBell Chair',
      price: '₹64,999 · View Bundle →',
      quickview: null,
      href: './bundles.html?bundle=ps5-chair',
      palette: ['249, 115, 22', '220, 92, 92'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>`
    },
    {
      label: 'ISGL Official Edition',
      name: 'CellBell Transformer Chair',
      price: '₹11,999 · Full Page →',
      quickview: null,
      href: './chair.html',
      palette: ['168, 85, 247', '92, 212, 220'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 11V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6"/><path d="M5 11h14v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4Z"/><path d="M12 17v4M8 21h8"/></svg>`
    },
    {
      label: '54 Laptops In Catalog',
      name: 'RTX & DDR5 Pro Laptops',
      price: 'From ₹65,990 · Shop All →',
      quickview: null,
      href: './catalog.html?category=laptops',
      palette: ['92, 212, 220', '168, 85, 247'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`
    }
  ];

  const telemetryBtn = document.getElementById('heroTelemetryBtn');
  const telemetryIcon = document.getElementById('heroTelemetryIcon');
  const telemetryLabel = document.getElementById('heroTelemetryLabel');
  const telemetryName = document.getElementById('heroTelemetryName');
  const telemetryPrice = document.getElementById('heroTelemetryPrice');

  let activeSlide = 0;
  let slideTimer = null;
  let isPaused = false;
  const SLIDE_DURATION = 7000;
  let currentPalette = TELEMETRY_SLIDES[0].palette;

  function syncTelemetry(idx) {
    const t = TELEMETRY_SLIDES[idx];
    if (!telemetryBtn || !t) return;
    if (telemetryIcon) telemetryIcon.innerHTML = t.icon;
    if (telemetryLabel) telemetryLabel.textContent = t.label;
    if (telemetryName) telemetryName.textContent = t.name;
    if (telemetryPrice) telemetryPrice.textContent = t.price;
    if (t.quickview) {
      telemetryBtn.dataset.quickview = t.quickview;
      delete telemetryBtn.dataset.href;
    } else {
      delete telemetryBtn.dataset.quickview;
      telemetryBtn.dataset.href = t.href || './catalog.html';
    }
  }

  if (telemetryBtn) {
    telemetryBtn.addEventListener('click', () => {
      if (!telemetryBtn.dataset.quickview && telemetryBtn.dataset.href) {
        window.location.href = telemetryBtn.dataset.href;
      }
    });
  }

  function resetDockProgress(tab) {
    const fill = tab.querySelector('.hero-dock-progress-fill');
    if (!fill) return;
    fill.style.animation = 'none';
    // Force reflow so the 7s progress bar restarts cleanly
    void fill.offsetWidth;
    fill.style.animation = '';
  }

  function goToSlide(idx, restartTimer = true) {
    const total = mediaLayers.length;
    if (!total) return;
    activeSlide = ((idx % total) + total) % total;
    frame.dataset.activeSlide = String(activeSlide);
    currentPalette = TELEMETRY_SLIDES[activeSlide].palette;

    mediaLayers.forEach((el, i) => {
      const img = el.querySelector('.hero-bg-image');
      if (img) {
        img.style.transform = '';
        img.style.animation = '';
      }
      el.classList.toggle('active', i === activeSlide);
    });
    copyPanels.forEach((el, i) => el.classList.toggle('active', i === activeSlide));
    stageCallouts.forEach((el, i) => el.classList.toggle('active', i === activeSlide));
    dockTabs.forEach((tab, i) => {
      const isNowActive = i === activeSlide;
      tab.classList.toggle('active', isNowActive);
      tab.setAttribute('aria-selected', isNowActive ? 'true' : 'false');
      if (isNowActive) resetDockProgress(tab);
    });

    syncTelemetry(activeSlide);

    if (restartTimer) scheduleNextSlide();
  }

  function scheduleNextSlide() {
    clearTimeout(slideTimer);
    if (prefersReduced || isPaused) return;
    slideTimer = setTimeout(() => {
      goToSlide(activeSlide + 1, true);
    }, SLIDE_DURATION);
  }

  // Dock tab clicks + Prev/Next arrows
  dockTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = Number(tab.dataset.goSlide);
      if (!Number.isNaN(target)) goToSlide(target, true);
    });
  });

  prevBtn?.addEventListener('click', () => goToSlide(activeSlide - 1, true));
  nextBtn?.addEventListener('click', () => goToSlide(activeSlide + 1, true));

  // Pause auto-rotation cleanly on pointer hover over banner or dock
  showcaseWrap.addEventListener('mouseenter', () => {
    isPaused = true;
    showcaseWrap.classList.add('is-paused');
    clearTimeout(slideTimer);
  });

  showcaseWrap.addEventListener('mouseleave', () => {
    isPaused = false;
    showcaseWrap.classList.remove('is-paused');
    const activeTab = dockTabs[activeSlide];
    if (activeTab) resetDockProgress(activeTab);
    scheduleNextSlide();
  });

  // Slide 2 Interactive Chair Recline Angle Animator (90° / 120° / 160° / 180°)
  const angleBar = document.getElementById('heroChairAngles');
  const chairHud = document.getElementById('heroChairHud');
  const chairDeg = document.getElementById('heroChairDeg');
  const chairMode = document.getElementById('heroChairMode');
  const anglePills = angleBar ? Array.from(angleBar.querySelectorAll('[data-chair-angle]')) : [];
  let activeAngleIdx = 0;
  let userPickedAngle = false;

  function setChairAngle(idx) {
    if (!anglePills.length) return;
    activeAngleIdx = idx % anglePills.length;
    const pill = anglePills[activeAngleIdx];
    const angle = pill.dataset.chairAngle;
    const mode = pill.dataset.chairMode;

    anglePills.forEach((btn, i) => btn.classList.toggle('active', i === activeAngleIdx));
    if (chairHud) chairHud.dataset.angle = angle;
    if (chairDeg) chairDeg.textContent = `${angle}°`;
    if (chairMode) chairMode.textContent = mode;
  }

  anglePills.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      userPickedAngle = true;
      setChairAngle(i);
    });
  });

  if (!prefersReduced && anglePills.length) {
    setInterval(() => {
      if (activeSlide === 2 && !userPickedAngle) {
        setChairAngle(activeAngleIdx + 1);
      }
    }, 2100);
  }

  // Start slide timer
  syncTelemetry(0);
  scheduleNextSlide();

  if (prefersReduced) return;

  // 1. Kinetic Headline Accent Word Flip (Slide 0)
  const wordEl = document.getElementById('heroRotatingWord');
  if (wordEl) {
    const words = ['DOMINATE.', 'OUTPLAY.', 'CONQUER.', 'LEVEL UP.'];
    let idx = 0;
    setInterval(() => {
      if (activeSlide !== 0) return;
      wordEl.classList.add('flipping');
      setTimeout(() => {
        idx = (idx + 1) % words.length;
        wordEl.textContent = words[idx];
        wordEl.classList.remove('flipping');
      }, 280);
    }, 3200);
  }

  // 2. Smooth 3D Interactive Mouse Parallax on Active Flagship Product Stage
  frame.addEventListener('mousemove', (e) => {
    const activeLayer = mediaLayers[activeSlide];
    const bgImg = activeLayer?.querySelector('.hero-bg-image');
    if (!bgImg) return;
    const r = frame.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    bgImg.style.animation = 'none';
    bgImg.style.transform = `scale(1.06) translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) rotateY(${(nx * 2.4).toFixed(2)}deg)`;
  });

  frame.addEventListener('mouseleave', () => {
    mediaLayers.forEach((layer) => {
      const bgImg = layer.querySelector('.hero-bg-image');
      if (bgImg) {
        bgImg.style.transform = '';
        bgImg.style.animation = '';
      }
    });
  });

  // 3. Lightweight Adaptive Ambient Particle Field (tints to active flagship slide)
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const particles = [];
  const COUNT = 28;

  function resize() {
    const rect = frame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.18 + Math.random() * 0.42),
      alpha: 0.24 + Math.random() * 0.52,
      accentSlot: i % 4 === 0 ? 1 : 0
    });
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const rgb = currentPalette[p.accentSlot] || '92, 212, 220';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
      ctx.shadowColor = `rgba(${rgb}, 0.8)`;
      ctx.shadowBlur = 8;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ---------- Floating Hover Spec Preview Card for Rig Tier Items ----------
let rigHoverCardEl = null;
let rigActiveRow = null;

function ensureRigHoverCard() {
  if (!rigHoverCardEl) {
    rigHoverCardEl = document.createElement('div');
    rigHoverCardEl.className = 'rig-hover-popover';
    rigHoverCardEl.setAttribute('role', 'tooltip');
    document.body.appendChild(rigHoverCardEl);
  }
  return rigHoverCardEl;
}

function showRigHoverCard(rowEl, productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const card = ensureRigHoverCard();
  const savePct = getDiscountPercent(p.price, p.mrp);

  card.innerHTML = `
    <div class="rig-hover-stage">
      <img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" />
    </div>
    <div class="rig-hover-info">
      <div class="product-meta-row">
        <span class="product-brand">${p.brand} · ${p.categoryLabel}</span>
        <span class="product-rating">★ ${p.rating.toFixed(1)}</span>
      </div>
      <div class="rig-hover-title">${p.name}</div>
      <div class="rig-hover-summary">${p.summary}</div>
      <div class="spec-row">
        ${p.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}
      </div>
      <div class="rig-hover-warranty">✓ ${p.warranty}</div>
      <div class="rig-hover-price-row">
        <span class="rig-hover-price-main">${formatINR(p.price)}</span>
        ${savePct > 0 ? `<span class="price-mrp">${formatINR(p.mrp)}</span><span class="price-save">-${savePct}%</span>` : ''}
      </div>
    </div>
  `;

  if (rigActiveRow && rigActiveRow !== rowEl) rigActiveRow.classList.remove('hovered');
  rigActiveRow = rowEl;
  rowEl.classList.add('hovered');
  card.classList.add('visible');

  const rect = rowEl.getBoundingClientRect();
  const cardW = card.offsetWidth || 660;
  const cardH = card.offsetHeight || 340;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let left;
  let top;
  if (vw >= 960) {
    left = Math.min(rect.right + 16, vw - cardW - 18);
    top = rect.top + rect.height / 2 - cardH / 2;
  } else {
    left = Math.max(14, Math.min(vw - cardW - 14, rect.left + (rect.width - cardW) / 2));
    top = rect.top - cardH - 12;
    if (top < 76) top = rect.bottom + 12;
  }
  left = Math.max(14, Math.min(vw - cardW - 14, left));
  top = Math.max(80, Math.min(vh - cardH - 16, top));
  card.style.left = `${Math.round(left)}px`;
  card.style.top = `${Math.round(top)}px`;
}

function hideRigHoverCard() {
  if (rigHoverCardEl) rigHoverCardEl.classList.remove('visible');
  if (rigActiveRow) {
    rigActiveRow.classList.remove('hovered');
    rigActiveRow = null;
  }
}

function bindRigHoverPreview() {
  const container = document.getElementById('rigTierContent');
  if (!container) return;
  container.addEventListener('mouseover', (e) => {
    const row = e.target.closest('[data-hover-product]');
    if (row && row !== rigActiveRow) showRigHoverCard(row, row.dataset.hoverProduct);
  });
  container.addEventListener('mouseout', (e) => {
    const row = e.target.closest('[data-hover-product]');
    if (!row) return;
    const to = e.relatedTarget;
    if (!to || (!row.contains(to) && !to.closest?.('[data-hover-product]'))) hideRigHoverCard();
  });
  window.addEventListener('scroll', hideRigHoverCard, { passive: true });
}

init();

// Sync cart when updated by Gear Advisor chatbot
window.addEventListener('lgn:cart-updated', () => {
  state.cart = loadCart();
  renderCart();
});
