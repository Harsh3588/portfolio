/* ==========================================================================
   HARSH VISHWAKARMA — DARK PRECISION STUDIO INTERACTIONS
   ========================================================================== */

const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// 1. Live IST Clock in Header
(function initClock() {
  const el = document.getElementById('istClock');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const tick = () => { el.textContent = `${fmt.format(new Date())} IST`; };
  tick();
  setInterval(tick, 1000);
})();

// 2. Cursor Glow & Card Spotlight Tracking
(function initSpotlight() {
  const glow = document.getElementById('cursorGlow');
  const cards = document.querySelectorAll('.spotlight');
  if (window.matchMedia('(pointer: coarse)').matches) return;

  window.addEventListener('pointermove', (e) => {
    if (glow) {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }
  });

  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
})();

// 3. Blueprint Grid Toggle
const gridToggle = document.getElementById('gridToggle');
function toggleGrid() {
  const on = document.body.classList.toggle('blueprint-on');
  if (gridToggle) gridToggle.textContent = `Grid: ${on ? 'ON' : 'OFF'}`;
  showToast(`Blueprint grid ${on ? 'enabled' : 'hidden'}`);
}
gridToggle?.addEventListener('click', toggleGrid);

// 4. Hero Telemetry Panel Tabs + Live Data Sparkline Canvas
(function initHeroPanel() {
  const tabs = document.querySelectorAll('.ptab');
  const views = document.querySelectorAll('.panel-view');
  const canvas = document.getElementById('heroDataCanvas');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.mode;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      views.forEach((v) => v.classList.toggle('active', v.id === `view-${mode}`));
      if (mode === 'data') drawDataChart();
    });
  });

  function drawDataChart() {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Horizontal reference lines
    ctx.strokeStyle = 'rgba(232, 236, 244, 0.07)';
    ctx.lineWidth = 1;
    for (let y = 30; y < h; y += 35) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Bars showing illustrative feature weights
    const vals = [0.78, 0.62, 0.85, 0.49, 0.72, 0.91, 0.58, 0.68, 0.82];
    const barW = 24;
    const gap = (w - 40 - vals.length * barW) / (vals.length - 1);
    vals.forEach((v, i) => {
      const x = 20 + i * (barW + gap);
      const bh = v * (h - 42);
      const y = h - 18 - bh;
      ctx.fillStyle = i === 5 ? '#f5a524' : 'rgba(79, 140, 255, 0.45)';
      ctx.fillRect(x, y, barW, bh);
    });

    // Trend line
    ctx.strokeStyle = '#eef0f4';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    vals.forEach((v, i) => {
      const x = 20 + i * (barW + gap) + barW / 2;
      const y = h - 18 - v * (h - 42);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  drawDataChart();
})();

// 5. Project Filter Bar
(function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.proj-card');

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      btns.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((c) => {
        const show = f === 'all' || c.dataset.category === f;
        c.classList.toggle('is-hidden', !show);
      });
    });
  });
})();

// 6. Lab 01: Cloud Commerce Mini Storefront
(function initShopLab() {
  const tabs = document.querySelectorAll('.prod-tab');
  const nameEl = document.getElementById('prodName');
  const descEl = document.getElementById('prodDesc');
  const priceEl = document.getElementById('prodPrice');
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');
  const addBtn = document.getElementById('addToCartBtn');
  const clearBtn = document.getElementById('clearCartBtn');

  if (!tabs.length || !addBtn) return;

  let current = {
    name: tabs[0].dataset.name,
    price: Number(tabs[0].dataset.price),
    desc: tabs[0].dataset.desc,
  };
  let count = 0;
  let total = 0;

  const updateCart = () => {
    countEl.textContent = String(count);
    totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      current = {
        name: tab.dataset.name,
        price: Number(tab.dataset.price),
        desc: tab.dataset.desc,
      };
      nameEl.textContent = current.name;
      descEl.textContent = current.desc;
      priceEl.textContent = `₹${current.price.toLocaleString('en-IN')}`;
    });
  });

  addBtn.addEventListener('click', () => {
    count += 1;
    total += current.price;
    updateCart();
    showToast(`Added ${current.name}`);
  });

  clearBtn?.addEventListener('click', () => {
    count = 0;
    total = 0;
    updateCart();
  });
})();

