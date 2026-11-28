/* ==========================================================================
   SHOP. LETS GAME NOW — Dedicated Rig Finder Controller
   Top 1-Flagship Product Showcase + Interactive Rig Tier Customizer
   ========================================================================== */

import { MEGA_MENU_GROUPS, PRODUCTS, RIG_TIERS } from './data.js';

const PERF_SCORES = {
  'esports-1080p': [
    { label: '1080p Competitive (Valorant / CS2)', value: '240+ FPS', pct: 95 },
    { label: '1440p AAA Gaming', value: '90 FPS', pct: 62 },
    { label: '4K Ray Tracing', value: 'Entry', pct: 35 }
  ],
  'quadhd-1440p': [
    { label: '1080p Competitive (Valorant / CS2)', value: '360+ FPS', pct: 100 },
    { label: '1440p Ultra + DLSS 4', value: '165+ FPS', pct: 92 },
    { label: '4K Ray Tracing', value: '75 FPS', pct: 68 }
  ],
  'console-lounge': [
    { label: '4K 60/120Hz Console Output', value: '120Hz HDMI 2.1', pct: 94 },
    { label: 'NVMe Load Speeds', value: '7,300 MB/s', pct: 96 },
    { label: 'Ergonomic Comfort', value: '180° Recline', pct: 95 }
  ],
  'flagship-4k': [
    { label: '1440p Ultra Competitive', value: '400+ FPS', pct: 100 },
    { label: '4K Ultra + Path Tracing + DLSS 4', value: '180+ FPS', pct: 100 },
    { label: 'Local AI / 3D Rendering (32GB GDDR7)', value: 'Workstation Class', pct: 100 }
  ]
};

const state = {
  activeTierId: RIG_TIERS[0].id,
  excludedIds: new Set(),
  cart: loadCart()
};

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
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
  } catch {}
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" fill="none">
      <rect width="240" height="160" rx="12" fill="#E8EEF5"/>
      <rect x="52" y="34" width="136" height="92" rx="10" fill="#0C111B" stroke="#00B4D8" stroke-width="2.5"/>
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

// ---------- Mega Menu ----------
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
        <img src="./public/images/bundle-ps5.jpg" alt="PS5 GTA VI Bundle" />
        <div style="margin-top:12px;">
          <span class="bundle-tag" style="margin-bottom:6px; font-size:0.64rem;">Limited Bundle</span>
          <h4>PS5 + Free CellBell Chair</h4>
          <p>Free Gaming Chair worth ₹11,999 + ₹1,000 auto checkout discount.</p>
        </div>
      </div>
      <a href="./bundles.html?bundle=ps5-chair" class="btn btn-primary btn-sm">View Deal →</a>
    </div>
  `;

  grid.innerHTML = colsHtml + spotlightHtml;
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

// ---------- Interactive Rig Builder ----------
function renderRigBuilder() {
  const tabsEl = document.getElementById('rigTierTabs');
  const bodyEl = document.getElementById('rigTierContent');

  tabsEl.innerHTML = RIG_TIERS.map(
    (tier) => `
      <button
        type="button"
        class="rig-tab ${tier.id === state.activeTierId ? 'active' : ''}"
        data-rig-tier="${tier.id}"
        role="tab"
        aria-selected="${tier.id === state.activeTierId ? 'true' : 'false'}"
      >
        <span class="rig-tab-title">${tier.label}</span>
        <span class="rig-tab-fps">${tier.fpsBadge}</span>
      </button>
    `
  ).join('');

  const tier = RIG_TIERS.find((t) => t.id === state.activeTierId) || RIG_TIERS[0];
  const allParts = tier.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const grouped = groupRigParts(allParts);
  const selectedParts = allParts.filter((p) => !state.excludedIds.has(p.id));
  const subtotal = selectedParts.reduce((sum, p) => sum + p.price, 0);
  const autoDiscount = calculateTierDiscount(subtotal);
  const grandTotal = subtotal - autoDiscount;
  const meters = PERF_SCORES[tier.id] || [];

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
                .map((p) => {
                  const isIncluded = !state.excludedIds.has(p.id);
                  return `
                    <label class="rig-part-item interactive ${isIncluded ? '' : 'excluded'}" data-hover-product="${p.id}">
                      <input
                        type="checkbox"
                        class="rig-part-check"
                        data-toggle-part="${p.id}"
                        ${isIncluded ? 'checked' : ''}
                      />
                      <div class="rig-part-thumb">
                        <img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" />
                      </div>
                      <div class="rig-part-info">
                        <div class="rig-part-cat">${p.categoryLabel} · ${p.brand}</div>
                        <div class="rig-part-name">${p.name}</div>
                      </div>
                      <div class="rig-part-price">${formatINR(p.price)}</div>
                    </label>
                  `;
                })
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

      <div class="perf-meters">
        ${meters
          .map(
            (m) => `
            <div class="perf-meter-row">
              <div class="perf-meter-head">
                <span>${m.label}</span>
                <strong>${m.value}</strong>
              </div>
              <div class="perf-bar-track">
                <div class="perf-bar-fill" style="width:${m.pct}%;"></div>
              </div>
            </div>
          `
          )
          .join('')}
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
          <span>Selected Components (${selectedParts.length} of ${allParts.length})</span>
          <span class="mono">${formatINR(subtotal)}</span>
        </div>
        ${
          autoDiscount > 0
            ? `<div class="rig-total-row discount">
                <span>LetsGameNow Auto Tier Off</span>
                <span class="mono">-${formatINR(autoDiscount)}</span>
              </div>`
            : ''
        }
        <div class="rig-total-row">
          <span>Insured Pan-India Shipping</span>
          <span class="mono text-cyan">FREE</span>
        </div>
        <div class="rig-total-row grand">
          <span>Estimated Total</span>
          <span class="mono">${formatINR(grandTotal)}</span>
        </div>
      </div>

      <button type="button" class="btn btn-primary" id="addSelectedRigBtn" ${selectedParts.length === 0 ? 'disabled' : ''}>
        Add Selected Rig to Cart (${selectedParts.length} Items)
      </button>
    </div>
  `;

  document.getElementById('addSelectedRigBtn')?.addEventListener('click', () => {
    selectedParts.forEach((p) => addProductToCart(p.id, false));
    openCart();
    showToast(`Added ${selectedParts.length} parts from ${tier.label} to your cart`);
  });
}

