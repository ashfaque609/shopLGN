/* ==========================================================================
   SHOP. LETS GAME NOW — Dedicated Catalog Page Controller
   Supports URL query params (?category=gpus, ?brand=MSI, ?q=rtx),
   multi-brand filtering, price ranges, Grid/List toggle & shared Cart
   ========================================================================== */

import { CATEGORIES, MEGA_MENU_GROUPS, PRODUCTS } from './data.js?v=3';

const FLAGSHIP_CATEGORY_SHOWCASE = [
  {
    id: 'all',
    tabLabel: 'All',
    count: PRODUCTS.length,
    eyebrow: 'Complete Hardware Lineup · All Categories',
    title: 'Flagship PC Hardware & Gaming Gear',
    subtitle: 'Factory-sealed RTX 50-series GPUs, unlocked CPUs, high-clock DDR5 RAM, PS5-ready NVMe SSDs, esports monitors & gaming laptops — all backed by official India warranty.',
    productId: 'msi-rtx-5090',
    image: './public/images/hero-rig.jpg',
    fullBleed: true,
    telemetry: '24 FEATURED · 500+ STORE SKUs · INSURED',
    specs: ['RTX 50 Series GPUs', 'AM5 & 14th Gen CPUs', 'DDR5 & Gen 4 NVMe', '₹500 / ₹1,000 Auto Off'],
    accent: 'cyan'
  },
  {
    id: 'gpus',
    tabLabel: 'Graphics Cards',
    count: 111,
    eyebrow: 'Market Flagship · GeForce RTX 50 Series',
    title: 'MSI GeForce RTX 5090 Gaming Trio OC',
    subtitle: 'The undisputed 4K ray-tracing & AI powerhouse — 32GB next-gen GDDR7 memory, TRI FROZR 4 triple-fan thermals, and full DLSS 4 Multi-Frame Generation.',
    productId: 'msi-rtx-5090',
    image: './public/images/flagship-gpu-banner.jpg',
    fullBleed: true,
    telemetry: '32GB GDDR7 · PCIe 5.0 · 4K ULTRA',
    specs: ['32GB GDDR7', 'TRI FROZR 4 Cooling', 'DLSS 4 & Ray Tracing', '3 Yr MSI India'],
    accent: 'cyan'
  },
  {
    id: 'processors',
    tabLabel: 'Processors',
    count: 37,
    eyebrow: 'Market Flagship · Desktop Gaming Silicon',
    title: 'Intel Core i7-14700K & Ryzen AM5',
    subtitle: 'Blistering single-core esports frame pacing meets unlocked 20-core multi-threaded power for 240Hz competitive gaming, streaming, and 4K editing.',
    productId: 'intel-i7-14700k',
    image: './public/images/flagship-cpu-banner.jpg',
    fullBleed: true,
    telemetry: '20-CORE · 5.6GHz BOOST · UNLOCKED',
    specs: ['20 Cores / 28 Threads', 'Up to 5.6GHz Turbo', 'AM5 & LGA1700 In Stock', '3 Yr Official India'],
    accent: 'cyan'
  },
  {
    id: 'rams',
    tabLabel: 'RAMs',
    count: 75,
    eyebrow: 'Market Flagship · High-Clock DDR5 Memory',
    title: 'Corsair Vengeance & Kingston FURY DDR5',
    subtitle: 'Hand-sorted high-bandwidth 5600MHz DDR5 modules with onboard PMIC voltage regulation and Intel XMP 3.0 / AMD EXPO tuning for stutter-free frame times.',
    productId: 'corsair-vengeance-32gb-ddr5',
    image: './public/images/flagship-ram-banner.jpg',
    fullBleed: true,
    telemetry: '32GB DDR5 · 5600MHz · XMP 3.0',
    specs: ['32GB DDR5 5600MHz', 'On-Die ECC Stability', 'Aluminum Heatspreader', 'Lifetime Warranty'],
    accent: 'cyan'
  },
  {
    id: 'ssds',
    tabLabel: 'SSDs',
    count: 36,
    eyebrow: 'Market Flagship · PCIe Gen 4.0 NVMe',
    title: 'SanDisk Optimus GX PRO 850P NVMe',
    subtitle: 'Officially PS5-certified & PC-ready NVMe storage with an integrated CNC aluminum heatsink delivering zero-throttle 7,300 MB/s read speeds.',
    productId: 'sandisk-optimus-gx-pro',
    image: './public/images/flagship-ssd-banner.jpg',
    fullBleed: true,
    telemetry: '7300 MB/s · GEN 4.0 · HEATSINK',
    specs: ['Up to 7,300 MB/s', 'Integrated Heatsink', 'PS5 & PC Certified', '5 Yr SanDisk Warranty'],
    accent: 'cyan'
  },
  {
    id: 'monitors',
    tabLabel: 'Monitors',
    count: 56,
    eyebrow: 'Market Flagship · Esports Display Panels',
    title: 'AOC & LG UltraGear Fast IPS Esports',
    subtitle: 'Tournament-calibrated Fast IPS gaming monitors with razor-sharp 180Hz motion clarity, sub-1ms response, and zero-tear Adaptive Sync.',
    productId: 'aoc-25g42e-monitor',
    image: './public/images/flagship-monitor-banner.jpg',
    fullBleed: true,
    telemetry: '180Hz FAST IPS · 0.5ms MPRT',
    specs: ['180Hz Refresh Rate', '0.5ms MPRT Clarity', 'Borderless Fast IPS', '3 Yr Brand Warranty'],
    accent: 'coral'
  },
  {
    id: 'laptops',
    tabLabel: 'Laptops',
    count: 54,
    eyebrow: 'Market Flagship · Portable Powerhouses',
    title: '14th Gen DDR5 & RTX Gaming Laptops',
    subtitle: 'Desktop-class frame rates packed into precision anodized aluminum chassis with DDR5 5600MHz memory, NVMe Gen 4 speed, and dual-fan cooling.',
    productId: 'dell-pro-15-laptop',
    image: './public/images/flagship-laptop-banner.jpg',
    fullBleed: true,
    telemetry: '14TH GEN · DDR5 5600 · PORTABLE',
    specs: ['14th Gen Architecture', 'DDR5 5600MHz RAM', 'NVMe Gen 4 Storage', 'Onsite India Warranty'],
    accent: 'cyan'
  }
];