// 7. Lab 02: Customer Churn Logistic Regression Curve
(function initChurnLab() {
  const canvas = document.getElementById('churnCanvas');
  const tenureSlider = document.getElementById('tenureSlider');
  const chargeSlider = document.getElementById('chargeSlider');
  const tenureVal = document.getElementById('tenureVal');
  const chargeVal = document.getElementById('chargeVal');
  const riskPill = document.getElementById('riskPill');

  if (!canvas || !tenureSlider || !chargeSlider) return;
  const ctx = canvas.getContext('2d');

  function prob(tenure, charge) {
    const z = -0.35 - 0.055 * tenure + 0.028 * (charge - 45);
    return 1 / (1 + Math.exp(-z));
  }

  function draw() {
    const t = Number(tenureSlider.value);
    const c = Number(chargeSlider.value);
    const p = prob(t, c);

    tenureVal.textContent = `${t} mo`;
    chargeVal.textContent = `$${c}`;
    const high = p >= 0.5;
    riskPill.textContent = `${high ? 'HIGH RISK' : 'LOW RISK'} · ${p.toFixed(2)}`;
    riskPill.className = `risk-pill ${high ? 'high' : 'low'}`;

    const w = canvas.width;
    const h = canvas.height;
    const px = 26;
    const py = 18;
    const pw = w - px * 2;
    const ph = h - py * 2;

    ctx.clearRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = 'rgba(232, 236, 244, 0.07)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i += 1) {
      const y = py + (ph / 4) * i;
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(w - px, y);
      ctx.stroke();
    }

    // Threshold line at 0.5
    const ty = h - py - 0.5 * ph;
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = 'rgba(245, 165, 36, 0.5)';
    ctx.beginPath();
    ctx.moveTo(px, ty);
    ctx.lineTo(w - px, ty);
    ctx.stroke();
    ctx.setLineDash([]);

    // Area fill under curve
    ctx.beginPath();
    ctx.moveTo(px, h - py);
    for (let xT = 1; xT <= 60; xT += 1) {
      const x = px + ((xT - 1) / 59) * pw;
      const y = h - py - prob(xT, c) * ph;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w - px, h - py);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, py, 0, h - py);
    grad.addColorStop(0, 'rgba(79, 140, 255, 0.3)');
    grad.addColorStop(1, 'rgba(79, 140, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Curve line
    ctx.strokeStyle = '#4f8cff';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let xT = 1; xT <= 60; xT += 1) {
      const x = px + ((xT - 1) / 59) * pw;
      const y = h - py - prob(xT, c) * ph;
      if (xT === 1) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Active sample marker
    const ax = px + ((t - 1) / 59) * pw;
    const ay = h - py - p * ph;
    ctx.fillStyle = high ? '#f25c54' : '#f5a524';
    ctx.beginPath();
    ctx.arc(ax, ay, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0a0b0e';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#8f96a6';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText('0.5', 4, ty + 3);
    ctx.fillText('tenure →', w - 72, h - 4);
  }

  tenureSlider.addEventListener('input', draw);
  chargeSlider.addEventListener('input', draw);
  draw();
})();

