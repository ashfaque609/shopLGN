/* ==========================================================================
   SHOP. LETS GAME NOW — Personal Human Rig Builder Chat ("Arjun · LGN")
   Warm, page-aware gamer-to-gamer conversations with live product/bundle
   recommendations, animated inviting placeholders, and 1-click Add to Cart.
   ========================================================================== */

import { BUNDLES, PRODUCTS, RIG_TIERS } from './data.js?v=3';

const AVATAR_SRC = './public/images/arjun-avatar.jpg';

const PLACEHOLDER_CYCLE = [
  "Tell me what games you play or your budget...",
  "e.g. I have ₹65k for a GPU upgrade...",
  "e.g. Should I pick PS5 Digital or Disc?",
  "e.g. Help me build a 1080p Valorant setup..."
];

function getPageContext() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('bundles')) {
    return {
      heading: 'Eyeing a bundle deal?',
      note: "I'm Arjun — I help gamers pick the right edition so you don't overpay. Ask me Digital vs Disc, EMI, or which combo fits your desk.",
      starters: [
        'Should I pick PS5 Digital or Disc with the free chair?',
        'Best monitor + keyboard desk combo under ₹20k?',
        'Compare your DDR5 RAM + SSD speed packs'
      ]
    };
  }
  if (path.includes('rig-finder')) {
    return {
      heading: 'Dialing in your next rig?',
      note: "I'm Arjun from the LGN build desk. Tell me what resolution & games you care about — I'll point out the exact parts worth buying.",
      starters: [
        'I play Valorant & CS2 — best 1080p setup?',
        'What is the best GPU under ₹70k right now?',
        'Is Ryzen 5 7600X + RTX 5060 good for 1440p?'
      ]
    };
  }
  if (path.includes('catalog')) {
    return {
      heading: 'Need a hand picking parts?',
      note: "Lots of hardware here! Tell me what you're upgrading and your rough budget in ₹ — I'll narrow it down to the top 2–3 in-stock picks.",
      starters: [
        'Best GPU under ₹70k right now?',
        'Need a thocky wireless keyboard under ₹10k',
        'Fastest NVMe SSD for PC or PS5?'
      ]
    };
  }
  return {
    heading: 'Hey! What are we upgrading today?',
    note: "I'm Arjun — I build rigs at LetsGameNow. Tell me what games you play or your rough budget, and I'll pick the exact in-stock gear I'd buy myself.",
    starters: [
      'I play Valorant & GTA — best GPU under ₹70k?',
      'Should I get PS5 Digital or Disc with the free chair?',
      'Suggest a wireless mechanical keyboard under ₹10k'
    ]
  };
}

const chatState = {
  open: false,
  lastCategory: null,
  lastMaxBudget: null
};

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function parseBudgetINR(text) {
  const lower = text.toLowerCase().replace(/,/g, '');
  const lakhMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lac|l)\b/);
  if (lakhMatch) return Math.round(parseFloat(lakhMatch[1]) * 100000);
  const kMatch = lower.match(/(\d+(?:\.\d+)?)\s*k\b/);
  if (kMatch) return Math.round(parseFloat(kMatch[1]) * 1000);
  const numMatch = lower.match(/(?:under|below|around|budget|max|upto|up to|₹|rs\.?)\s*(\d{4,7})/);
  if (numMatch) return parseInt(numMatch[1], 10);
  return null;
}

function detectCategory(text) {
  const t = text.toLowerCase();
  if (/\b(gpu|gpus|graphics|rtx|nvidia|5090|5060|3060|3050|video card)\b/.test(t)) return 'gpus';
  if (/\b(cpu|cpus|processor|processors|intel|amd|ryzen|i5|i7)\b/.test(t)) return 'processors';
  if (/\b(motherboard|motherboards|mobo|b550|b650)\b/.test(t)) return 'motherboards';
  if (/\b(ram|rams|ddr4|ddr5|memory|corsair|kingston)\b/.test(t)) return 'rams';
  if (/\b(ssd|ssds|nvme|storage|sandisk|wd|western digital)\b/.test(t)) return 'ssds';
  if (/\b(monitor|monitors|display|screen|180hz|144hz|ips|ultragear|aoc)\b/.test(t)) return 'monitors';
  if (/\b(laptop|laptops|notebook|dell)\b/.test(t)) return 'laptops';
  if (/\b(keyboard|keyboards|mechanical|tkl|aula|logitech|g515|f75|thocky)\b/.test(t)) return 'keyboards';
  if (/\b(psu|smps|power supply|650w|cooler master)\b/.test(t)) return 'smps';
  if (/\b(ps5|playstation|console|gta|gta 6|gta vi)\b/.test(t)) return 'consoles';
  if (/\b(chair|chairs|cellbell|seating)\b/.test(t)) return 'gaming-chairs';
  return null;
}