// ---------- Shared Cart ----------
function addProductToCart(productId, notify = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !product.inStock) return;
  const existing = state.cart.find((i) => i.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: productId, qty: 1 });
  saveCart();
  renderCart();
  if (notify) showToast(`Added ${product.brand} ${product.categoryLabel} to cart`);
}

function updateCartQty(itemId, delta) {
  const idx = state.cart.findIndex((i) => i.id === itemId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function removeFromCart(itemId) {
  state.cart = state.cart.filter((i) => i.id !== itemId);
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

  const tracker = document.getElementById('discountTracker');
  let trackerText = '';
  let pct = 0;
  if (subtotal < 30000) {
    pct = Math.min(50, Math.round((subtotal / 30000) * 50));
    trackerText = `Add <strong class="text-cyan">${formatINR(30000 - subtotal)}</strong> more to unlock <strong>₹500 instant off</strong>`;
  } else if (subtotal < 60000) {
    pct = 50 + Math.min(50, Math.round(((subtotal - 30000) / 30000) * 50));
    trackerText = `<strong>₹500 OFF unlocked!</strong> Add <strong class="text-cyan">${formatINR(60000 - subtotal)}</strong> more for <strong>₹1,000 off</strong>`;
  } else {
    pct = 100;
    trackerText = `Max tier unlocked: <strong style="color:#34D399;">₹1,000 instant off</strong> + Free Insured Shipping!`;
  }

  tracker.innerHTML = `
    <div class="discount-tracker-text">${trackerText}</div>
    <div class="discount-bar-track"><div class="discount-bar-fill" style="width:${pct}%"></div></div>
  `;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (enriched.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty"><p style="font-size:1rem; font-weight:600; color:var(--ink-primary); margin-bottom:8px;">Your loadout cart is empty</p><p style="font-size:0.86rem;">Add our flagship RTX 5090 or pick a Rig Tier to start building.</p></div>`;
    footerEl.innerHTML = '';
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
    <div class="rig-total-row"><span>Subtotal</span><span class="mono">${formatINR(subtotal)}</span></div>
    ${discount > 0 ? `<div class="rig-total-row discount"><span>Auto Checkout Discount</span><span class="mono">-${formatINR(discount)}</span></div>` : ''}
    <div class="rig-total-row"><span>Insured Delivery</span><span class="mono text-cyan">FREE</span></div>
    <div class="rig-total-row grand" style="margin-bottom:6px;"><span>Total (incl. GST)</span><span class="mono">${formatINR(grandTotal)}</span></div>
    <button type="button" class="btn btn-primary" id="checkoutBtn">Proceed to Checkout · ${formatINR(grandTotal)}</button>
  `;

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    showToast(`Checkout ready for ${formatINR(grandTotal)} (GST invoice + free shipping)`);
  });
}

// ---------- Overlays & Events ----------
const backdrop = document.getElementById('overlayBackdrop');
const searchModal = document.getElementById('searchModal');
const cartDrawer = document.getElementById('cartDrawer');
const mobileNavDrawer = document.getElementById('mobileNavDrawer');

function closeAllOverlays() {
  backdrop.classList.remove('open');
  searchModal.classList.remove('open');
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

function openCart() {
  closeAllOverlays();
  backdrop.classList.add('open');
  cartDrawer.classList.add('open');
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
          p.categoryLabel.toLowerCase().includes(q)
      )
    : PRODUCTS.slice(0, 6);

  document.getElementById('searchResults').innerHTML = matches.length
    ? matches
        .map(
          (p) => `
          <a href="./catalog.html?q=${encodeURIComponent(p.brand)}" class="search-result-row">
            <img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" />
            <div style="flex:1; min-width:0;">
              <div style="font-size:0.88rem; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</div>
              <div style="font-size:0.75rem; color:var(--ink-secondary);">${p.brand} · ${p.categoryLabel}</div>
            </div>
            <div class="mono" style="font-weight:700; color:var(--lgn-cyan-bright); font-size:0.88rem;">${formatINR(p.price)}</div>
          </a>
        `
        )
        .join('')
    : `<div style="padding:24px; text-align:center; color:var(--ink-secondary);">No hardware found matching "${query}".</div>`;
}

function closeNavDropdowns() {
  document.querySelectorAll('.nav-item.open').forEach((el) => {
    el.classList.remove('open');
    el.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
  });
}

function bindEvents() {
  window.addEventListener('scroll', () => {
    document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 18);
  });

  document.querySelectorAll('[data-dropdown-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const navItem = document.getElementById(btn.dataset.dropdownToggle);
      const willOpen = !navItem.classList.contains('open');
      closeNavDropdowns();
      if (willOpen) {
        navItem.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Flagship CTAs
  document.getElementById('addFlagshipGpuBtn').addEventListener('click', () => {
    addProductToCart('msi-rtx-5090', false);
    openCart();
    showToast('Added Flagship MSI RTX 5090 Gaming Trio OC to cart!');
  });

  document.getElementById('jumpFlagshipRigBtn').addEventListener('click', () => {
    state.activeTierId = 'flagship-4k';
    state.excludedIds.clear();
    renderRigBuilder();
    document.getElementById('rigMatcher').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-toggle-part]')) {
      const id = e.target.dataset.togglePart;
      if (e.target.checked) state.excludedIds.delete(id);
      else state.excludedIds.add(id);
      renderRigBuilder();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) closeNavDropdowns();

    const rigTab = e.target.closest('[data-rig-tier]');
    if (rigTab) {
      state.activeTierId = rigTab.dataset.rigTier;
      state.excludedIds.clear();
      renderRigBuilder();
      return;
    }

    const minusBtn = e.target.closest('[data-qty-minus]');
    if (minusBtn) return updateCartQty(minusBtn.dataset.qtyMinus, -1);

    const plusBtn = e.target.closest('[data-qty-plus]');
    if (plusBtn) return updateCartQty(plusBtn.dataset.qtyPlus, 1);

    const removeBtn = e.target.closest('[data-remove-item]');
    if (removeBtn) return removeFromCart(removeBtn.dataset.removeItem);
  });

  document.getElementById('openSearchBtn').addEventListener('click', openSearch);
  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('openMobileNavBtn')?.addEventListener('click', openMobileNav);
  document.getElementById('closeMobileNavBtn')?.addEventListener('click', closeAllOverlays);
  backdrop.addEventListener('click', closeAllOverlays);
  document.getElementById('searchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeAllOverlays();
      closeNavDropdowns();
      hideRigHoverCard();
    }
  });

  bindRigHoverPreview();
}

// ---------- Floating Hover Spec Preview Card ----------
let hoverCardEl = null;
let activeHoverRow = null;

function ensureHoverCard() {
  if (!hoverCardEl) {
    hoverCardEl = document.createElement('div');
    hoverCardEl.className = 'rig-hover-popover';
    hoverCardEl.setAttribute('role', 'tooltip');
    document.body.appendChild(hoverCardEl);
  }
  return hoverCardEl;
}

function showRigHoverCard(rowEl, productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const card = ensureHoverCard();
  const savePct = p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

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

  if (activeHoverRow && activeHoverRow !== rowEl) {
    activeHoverRow.classList.remove('hovered');
  }
  activeHoverRow = rowEl;
  rowEl.classList.add('hovered');

  card.classList.add('visible');

  // Position smartly to the right of the hovered row (clamped cleanly inside viewport)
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
    if (top < 76) {
      top = rect.bottom + 12;
    }
  }

  left = Math.max(14, Math.min(vw - cardW - 14, left));
  top = Math.max(80, Math.min(vh - cardH - 16, top));
  card.style.left = `${Math.round(left)}px`;
  card.style.top = `${Math.round(top)}px`;
}

function hideRigHoverCard() {
  if (hoverCardEl) hoverCardEl.classList.remove('visible');
  if (activeHoverRow) {
    activeHoverRow.classList.remove('hovered');
    activeHoverRow = null;
  }
}

function bindRigHoverPreview() {
  const container = document.getElementById('rigTierContent');
  if (!container) return;

  container.addEventListener('mouseover', (e) => {
    const row = e.target.closest('[data-hover-product]');
    if (!row) return;
    if (row !== activeHoverRow) {
      showRigHoverCard(row, row.dataset.hoverProduct);
    }
  });

  container.addEventListener('mouseout', (e) => {
    const row = e.target.closest('[data-hover-product]');
    if (!row) return;
    const to = e.relatedTarget;
    if (!to || !row.contains(to)) {
      if (!to || !to.closest?.('[data-hover-product]')) {
        hideRigHoverCard();
      }
    }
  });

  window.addEventListener('scroll', hideRigHoverCard, { passive: true });
}

renderMegaMenu();
renderRigBuilder();
renderCart();
bindEvents();

// Sync cart when updated by Gear Advisor chatbot
window.addEventListener('lgn:cart-updated', () => {
  state.cart = loadCart();
  renderCart();
});