const params = new URLSearchParams(window.location.search);
const initialBrand = params.get('brand');
const initialCategory = params.get('category') || 'all';
const initialQuery = params.get('q') || '';
const initialSpotlight = FLAGSHIP_CATEGORY_SHOWCASE.some((c) => c.id === initialCategory)
  ? initialCategory
  : 'all';

const state = {
  category: initialCategory,
  spotlightCategory: initialSpotlight,
  brands: initialBrand ? [initialBrand] : [],
  priceRange: 'all',
  inStockOnly: false,
  searchQuery: initialQuery,
  sortBy: 'featured',
  viewMode: 'grid',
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
  } catch {}
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" fill="none">
      <rect width="240" height="160" rx="12" fill="#E8EEF5"/>
      <rect x="52" y="34" width="136" height="92" rx="10" fill="#0C111B" stroke="#00B4D8" stroke-width="2.5"/>
      <circle cx="92" cy="80" r="22" stroke="#00B4D8" stroke-width="3"/>
      <circle cx="148" cy="80" r="22" stroke="#EF233C" stroke-width="3"/>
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
                <button type="button" class="mega-link" style="width:100%; background:none; border:none;" data-pick-category="${item.category}">
                  <span>${item.label}</span>
                  <span class="mega-link-meta">
                    ${item.badge ? `<span class="mega-badge">${item.badge}</span>` : ''}
                    ${item.count !== null ? `<span class="mega-count">${item.count}</span>` : ''}
                  </span>
                </button>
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
      <a href="./bundles.html?bundle=ps5-chair" class="btn btn-primary btn-sm">Configure Bundle →</a>
    </div>
  `;

  grid.innerHTML = colsHtml + spotlightHtml;
}

// ---------- Sidebar Facets ----------
function renderSidebar() {
  document.getElementById('inStockCountSpan').textContent = PRODUCTS.filter((p) => p.inStock).length;
  document.getElementById('sidebarInStockToggle').checked = state.inStockOnly;

  // Categories
  const catOptions = [{ id: 'all', name: 'All Hardware', count: PRODUCTS.length }].concat(
    CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      count: PRODUCTS.filter((p) => p.category === c.id).length
    }))
  );

  document.getElementById('sidebarCategories').innerHTML = catOptions
    .map(
      (c) => `
      <label class="filter-option">
        <span class="filter-option-left">
          <input type="radio" name="catFilter" value="${c.id}" ${state.category === c.id ? 'checked' : ''} />
          <span>${c.name}</span>
        </span>
        <span class="filter-count">${c.count}</span>
      </label>
    `
    )
    .join('');

  // Brands (unique sorted)
  const brandCounts = new Map();
  PRODUCTS.forEach((p) => {
    brandCounts.set(p.brand, (brandCounts.get(p.brand) || 0) + 1);
  });
  const sortedBrands = Array.from(brandCounts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  document.getElementById('sidebarBrands').innerHTML = sortedBrands
    .map(
      ([brand, count]) => `
      <label class="filter-option">
        <span class="filter-option-left">
          <input type="checkbox" value="${brand}" data-brand-check ${state.brands.includes(brand) ? 'checked' : ''} />
          <span>${brand}</span>
        </span>
        <span class="filter-count">${count}</span>
      </label>
    `
    )
    .join('');

  // Price buttons active state
  document.querySelectorAll('[data-price-range]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.priceRange === state.priceRange);
  });
}

// ---------- Filter & Render Catalog ----------
function getFilteredProducts() {
  let items = [...PRODUCTS];

  if (state.inStockOnly) {
    items = items.filter((p) => p.inStock);
  }
  if (state.category !== 'all') {
    items = items.filter((p) => p.category === state.category);
  }
  if (state.brands.length > 0) {
    items = items.filter((p) => state.brands.includes(p.brand));
  }
  if (state.priceRange !== 'all') {
    const [min, max] = state.priceRange.split('-').map(Number);
    items = items.filter((p) => p.price >= min && p.price <= max);
  }
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q))
    );
  }

  items.sort((a, b) => {
    if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
    if (state.sortBy === 'price-asc') return a.price - b.price;
    if (state.sortBy === 'price-desc') return b.price - a.price;
    if (state.sortBy === 'savings') {
      return getDiscountPercent(b.price, b.mrp) - getDiscountPercent(a.price, a.mrp);
    }
    if (state.sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return items;
}

function updateDynamicHeading(count) {
  const titleEl = document.getElementById('catalogPageTitle');
  const crumbEl = document.getElementById('breadcrumbCurrent');
  document.getElementById('showingCountStat').textContent = count;

  const activeCat = CATEGORIES.find((c) => c.id === state.category);
  if (activeCat && state.brands.length === 1) {
    titleEl.textContent = `${state.brands[0]} ${activeCat.name}`;
    crumbEl.textContent = `${state.brands[0]} · ${activeCat.shortName}`;
  } else if (activeCat) {
    titleEl.textContent = activeCat.name;
    crumbEl.textContent = activeCat.name;
  } else if (state.brands.length === 1) {
    titleEl.textContent = `${state.brands[0]} Hardware`;
    crumbEl.textContent = state.brands[0];
  } else {
    titleEl.textContent = 'Full Hardware Catalog';
    crumbEl.textContent = 'Hardware Catalog';
  }
}

function renderActiveChips() {
  const container = document.getElementById('activeFilterChips');
  const chips = [];

  if (state.category !== 'all') {
    const cat = CATEGORIES.find((c) => c.id === state.category);
    chips.push({ label: `Category: ${cat ? cat.name : state.category}`, type: 'category' });
  }
  state.brands.forEach((b) => {
    chips.push({ label: `Brand: ${b}`, type: 'brand', value: b });
  });
  if (state.priceRange !== 'all') {
    const map = {
      '0-15000': 'Under ₹15k',
      '15000-50000': '₹15k – ₹50k',
      '50000-100000': '₹50k – ₹1L',
      '100000-9999999': '₹1,00,000+'
    };
    chips.push({ label: `Price: ${map[state.priceRange] || state.priceRange}`, type: 'price' });
  }
  if (state.inStockOnly) {
    chips.push({ label: 'In Stock Only', type: 'stock' });
  }
  if (state.searchQuery.trim()) {
    chips.push({ label: `Search: "${state.searchQuery.trim()}"`, type: 'search' });
  }

  if (chips.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = chips
    .map(
      (c) => `
      <span class="active-chip">
        <span>${c.label}</span>
        <button type="button" data-remove-chip="${c.type}" data-chip-val="${c.value || ''}" aria-label="Remove ${c.label}">✕</button>
      </span>
    `
    )
    .join('');
}

function renderCatalogGrid() {
  const items = getFilteredProducts();
  updateDynamicHeading(items.length);
  renderActiveChips();

  const grid = document.getElementById('catalogProductGrid');
  grid.classList.toggle('list-view', state.viewMode === 'list');

  if (items.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:56px 24px; border-radius:var(--radius-lg); background:var(--bg-surface); border:1px solid var(--border-subtle);">
        <h3 style="font-family:var(--font-display); font-size:1.5rem; margin-bottom:8px;">No Matching Hardware Found</h3>
        <p style="color:var(--ink-secondary); font-size:0.9rem; margin-bottom:18px;">Try clearing one or more active filters to view available LetsGameNow inventory.</p>
        <button type="button" class="btn btn-primary btn-sm" id="emptyResetBtn">Reset All Filters</button>
      </div>
    `;
    document.getElementById('emptyResetBtn')?.addEventListener('click', resetFilters);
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
                ${p.rating.toFixed(1)} (${p.reviews})
              </span>
            </div>

            <h3 class="product-title" data-quickview="${p.id}">${p.name}</h3>

            ${state.viewMode === 'list' ? `<p style="font-size:0.84rem; color:var(--ink-secondary);">${p.summary}</p>` : ''}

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

              <button type="button" class="add-cart-btn" data-add-cart="${p.id}" ${!p.inStock ? 'disabled' : ''}>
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

