/* ==========================================================================
   SHOP. LETS GAME NOW — Simplified Bundles & Deals Controller
   Clean hierarchy: 1 focused bundle spotlight, compact variant pills,
   exact included items list, and immediately readable specification table
   ========================================================================== */

import { BUNDLES, MEGA_MENU_GROUPS, PRODUCTS } from './data.js';

const params = new URLSearchParams(window.location.search);
const initialBundle = BUNDLES.find((b) => b.id === params.get('bundle')) || BUNDLES[0];

const state = {
  filterCat: 'all',
  activeBundleId: initialBundle.id,
  activeVariantId: initialBundle.variants[0].id,
  cart: loadCart()
};

function getActiveBundle() {
  return BUNDLES.find((b) => b.id === state.activeBundleId) || BUNDLES[0];
}

function getActiveVariant(bundle) {
  return bundle.variants.find((v) => v.id === state.activeVariantId) || bundle.variants[0];
}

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

// ---------- Render Focused Bundle Spotlight ----------
function renderActiveBundle() {
  const bundle = getActiveBundle();
  const variant = getActiveVariant(bundle);
  const autoOff = calculateTierDiscount(variant.price);
  const finalPrice = variant.price - autoOff;
  const totalSavings = Math.max(0, variant.mrp - finalPrice);
  const badgeClass = bundle.badgeType === 'red' ? 'badge-red' : 'badge-cyan';

  document.getElementById('activeBundleMount').innerHTML = `
    <div class="bundle-spotlight-shell">
      <div class="bundle-spotlight-top">
        <!-- Left: Clean Hero Photo -->
        <div class="bundle-spotlight-media">
          <span class="bundle-stage-badge ${badgeClass}">${bundle.badge}</span>
          <img src="${bundle.heroImage}" alt="${bundle.title}" onerror="window.__lgnFallback(this)" />
        </div>

        <!-- Right: Clean Summary, Compact Variant Pills & Price CTA -->
        <div class="bundle-spotlight-info">
          <div class="section-eyebrow" style="margin-bottom:6px;">${bundle.categoryName}</div>
          <h2 class="bundle-spotlight-title">${bundle.title}</h2>
          <p class="bundle-spotlight-desc">${bundle.subtitle}</p>

          <!-- Compact 1-Line Variant Pills -->
          <div class="simple-variant-block">
            <div class="simple-variant-heading">
              <span>${bundle.variantLabel}</span>
              <span class="mono text-cyan" style="font-size:0.75rem;">${variant.status}</span>
            </div>
            <div class="variant-pill-row">
              ${bundle.variants
                .map(
                  (v) => `
                  <button
                    type="button"
                    class="variant-pill-btn ${v.id === variant.id ? 'active' : ''}"
                    data-pick-variant="${v.id}"
                  >
                    <span class="vp-label">${v.label}</span>
                    <span class="vp-price mono">${formatINR(v.price)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <!-- Clean Price + Action Row -->
          <div class="simple-price-box">
            <div>
              <div style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap;">
                <span class="bundle-final-price">${formatINR(finalPrice)}</span>
                <span class="price-mrp" style="font-size:0.95rem;">${formatINR(variant.mrp)}</span>
                <span class="bundle-savings-pill">Save ${formatINR(totalSavings)}</span>
              </div>
              <div class="bundle-emi-note" style="margin-top:4px;">
                ${autoOff > 0 ? `Includes <strong style="color:#34D399;">${formatINR(autoOff)}</strong> auto checkout off · ` : ''}Free insured delivery · GST invoice &amp; EasyEMI
              </div>
            </div>

            <button type="button" class="btn btn-primary" id="addSimpleBundleBtn">
              Add Bundle to Cart · ${formatINR(finalPrice)}
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom Split: Exact Included Items (Left) + Detailed Specs Table (Right) -->
      <div class="bundle-details-split">
        <div class="bundle-included-box">
          <div class="detail-box-title">Included In This Bundle (${variant.included.length} Items)</div>
          <div class="included-items-stack">
            ${variant.included
              .map(
                (item) => `
                <div class="included-item-row">
                  <div class="included-thumb">
                    <img src="${item.image}" alt="${item.name}" onerror="window.__lgnFallback(this)" />
                  </div>
                  <div class="included-copy">
                    <span class="included-role">${item.role}</span>
                    <strong>${item.name}</strong>
                    <p>${item.note}</p>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="bundle-specs-box">
          <div class="detail-box-title">Detailed Specifications — ${variant.label}</div>
          <table class="spec-table compact-spec-table">
            <tbody>
              ${variant.specs
                .map(
                  ([k, v]) => `
                  <tr>
                    <td class="spec-col-label" style="width:32%;">${k}</td>
                    <td>${v}</td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById('addSimpleBundleBtn').addEventListener('click', () => {
    addBundleToCart(bundle, variant);
  });
}

// ---------- Render All Bundles Cards Grid ----------
function renderBundlesGrid() {
  const filtered =
    state.filterCat === 'all' ? BUNDLES : BUNDLES.filter((b) => b.category === state.filterCat);

  document.getElementById('bundlesListGrid').innerHTML = filtered
    .map((b) => {
      const startPrice = Math.min(...b.variants.map((v) => v.price));
      const isCurrent = b.id === state.activeBundleId;
      const badgeClass = b.badgeType === 'red' ? 'badge-red' : 'badge-cyan';

      return `
        <article class="bundle-mini-card ${isCurrent ? 'active' : ''}" data-open-bundle="${b.id}">
          <div class="bundle-mini-media">
            <span class="product-badge ${badgeClass}">${b.badge}</span>
            <img src="${b.heroImage}" alt="${b.title}" loading="lazy" />
          </div>
          <div class="bundle-mini-body">
            <span class="product-brand">${b.categoryName} · ${b.variants.length} Variants</span>
            <h3>${b.title}</h3>
            <div class="bundle-mini-footer">
              <div>
                <span style="font-size:0.72rem; color:var(--ink-muted); display:block;">Starting from</span>
                <span class="mono" style="font-size:1.1rem; font-weight:700;">${formatINR(startPrice)}</span>
              </div>
              <span class="btn btn-sm ${isCurrent ? 'btn-primary' : 'btn-secondary'}">
                ${isCurrent ? 'Viewing Now' : 'View Specs →'}
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ---------- Shared Cart & Search ----------
function addBundleToCart(bundle, variant) {
  const customId = `bundle-${bundle.id}-${variant.id}`;
  const existing = state.cart.find((i) => i.id === customId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: customId,
      qty: 1,
      customItem: {
        name: `${bundle.title} (${variant.label})`,
        price: variant.price,
        image: variant.included[0]?.image || bundle.heroImage
      }
    });
  }
  saveCart();
  renderCart();
  openCart();
  showToast(`Added ${bundle.title} (${variant.label}) to cart`);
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
    itemsEl.innerHTML = `<div class="cart-empty"><p style="font-size:1rem; font-weight:600; color:var(--ink-primary); margin-bottom:8px;">Your loadout cart is empty</p><p style="font-size:0.86rem;">Pick any bundle to unlock automatic tier savings.</p></div>`;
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

  document.getElementById('bundleCategoryPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bundle-cat]');
    if (!btn) return;
    state.filterCat = btn.dataset.bundleCat;
    document.querySelectorAll('#bundleCategoryPills .cat-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.bundleCat === state.filterCat);
    });
    const visible = state.filterCat === 'all' ? BUNDLES : BUNDLES.filter((b) => b.category === state.filterCat);
    if (visible.length && !visible.some((b) => b.id === state.activeBundleId)) {
      state.activeBundleId = visible[0].id;
      state.activeVariantId = visible[0].variants[0].id;
      renderActiveBundle();
    }
    renderBundlesGrid();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) closeNavDropdowns();

    const variantBtn = e.target.closest('[data-pick-variant]');
    if (variantBtn) {
      state.activeVariantId = variantBtn.dataset.pickVariant;
      renderActiveBundle();
      return;
    }

    const openBundleCard = e.target.closest('[data-open-bundle]');
    if (openBundleCard) {
      const next = BUNDLES.find((b) => b.id === openBundleCard.dataset.openBundle);
      if (next) {
        state.activeBundleId = next.id;
        state.activeVariantId = next.variants[0].id;
        history.replaceState(null, '', `./bundles.html?bundle=${next.id}`);
        renderActiveBundle();
        renderBundlesGrid();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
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
    }
  });
}

renderMegaMenu();
renderActiveBundle();
renderBundlesGrid();
renderCart();
bindEvents();

// Sync cart when updated by Gear Advisor chatbot
window.addEventListener('lgn:cart-updated', () => {
  state.cart = loadCart();
  renderCart();
});