function detectBrand(text) {
  const t = text.toLowerCase();
  const known = ['MSI', 'ZOTAC', 'Sony', 'Intel', 'AMD', 'Corsair', 'Kingston', 'LG', 'AOC', 'SanDisk', 'Western Digital', 'Logitech', 'AULA', 'Dell', 'Cooler Master', 'CellBell', 'Colorful', 'INNO3D'];
  return known.find((b) => t.includes(b.toLowerCase())) || null;
}

function buildRecommendation(rawInput) {
  const text = rawInput.trim();
  const lower = text.toLowerCase();
  const budget = parseBudgetINR(text);
  const category = detectCategory(text);
  const brand = detectBrand(text);

  if (budget) chatState.lastMaxBudget = budget;
  if (category) chatState.lastCategory = category;

  // 1. Store policy / trust questions
  if (/\b(warranty|genuine|gst|invoice)\b/.test(lower)) {
    return {
      reply: '100% genuine and factory-sealed — we only source from authorized Indian distributors. You get an official GST tax invoice emailed right away, so you can register directly with Sony, MSI, ZOTAC, Intel, AMD, or LG India.',
      followups: ['How does shipping work?', 'Best GPU under ₹70k?']
    };
  }
  if (/\b(discount|offer|coupon|promo|save|emi|upi|shipping|delivery)\b/.test(lower) && !category && !/\b(bundle|chair|ps5)\b/.test(lower)) {
    return {
      reply: 'Good news — you don’t need to hunt for coupon codes. Spend **₹30,000+** and **₹500 comes off automatically**, or **₹60,000+** for **₹1,000 off**, plus **free insured delivery** and EasyEMI. Here are the sharpest deals in stock right now:',
      cards: PRODUCTS.filter((p) => p.inStock && p.tags.includes('best-offer')).slice(0, 3).map(toProductCard),
      followups: ['Show me the PS5 + Chair bundle', 'What about warranty?']
    };
  }
  if (/\b(support|phone|call|whatsapp|track|shipment|contact|human|person)\b/.test(lower)) {
    return {
      reply: 'Want to talk directly to our build desk? Call or WhatsApp us at **+91-9123754208** (Mon–Sat, 10 AM – 7 PM IST). We’re always happy to double-check case clearance or power requirements before you order.',
      followups: ['Best GPU under ₹70k?', 'PS5 Digital vs Disc?']
    };
  }

  // 2. PS5 Digital vs Disc / Free Chair bundle (only when NOT explicitly asking for PC GPU/CPU!)
  const wantsPcPart = category && category !== 'consoles' && category !== 'gaming-chairs';
  if (!wantsPcPart && /\b(ps5|playstation|console)\b/.test(lower) && /\b(bundle|deal|free|combo|chair|gta|digital|disc)\b/.test(lower)) {
    const ps5Bundle = BUNDLES[0];
    return {
      reply: 'Honestly, if you buy most games from the PlayStation Store, go with the **1TB Digital Edition** — you save ₹5,000 and **still get the ₹11,999 CellBell Gaming Chair FREE** (plus ₹1,000 auto-off in cart). Grab Disc only if you trade physical discs:',
      cards: [
        toBundleCard(ps5Bundle, ps5Bundle.variants[0]),
        toBundleCard(ps5Bundle, ps5Bundle.variants[1])
      ],
      followups: ['Fastest SSD for PS5?', 'How does warranty work?']
    };
  }

  // 3. Valorant / CS2 / 1080p Rig
  if (/\b(valorant|cs2|csgo|esports|1080p|competitive)\b/.test(lower) && /\b(rig|build|pc|setup)\b/.test(lower)) {
    const tier = RIG_TIERS[0];
    const items = tier.productIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    return {
      reply: 'For **240+ FPS in Valorant & CS2**, you want snappy single-core CPU frames and a fast IPS screen without overspending. Here’s the exact core I recommend from our stock:',
      cards: items.slice(0, 3).map(toProductCard),
      actionLink: { label: 'Open full 1080p loadout in Rig Finder →', href: './rig-finder.html' },
      followups: ['Add a fast monitor too', 'What if I want 1440p?']
    };
  }

  // 4. 1440p / AM5 / Ryzen + RTX 5060
  if (/\b(1440p|ray tracing|white build|aaa|am5)\b/.test(lower) && (/\b(rig|build|pc|setup|bundle|combo|good|worth)\b/.test(lower) || !category)) {
    const am5Bundle = BUNDLES[1];
    return {
      reply: 'Yes — **Ryzen 5 7600X + ZOTAC RTX 5060 White OC** on AM5 DDR5 is our sweet spot for **1440p Ultra + DLSS 4**. Everything here is pre-matched so you won’t hit socket or BIOS headaches:',
      cards: [
        toBundleCard(am5Bundle, am5Bundle.variants[0]),
        toProductCard(PRODUCTS.find((p) => p.id === 'corsair-vengeance-32gb-ddr5'))
      ],
      actionLink: { label: 'Customize this tier in Rig Finder →', href: './rig-finder.html' },
      followups: ['Show me a cheaper GPU', 'Best NVMe SSD to pair?']
    };
  }

  // 5. 4K / Flagship / AI / 5090
  if (/\b(4k|flagship|best pc|no budget|ai|blender|3d|5090)\b/.test(lower)) {
    return {
      reply: 'If you want zero compromises for **4K Path Tracing or local AI / 3D**, the **MSI RTX 5090 32GB GDDR7** is sitting in stock right now. If you want strong 12GB VRAM on a budget, the **RTX 3060 12GB** punches way above its price:',
      cards: [
        toProductCard(PRODUCTS.find((p) => p.id === 'msi-rtx-5090')),
        toProductCard(PRODUCTS.find((p) => p.id === 'colorful-rtx-3060-12gb'))
      ],
      followups: ['Pair with an AM5 CPU', 'How does warranty work?']
    };
  }

  // 6. Combos
  if (/\b(ddr5|ram)\b/.test(lower) && /\b(ssd|nvme|storage)\b/.test(lower)) {
    const speedPack = BUNDLES[3];
    return {
      reply: 'Smart upgrade — jumping to **32GB DDR5 + 7,250 MB/s Gen 4 NVMe** makes Windows and open-world games feel instant. Here are our two ready-matched speed packs:',
      cards: speedPack.variants.map((v) => toBundleCard(speedPack, v)),
      followups: ['Which motherboard fits DDR5?', 'Show me cheaper options']
    };
  }

  if (/\b(monitor)\b/.test(lower) && /\b(keyboard)\b/.test(lower)) {
    const deskPack = BUNDLES[2];
    return {
      reply: 'Both of these desk combos save you up to **29%** compared to buying separately — the **AOC 180Hz + Logitech G515** is my pick for fast FPS, while **LG 24" + AULA F75** is unbeatable value:',
      cards: deskPack.variants.map((v) => toBundleCard(deskPack, v)),
      followups: ['Tell me about the AULA F75', 'Any GPU deals under ₹70k?']
    };
  }

  // 7. Follow-up "cheaper"
  if (/\b(cheaper|budget|lower|affordable|less)\b/.test(lower) && !category && chatState.lastCategory) {
    const matches = PRODUCTS.filter((p) => p.inStock && p.category === chatState.lastCategory)
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);
    if (matches.length) {
      return {
        reply: `Totally fair — here are the best-value **${matches[0].categoryLabel}** we have in stock without cutting corners on warranty:`,
        cards: matches.map(toProductCard),
        followups: ['Any automatic discounts?', 'Browse full catalog']
      };
    }
  }

  // 8. Category / Brand / Budget Match
  let pool = PRODUCTS.filter((p) => p.inStock);
  if (category) pool = pool.filter((p) => p.category === category);
  if (brand) pool = pool.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
  if (budget) pool = pool.filter((p) => p.price <= budget);
  if (/\b(white)\b/.test(lower)) {
    const whitePool = pool.filter((p) => p.name.toLowerCase().includes('white'));
    if (whitePool.length) pool = whitePool;
  }

  if (category || brand || budget) {
    if (pool.length > 0) {
      pool.sort((a, b) => (budget ? b.price - a.price : b.rating - a.rating));
      const top = pool.slice(0, 3);
      const vibe =
        category === 'keyboards'
          ? 'If you love a deep thocky sound out of the box, the **AULA F75** is a community favorite — or go **Logitech G515** for ultra-slim 1ms wireless:'
          : category === 'gpus'
          ? `Good budget — here are the strongest in-stock **${brand ? brand + ' ' : ''}GPUs**${budget ? ` under ${formatINR(budget)}` : ''} I’d actually recommend right now:`
          : `Here’s what I’d pick for you${budget ? ` under ${formatINR(budget)}` : ''} (all sealed with official India warranty):`;

      return {
        reply: vibe,
        cards: top.map(toProductCard),
        actionLink: category
          ? { label: `See all ${top[0].categoryLabel} in Catalog →`, href: `./catalog.html?category=${category}` }
          : { label: 'Open Full Catalog →', href: './catalog.html' },
        followups: ['Show cheaper options', 'How do auto discounts work?']
      };
    }

    let fallback = PRODUCTS.filter((p) => p.inStock);
    if (category) fallback = fallback.filter((p) => p.category === category);
    fallback.sort((a, b) => a.price - b.price);
    const closest = fallback.slice(0, 2);
    return {
      reply: `Nothing strictly under **${formatINR(budget || 0)}** in stock right now, so here are the closest solid options without compromising reliability:`,
      cards: closest.map(toProductCard),
      followups: ['Show me bundles instead', 'Talk to support']
    };
  }

  // 9. Friendly open conversation fallback
  return {
    reply: 'Love it — tell me roughly how much you want to spend (like **₹15k**, **₹65k**, or **₹1L**) or which games you play most, and I’ll narrow it right down. In the meantime, these 3 are flying off our shelves this week:',
    cards: [
      toProductCard(PRODUCTS.find((p) => p.id === 'zotac-rtx-5060-white')),
      toBundleCard(BUNDLES[0], BUNDLES[0].variants[0]),
      toProductCard(PRODUCTS.find((p) => p.id === 'aula-f75-keyboard'))
    ],
    followups: ['Best GPU under ₹70k?', 'PS5 Digital vs Disc?']
  };
}