// 8. Lab 03: Daily Expense Tracker (safe DOM rendering)
(function initExpenseLab() {
  const form = document.getElementById('ledgerForm');
  const titleIn = document.getElementById('expTitle');
  const amtIn = document.getElementById('expAmount');
  const listEl = document.getElementById('ledgerList');
  const barsEl = document.getElementById('ledgerBars');
  const totalEl = document.getElementById('ledgerTotal');

  if (!form || !listEl || !barsEl) return;

  const entries = [
    { label: 'Metro pass', amount: 240 },
    { label: 'Books & notes', amount: 520 },
    { label: 'Lunch', amount: 180 },
    { label: 'Hostel snacks', amount: 380 },
  ];

  function render() {
    const sum = entries.reduce((a, e) => a + e.amount, 0);
    totalEl.textContent = `₹${sum.toLocaleString('en-IN')}`;
    const max = Math.max(...entries.map((e) => e.amount), 1);

    barsEl.replaceChildren();
    entries.slice(-8).forEach((e) => {
      const bar = document.createElement('div');
      bar.className = 'ledger-bar';
      bar.style.height = `${Math.max(12, Math.round((e.amount / max) * 100))}%`;
      bar.title = `${e.label}: ₹${e.amount}`;
      barsEl.appendChild(bar);
    });

    listEl.replaceChildren();
    entries.slice(-4).reverse().forEach((e) => {
      const li = document.createElement('li');
      const s = document.createElement('span');
      s.textContent = e.label;
      const b = document.createElement('b');
      b.textContent = `₹${e.amount.toLocaleString('en-IN')}`;
      li.append(s, b);
      listEl.appendChild(li);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const label = titleIn.value.trim();
    const amount = Number(amtIn.value);
    if (!label || !Number.isFinite(amount) || amount <= 0) return;
    entries.push({ label, amount: Math.round(amount) });
    titleIn.value = '';
    amtIn.value = '';
    render();
    showToast(`Logged ${label} (₹${Math.round(amount)})`);
  });

  render();
})();

// 9. Copy Buttons
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label}`);
  } catch {
    showToast('Copy failed — please select manually');
  }
}

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.copy;
    if (val) copyText(val, val);
  });
});

// 10. Command Palette (Ctrl+K / Cmd+K)
(function initCommandPalette() {
  const backdrop = document.getElementById('cmdBackdrop');
  const input = document.getElementById('cmdInput');
  const listEl = document.getElementById('cmdList');
  const trigger = document.getElementById('cmdTrigger');
  const heroBtn = document.getElementById('heroCmdBtn');

  if (!backdrop || !input || !listEl) return;

  const commands = [
    { label: 'Jump to Projects & Labs', group: 'NAV', run: () => location.hash = '#work' },
    { label: 'Jump to Technical Skills', group: 'NAV', run: () => location.hash = '#stack' },
    { label: 'Jump to Experience & Education', group: 'NAV', run: () => location.hash = '#journey' },
    { label: 'Jump to Certifications', group: 'NAV', run: () => location.hash = '#certifications' },
    { label: 'Jump to Contact', group: 'NAV', run: () => location.hash = '#contact' },
    { label: 'Open Cloud Commerce repo', group: 'GITHUB', run: () => window.open('https://github.com/Harsh3588/cloud_ecommerce', '_blank', 'noreferrer') },
    { label: 'Open Customer Churn repo', group: 'GITHUB', run: () => window.open('https://github.com/Harsh3588/customer-churn-prediction', '_blank', 'noreferrer') },
    { label: 'Open Daily Expense Tracker repo', group: 'GITHUB', run: () => window.open('https://github.com/Harsh3588/Daily-Expense-Tracker', '_blank', 'noreferrer') },
    { label: 'Open LinkedIn profile', group: 'SOCIAL', run: () => window.open('https://www.linkedin.com/in/harsh-vishwakarma19/', '_blank', 'noreferrer') },
    { label: 'Open LeetCode profile', group: 'SOCIAL', run: () => window.open('https://leetcode.com/u/rHYWi80MaH/', '_blank', 'noreferrer') },
    { label: 'Copy email address', group: 'ACTION', run: () => copyText('harshvishwakarma1556@gmail.com', 'email') },
    { label: 'Copy phone number', group: 'ACTION', run: () => copyText('+91-9131984852', 'phone') },
    { label: 'Toggle blueprint background grid', group: 'VIEW', run: () => toggleGrid() },
  ];

  let filtered = commands;
  let activeIndex = 0;

  function render() {
    listEl.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'No matching commands';
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach((cmd, idx) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'option');
      if (idx === activeIndex) li.classList.add('selected');
      const name = document.createElement('strong');
      name.textContent = cmd.label;
      name.style.fontWeight = '500';
      const tag = document.createElement('span');
      tag.textContent = cmd.group;
      li.append(name, tag);
      li.addEventListener('click', () => {
        cmd.run();
        close();
      });
      listEl.appendChild(li);
    });
  }

  function open() {
    backdrop.hidden = false;
    input.value = '';
    filtered = commands;
    activeIndex = 0;
    render();
    setTimeout(() => input.focus(), 10);
  }

  function close() {
    backdrop.hidden = true;
  }

  trigger?.addEventListener('click', open);
  heroBtn?.addEventListener('click', open);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
    activeIndex = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % Math.max(filtered.length, 1);
      render();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1);
      render();
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
      close();
    } else if (e.key === 'Escape') {
      close();
    }
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.hidden) open();
      else close();
    } else if (e.key === 'Escape' && !backdrop.hidden) {
      close();
    }
  });
})();