function resetFilters() {
  state.category = 'all';
  state.brands = [];
  state.priceRange = 'all';
  state.inStockOnly = false;
  state.searchQuery = '';
  document.getElementById('catalogSearchInput').value = '';
  history.replaceState(null, '', './catalog.html');
  renderSidebar();
  renderFlagshipShowcase();
  renderCatalogGrid();
}

// ---------- Cart & Overlays ----------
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

function addToCart(productId, notify = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !product.inStock) return;
  const existing = state.cart.find((i) => i.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: productId, qty: 1 });
  saveCart();
  renderCart();
  if (notify) showToast(`Added ${product.brand} ${product.categoryLabel} to cart`);
}

function updateCartQty(productId, delta) {
  const idx = state.cart.findIndex((i) => i.id === productId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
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
    itemsEl.innerHTML = `<div class="cart-empty"><p style="font-size:1rem; font-weight:600; color:var(--ink-primary); margin-bottom:8px;">Your loadout cart is empty</p><p style="font-size:0.86rem;">Add any hardware from the catalog to unlock auto tier discounts.</p></div>`;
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
      <div class="qv-stage"><img src="${p.image}" alt="${p.name}" onerror="window.__lgnFallback(this)" /></div>
      <div class="qv-details">
        <button type="button" class="modal-close" id="closeQvBtn" aria-label="Close quick view">✕</button>
        <div class="product-brand">${p.brand} · ${p.categoryLabel}</div>
        <h3 style="font-family:var(--font-display); font-size:1.6rem; line-height:1.12; padding-right:34px;">${p.name}</h3>
        <p style="font-size:0.88rem; color:var(--ink-secondary);">${p.summary}</p>
        <div class="spec-row">${p.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}</div>
        <div style="padding:12px; border-radius:var(--radius-sm); background:rgba(0,180,216,0.08); border:1px solid rgba(0,180,216,0.22); font-size:0.8rem;">
          ✓ ${p.warranty} · GST Invoice Included
        </div>
        <div class="price-row" style="margin-top:4px;">
          <span class="price-main" style="font-size:1.45rem;">${formatINR(p.price)}</span>
          ${savePct > 0 ? `<div class="price-compare"><span class="price-mrp">${formatINR(p.mrp)}</span><span class="price-save">Save ${savePct}%</span></div>` : ''}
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
        .join('')
    : `<div style="padding:24px; text-align:center; color:var(--ink-secondary);">No hardware found matching "${query}".</div>`;
}

function openCart() {
  closeAllOverlays();
  backdrop.classList.add('open');
  cartDrawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeNavDropdowns() {
  document.querySelectorAll('.nav-item.open').forEach((el) => {
    el.classList.remove('open');
    el.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
  });
}

// ---------- Segregated Category Tabs + Hovering Flagship Showcase ----------
function renderFlagshipShowcase() {
  const tabsEl = document.getElementById('catalogCategoryTabs');
  const stageEl = document.getElementById('catalogFlagshipStage');
  if (!tabsEl || !stageEl) return;

  if (FLAGSHIP_CATEGORY_SHOWCASE.some((c) => c.id === state.category)) {
    state.spotlightCategory = state.category;
  }

  const activeItem =
    FLAGSHIP_CATEGORY_SHOWCASE.find((c) => c.id === state.spotlightCategory) ||
    FLAGSHIP_CATEGORY_SHOWCASE[0];
  const product = PRODUCTS.find((p) => p.id === activeItem.productId);
  const isFilteredToThis = state.category === activeItem.id;

  tabsEl.innerHTML = FLAGSHIP_CATEGORY_SHOWCASE.map((cat) => {
    const isSelected = cat.id === activeItem.id;
    const isFiltered = state.category === cat.id;
    return `
      <button
        type="button"
        class="cat-flagship-tab ${isSelected ? 'active' : ''}"
        role="tab"
        aria-selected="${isSelected ? 'true' : 'false'}"
        data-flagship-cat="${cat.id}"
      >
        <span class="cat-tab-name">${cat.tabLabel}</span>
        <span class="cat-tab-meta">
          <span class="cat-tab-count">${cat.count}</span>
          ${isFiltered ? '<span class="cat-tab-live-dot" title="Active view"></span>' : ''}
        </span>
      </button>
    `;
  }).join('');

  stageEl.dataset.accent = activeItem.accent;
  stageEl.classList.toggle('is-fullbleed', Boolean(activeItem.fullBleed));
  stageEl.innerHTML = `
    ${
      activeItem.fullBleed
        ? `<div class="cat-stage-fullbleed-media" aria-hidden="true">
            <img src="${activeItem.image}" alt="" class="cat-stage-fullbleed-img" onerror="window.__lgnFallback(this)" />
            <div class="cat-stage-fullbleed-scrim"></div>
          </div>`
        : `<div class="cat-stage-ambient" aria-hidden="true"></div>
          <div class="cat-stage-grid-bg" aria-hidden="true"></div>`
    }

    <div class="cat-stage-copy">
      <div class="cat-stage-eyebrow">
        <span class="cat-stage-beacon"></span>
        <span>${activeItem.eyebrow}</span>
      </div>
      <h2 class="cat-stage-title">${activeItem.title}</h2>
      <p class="cat-stage-sub">${activeItem.subtitle}</p>

      <div class="cat-stage-specs">
        ${activeItem.specs.map((s) => `<span class="cat-stage-spec-pill">${s}</span>`).join('')}
      </div>

      <div class="cat-stage-footer">
        ${
          product
            ? `<div class="cat-stage-price-block">
                <span class="cat-stage-price-lbl">Flagship In Stock</span>
                <div class="cat-stage-price-row">
                  <strong>${formatINR(product.price)}</strong>
                  ${product.mrp && product.mrp > product.price ? `<span class="cat-stage-mrp">${formatINR(product.mrp)}</span>` : ''}
                </div>
              </div>`
            : ''
        }
        <div class="cat-stage-actions">
          ${
            product
              ? `<button type="button" class="btn btn-primary btn-sm btn-shimmer" data-quickview="${product.id}">
                  Inspect Flagship →
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-add-cart="${product.id}">
                  + Add to Cart
                </button>`
              : ''
          }
          ${
            !isFilteredToThis
              ? `<button type="button" class="cat-filter-only-link" data-flagship-cat="${activeItem.id}">
                  Filter ${activeItem.tabLabel} ↓
                </button>`
              : `<span class="cat-filtered-tag">✓ Showing ${activeItem.id === 'all' ? 'All Hardware' : activeItem.tabLabel} Below</span>`
          }
        </div>
      </div>
    </div>

    ${
      activeItem.fullBleed
        ? `<div class="cat-stage-visual cat-stage-visual-bleed" id="catStageVisual" data-quickview="${activeItem.productId}">
            <div class="cat-stage-telemetry-chip">
              <span class="stage-beacon"></span>
              <span>${activeItem.telemetry}</span>
            </div>
          </div>`
        : `<div class="cat-stage-visual" id="catStageVisual" data-quickview="${activeItem.productId}">
            <div class="cat-stage-telemetry-chip">
              <span class="stage-beacon"></span>
              <span>${activeItem.telemetry}</span>
            </div>
            <div class="cat-stage-halo" aria-hidden="true"></div>
            <div class="cat-flagship-float-wrap" id="catFlagshipFloatWrap">
              <img
                src="${activeItem.image}"
                alt="${activeItem.title}"
                class="cat-flagship-img"
                onerror="window.__lgnFallback(this)"
              />
            </div>
            <div class="cat-flagship-pedestal-shadow" aria-hidden="true"></div>
          </div>`
    }
  `;
}

// ---------- Events ----------
function bindEvents() {
  window.addEventListener('scroll', () => {
    document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 18);
  });

  // 3D interactive tilt & parallax on hovering flagship product stage
  const flagshipStage = document.getElementById('catalogFlagshipStage');
  if (flagshipStage) {
    flagshipStage.addEventListener('mousemove', (e) => {
      const bleedImg = flagshipStage.querySelector('.cat-stage-fullbleed-img');
      if (bleedImg) {
        const rect = flagshipStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        bleedImg.style.animation = 'none';
        bleedImg.style.transform = `scale(1.06) translate3d(${(-nx * 16).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
        return;
      }
      const floatImg = flagshipStage.querySelector('.cat-flagship-img');
      const visual = flagshipStage.querySelector('.cat-stage-visual');
      if (!floatImg || !visual) return;
      const rect = visual.getBoundingClientRect();
      const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      floatImg.style.transform = `perspective(900px) rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg) scale(1.06)`;
    });
    flagshipStage.addEventListener('mouseleave', () => {
      const bleedImg = flagshipStage.querySelector('.cat-stage-fullbleed-img');
      if (bleedImg) {
        bleedImg.style.transform = '';
        bleedImg.style.animation = '';
      }
      const floatImg = flagshipStage.querySelector('.cat-flagship-img');
      if (floatImg) floatImg.style.transform = '';
    });
  }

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

  // Sidebar changes
  document.getElementById('sidebarInStockToggle').addEventListener('change', (e) => {
    state.inStockOnly = e.target.checked;
    renderCatalogGrid();
  });

  document.getElementById('sidebarCategories').addEventListener('change', (e) => {
    if (e.target.name === 'catFilter') {
      state.category = e.target.value;
      renderFlagshipShowcase();
      renderCatalogGrid();
    }
  });

  document.getElementById('sidebarBrands').addEventListener('change', (e) => {
    if (e.target.matches('[data-brand-check]')) {
      const val = e.target.value;
      if (e.target.checked) {
        if (!state.brands.includes(val)) state.brands.push(val);
      } else {
        state.brands = state.brands.filter((b) => b !== val);
      }
      renderCatalogGrid();
    }
  });

  document.getElementById('pricePresets').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-price-range]');
    if (!btn) return;
    state.priceRange = btn.dataset.priceRange;
    renderSidebar();
    renderCatalogGrid();
  });

  document.getElementById('clearAllFiltersBtn').addEventListener('click', resetFilters);

  const inlineSearch = document.getElementById('catalogSearchInput');
  inlineSearch.value = state.searchQuery;
  inlineSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById('catalogSortSelect').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById('gridViewBtn').addEventListener('click', () => {
    state.viewMode = 'grid';
    document.getElementById('gridViewBtn').classList.add('active');
    document.getElementById('listViewBtn').classList.remove('active');
    renderCatalogGrid();
  });

  document.getElementById('listViewBtn').addEventListener('click', () => {
    state.viewMode = 'list';
    document.getElementById('listViewBtn').classList.add('active');
    document.getElementById('gridViewBtn').classList.remove('active');
    renderCatalogGrid();
  });

  document.getElementById('toggleMobileFilters').addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.toggle('mobile-open');
  });

  document.getElementById('closeMobileFiltersBtn')?.addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.remove('mobile-open');
  });

  // Global delegated clicks
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) closeNavDropdowns();

    const flagshipCat = e.target.closest('[data-flagship-cat]');
    if (flagshipCat) {
      const catId = flagshipCat.dataset.flagshipCat;
      state.category = catId;
      state.spotlightCategory = catId;
      renderSidebar();
      renderFlagshipShowcase();
      renderCatalogGrid();
      return;
    }

    const flagshipAll = e.target.closest('[data-flagship-all]');
    if (flagshipAll) {
      state.category = 'all';
      renderSidebar();
      renderFlagshipShowcase();
      renderCatalogGrid();
      return;
    }

    const pickCat = e.target.closest('[data-pick-category]');
    if (pickCat) {
      closeNavDropdowns();
      state.category = pickCat.dataset.pickCategory;
      renderSidebar();
      renderFlagshipShowcase();
      renderCatalogGrid();
      return;
    }

    const chipBtn = e.target.closest('[data-remove-chip]');
    if (chipBtn) {
      const type = chipBtn.dataset.removeChip;
      if (type === 'category') state.category = 'all';
      if (type === 'brand') state.brands = state.brands.filter((b) => b !== chipBtn.dataset.chipVal);
      if (type === 'price') state.priceRange = 'all';
      if (type === 'stock') state.inStockOnly = false;
      if (type === 'search') {
        state.searchQuery = '';
        inlineSearch.value = '';
      }
      renderSidebar();
      renderFlagshipShowcase();
      renderCatalogGrid();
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

    const minusBtn = e.target.closest('[data-qty-minus]');
    if (minusBtn) return updateCartQty(minusBtn.dataset.qtyMinus, -1);

    const plusBtn = e.target.closest('[data-qty-plus]');
    if (plusBtn) return updateCartQty(plusBtn.dataset.qtyPlus, 1);

    const removeBtn = e.target.closest('[data-remove-item]');
    if (removeBtn) return removeFromCart(removeBtn.dataset.removeItem);
  });

  // Pointer spotlight
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });

  // Overlays & keyboard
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

// ---------- Init ----------
renderMegaMenu();
renderSidebar();
renderFlagshipShowcase();
renderCatalogGrid();
renderCart();
bindEvents();

// Sync cart when updated by Gear Advisor chatbot
window.addEventListener('lgn:cart-updated', () => {
  state.cart = loadCart();
  renderCart();
});