function toProductCard(p) {
  return {
    type: 'product',
    id: p.id,
    title: p.name,
    meta: `${p.brand} · ${p.specs.slice(0, 2).join(' · ')}`,
    price: p.price,
    image: p.image,
    href: `./catalog.html?category=${p.category}`
  };
}

function toBundleCard(bundle, variant) {
  return {
    type: 'bundle',
    bundleId: bundle.id,
    variantId: variant.id,
    title: `${bundle.title} (${variant.label})`,
    meta: `${bundle.badge} · ${variant.status}`,
    price: variant.price,
    image: variant.included[0]?.image || bundle.heroImage,
    href: `./bundles.html?bundle=${bundle.id}`
  };
}

// ---------- Shared Cart Sync ----------
function addCardToSharedCart(cardData) {
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('lgn_cart_v1') || '[]');
  } catch {
    cart = [];
  }

  if (cardData.type === 'bundle') {
    const customId = `bundle-${cardData.bundleId}-${cardData.variantId}`;
    const existing = cart.find((i) => i.id === customId);
    if (existing) existing.qty += 1;
    else {
      cart.push({
        id: customId,
        qty: 1,
        customItem: {
          name: cardData.title,
          price: cardData.price,
          image: cardData.image
        }
      });
    }
  } else {
    const existing = cart.find((i) => i.id === cardData.id);
    if (existing) existing.qty += 1;
    else cart.push({ id: cardData.id, qty: 1 });
  }

  try {
    localStorage.setItem('lgn_cart_v1', JSON.stringify(cart));
  } catch {}

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('cartCountBadge');
  if (badge) badge.textContent = totalQty;

  window.dispatchEvent(new CustomEvent('lgn:cart-updated'));

  const toast = document.getElementById('toast');
  if (toast) {
    toast.innerHTML = `<span style="color:var(--lgn-cyan-bright)">●</span> Added Arjun's pick to your cart!`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  }
}

function formatInlineBold(str) {
  return str.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

// ---------- Mount Personal Chat UI ----------
function mountChatbot() {
  if (document.getElementById('lgnChatFab')) return;

  const ctx = getPageContext();

  const fab = document.createElement('button');
  fab.id = 'lgnChatFab';
  fab.className = 'chat-fab';
  fab.type = 'button';
  fab.setAttribute('aria-label', 'Chat with Arjun, LGN Rig Specialist');
  fab.innerHTML = `
    <span class="chat-fab-avatar-wrap">
      <img src="${AVATAR_SRC}" alt="Arjun" />
      <span class="chat-online-dot"></span>
    </span>
    <span class="chat-fab-text">
      <strong>Ask Arjun</strong>
      <span>Rig &amp; Deal Help</span>
    </span>
  `;

  const panel = document.createElement('section');
  panel.id = 'lgnChatPanel';
  panel.className = 'chat-panel';
  panel.setAttribute('aria-label', 'Chat with Arjun, LGN Rig Builder');
  panel.innerHTML = `
    <div class="chat-panel-header">
      <div class="chat-bot-identity">
        <div class="chat-header-avatar">
          <img src="${AVATAR_SRC}" alt="Arjun" />
          <span class="chat-online-dot"></span>
        </div>
        <div>
          <div class="chat-bot-name">Arjun · LGN Rig Builder</div>
          <div class="chat-bot-status"><span class="live-green"></span> Active now · Replies instantly</div>
        </div>
      </div>
      <div class="chat-header-btns">
        <button type="button" class="chat-icon-btn" id="chatResetBtn" title="Start fresh" aria-label="Start fresh">↺</button>
        <button type="button" class="chat-icon-btn" id="chatCloseBtn" title="Close chat" aria-label="Close chat">✕</button>
      </div>
    </div>

    <div class="chat-messages" id="chatMessages"></div>

    <div class="chat-composer-wrap">
      <form class="chat-composer" id="chatComposer">
        <input type="text" id="chatInput" placeholder="${PLACEHOLDER_CYCLE[0]}" autocomplete="off" />
        <button type="submit" class="chat-send-btn" aria-label="Send message">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
        </button>
      </form>
      <div class="chat-human-footer">
        <span>Real team on call Mon–Sat 10–7</span>
        <a href="tel:+919123754208">+91-9123754208</a>
      </div>
    </div>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const messagesEl = document.getElementById('chatMessages');
  const inputEl = document.getElementById('chatInput');
  const cardRegistry = new Map();
  let cardSeq = 0;

  // Gently cycle inviting placeholder prompts when input is empty
  let phIdx = 0;
  setInterval(() => {
    if (!chatState.open || document.activeElement === inputEl || inputEl.value) return;
    phIdx = (phIdx + 1) % PLACEHOLDER_CYCLE.length;
    inputEl.setAttribute('placeholder', PLACEHOLDER_CYCLE[phIdx]);
  }, 3600);

  function scrollBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function renderWelcomeHero() {
    messagesEl.innerHTML = `
      <div class="chat-welcome-hero">
        <div class="chat-welcome-top">
          <img src="${AVATAR_SRC}" alt="Arjun — LGN Rig Builder" />
          <div>
            <div class="chat-welcome-heading">${ctx.heading}</div>
            <div class="chat-welcome-role">Arjun · Custom PC &amp; Console Specialist</div>
          </div>
        </div>
        <p class="chat-welcome-note">${ctx.note}</p>
        <div class="chat-starter-stack">
          ${ctx.starters
            .map(
              (s) => `
              <button type="button" class="chat-starter-card" data-prompt="${s}">
                <span>“${s}”</span>
                <span class="starter-arrow">↗</span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function appendUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.innerHTML = `<div class="chat-bubble"></div>`;
    div.querySelector('.chat-bubble').textContent = text;
    messagesEl.appendChild(div);
    scrollBottom();
  }

  function appendBotMessage({ reply, cards = [], actionLink = null, followups = [] }) {
    const wrap = document.createElement('div');
    wrap.className = 'chat-msg bot';

    let cardsHtml = '';
    if (cards.length > 0) {
      cardsHtml = `<div class="chat-rec-list">${cards
        .map((c) => {
          const key = `rec_${++cardSeq}`;
          cardRegistry.set(key, c);
          return `
            <div class="chat-rec-card">
              <div class="chat-rec-img">
                <img src="${c.image}" alt="${c.title}" onerror="window.__lgnFallback && window.__lgnFallback(this)" />
              </div>
              <div class="chat-rec-body">
                <div class="chat-rec-title">${c.title}</div>
                <div class="chat-rec-meta">${c.meta}</div>
                <div class="chat-rec-actions">
                  <span class="chat-rec-price">${formatINR(c.price)}</span>
                  <div class="chat-rec-btns">
                    <button type="button" class="chat-mini-btn" data-chat-add="${key}">+ Cart</button>
                    <a href="${c.href}" class="chat-mini-btn ghost">View</a>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join('')}</div>`;
    }

    const linkHtml = actionLink
      ? `<div style="padding-left:36px;"><a href="${actionLink.href}" style="font-size:0.78rem; font-weight:600; color:var(--lgn-cyan-bright);">${actionLink.label}</a></div>`
      : '';

    const followHtml = followups.length
      ? `<div class="chat-followups">${followups
          .map((f) => `<button type="button" class="chat-followup-pill" data-prompt="${f}">${f}</button>`)
          .join('')}</div>`
      : '';

    wrap.innerHTML = `
      <div class="chat-bot-row">
        <img src="${AVATAR_SRC}" alt="Arjun" class="chat-msg-avatar" />
        <div class="chat-bubble">${formatInlineBold(reply)}</div>
      </div>
      <div class="chat-msg-time">Arjun · Just now</div>
      ${cardsHtml}
      ${linkHtml}
      ${followHtml}
    `;
    messagesEl.appendChild(wrap);
    scrollBottom();
  }

  function handleUserQuery(text) {
    if (!text.trim()) return;
    appendUserMessage(text);

    const typing = document.createElement('div');
    typing.className = 'chat-msg bot';
    typing.innerHTML = `
      <div class="chat-bot-row">
        <img src="${AVATAR_SRC}" alt="Arjun" class="chat-msg-avatar" />
        <div class="chat-bubble chat-typing"><span></span><span></span><span></span></div>
      </div>
    `;
    messagesEl.appendChild(typing);
    scrollBottom();

    setTimeout(() => {
      typing.remove();
      const response = buildRecommendation(text);
      appendBotMessage(response);
    }, 420);
  }

  function openPanel() {
    chatState.open = true;
    panel.classList.add('open');
    fab.classList.add('hidden');
    if (!messagesEl.children.length) renderWelcomeHero();
    setTimeout(() => inputEl?.focus(), 140);
  }

  function closePanel() {
    chatState.open = false;
    panel.classList.remove('open');
    fab.classList.remove('hidden');
  }

  fab.addEventListener('click', openPanel);
  document.getElementById('chatCloseBtn').addEventListener('click', closePanel);
  document.getElementById('chatResetBtn').addEventListener('click', () => {
    chatState.lastCategory = null;
    chatState.lastMaxBudget = null;
    renderWelcomeHero();
  });

  document.getElementById('chatComposer').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    handleUserQuery(val);
  });

  messagesEl.addEventListener('click', (e) => {
    const promptBtn = e.target.closest('[data-prompt]');
    if (promptBtn) {
      handleUserQuery(promptBtn.dataset.prompt);
      return;
    }

    const addBtn = e.target.closest('[data-chat-add]');
    if (!addBtn) return;
    const cardData = cardRegistry.get(addBtn.dataset.chatAdd);
    if (!cardData) return;
    addCardToSharedCart(cardData);
    addBtn.textContent = '✓ Added';
    setTimeout(() => {
      addBtn.textContent = '+ Cart';
    }, 1500);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatState.open) closePanel();
  });
}

mountChatbot();
