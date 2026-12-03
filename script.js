/* ══════════════════════════════════════════════════
  THEMES — 8 modes
  ══════════════════════════════════════════════════ */
const THEMES = {
  snake: {
    bg: '#020e04', bgCenter: '#06260d', grid: 'rgba(0,255,136,0.035)',
    accent: '#00ff88', accent2: '#80ffbf',
    tMain: '#00ff88', tSub: '#2ea86f', tDim: '#0b4228',
    cursor: '#00ff88', cursorGlow: 'rgba(0,255,136,0.55)',
    panelBg: 'rgba(3,18,7,0.84)', panelBorder: 'rgba(0,255,136,0.22)',
    label: 'SNAKE MODE', hint: 'move cursor — viper slithers & parts the typography',
  },
  earth: {
    bg: '#090604', bgCenter: '#1f140c', grid: 'rgba(212,140,87,0.035)',
    accent: '#e09963', accent2: '#fce3cc',
    tMain: '#f2cfb0', tSub: '#a6744e', tDim: '#4a2e1b',
    cursor: '#e8c2a1', cursorGlow: 'rgba(240,212,184,0.45)',
    panelBg: 'rgba(12,8,5,0.86)', panelBorder: 'rgba(224,153,99,0.25)',
    label: 'EARTH MODE', hint: 'click & drag letters — drop them under earth gravity',
  },
  electro: {
    bg: '#060501', bgCenter: '#1d1904', grid: 'rgba(255,234,0,0.035)',
    accent: '#ffea00', accent2: '#fff799',
    tMain: '#ffea00', tSub: '#b39800', tDim: '#3d3200',
    cursor: '#ffea00', cursorGlow: 'rgba(255,234,0,0.6)',
    panelBg: 'rgba(10,9,2,0.85)', panelBorder: 'rgba(255,234,0,0.24)',
    label: 'ELECTRO MODE', hint: 'click or hold — chain-shock the entire field',
  },
  pingpong: {
    bg: '#030305', bgCenter: '#11121a', grid: 'rgba(255,255,255,0.025)',
    accent: '#ffffff', accent2: '#c7d2fe',
    tMain: '#ffffff', tSub: '#7a7f94', tDim: '#2b2d38',
    cursor: '#ffffff', cursorGlow: 'rgba(255,255,255,0.5)',
    panelBg: 'rgba(8,8,12,0.85)', panelBorder: 'rgba(255,255,255,0.18)',
    label: 'PING PONG', hint: 'move cursor vertically — control left paddle',
  },
  simple: {
    bg: '#020204', bgCenter: '#0d0f17', grid: 'rgba(255,255,255,0.025)',
    accent: '#f0f4ff', accent2: '#a5b4fc',
    tMain: '#ffffff', tSub: '#7e849c', tDim: '#2c3040',
    cursor: '#ffffff', cursorGlow: 'rgba(255,255,255,0.55)',
    panelBg: 'rgba(8,9,14,0.84)', panelBorder: 'rgba(255,255,255,0.18)',
    label: 'SIMPLE MODE', hint: 'hover to magnify — click for chromatic glitch burst',
  },
  fire: {
    bg: '#0f0300', bgCenter: '#290900', grid: 'rgba(255,80,0,0.035)',
    accent: '#ff5500', accent2: '#ffbb33',
    tMain: '#ff661a', tSub: '#b33b00', tDim: '#471500',
    cursor: '#ff5500', cursorGlow: 'rgba(255,85,0,0.55)',
    panelBg: 'rgba(18,4,0,0.85)', panelBorder: 'rgba(255,85,0,0.24)',
    label: 'FIRE MODE', hint: 'click & hold — ignite & lift the letters',
  },
  suction: {
    bg: '#070117', bgCenter: '#18063d', grid: 'rgba(167,139,250,0.04)',
    accent: '#b469ff', accent2: '#e9d5ff',
    tMain: '#c084fc', tSub: '#8b5cf6', tDim: '#2d114d',
    cursor: '#d8b4fe', cursorGlow: 'rgba(180,105,255,0.55)',
    panelBg: 'rgba(11,2,31,0.86)', panelBorder: 'rgba(180,105,255,0.24)',
    label: 'SUCTION MODE', hint: 'click & drag — bend space-time gravity waves',
  },
  freeze: {
    bg: '#020b14', bgCenter: '#07223b', grid: 'rgba(147,210,255,0.03)',
    accent: '#7dd3fc', accent2: '#e0f2fe',
    tMain: '#7dd3fc', tSub: '#38bdf8', tDim: '#0c3554',
    cursor: '#bae6fd', cursorGlow: 'rgba(186,230,253,0.45)',
    panelBg: 'rgba(3,14,26,0.85)', panelBorder: 'rgba(125,211,252,0.24)',
    label: 'FREEZE MODE', hint: 'click near letters — freeze & crystallize in ice',
  },
};

/* ══════════════════════════════════════════════════
  CONFIG & GLOBALS
  ══════════════════════════════════════════════════ */
const CONFIG = {
  force: 60,
  radius: 130,
  spring: 0.04,
  damping: 0.88,
  gravity: 0.065,
  mode: sessionStorage.getItem('portfolio_mode') || 'snake',
  snakeTail: 26
};

const canvas = document.getElementById('canvas');
const ctx    = canvas.getContext('2d');
const cur    = document.getElementById('cur');

let W = 0, H = 0, mx = window.innerWidth / 2, my = window.innerHeight / 2, pressing = false;
let draggedChar = null;
let glitchActive = false;

/* ══════════════════════════════════════════════════
  PREVENT UNWANTED PAGE REFRESHES
  ══════════════════════════════════════════════════ */
document.querySelectorAll('.nav-sections a[data-section]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const sec = link.getAttribute('data-section');
    if (sec) loadText(sec);
  });
});

/* ══════════════════════════════════════════════════
  MOVABLE DRAGGABLE PANEL
  ══════════════════════════════════════════════════ */
const panelEl = document.getElementById('panel');
let draggingPanel = false, panelOffX = 0, panelOffY = 0;

function initPanelPos() {
  const r = panelEl.getBoundingClientRect();
  panelEl.style.right = '';
  panelEl.style.top = '';
  panelEl.style.left = Math.max(16, window.innerWidth - r.width - 32) + 'px';
  panelEl.style.top = Math.max(84, (window.innerHeight - r.height) / 2) + 'px';
}

panelEl.addEventListener('mousedown', e => {
  if (e.target.closest('input,button')) return;
  draggingPanel = true;
  panelOffX = e.clientX - panelEl.offsetLeft;
  panelOffY = e.clientY - panelEl.offsetTop;
  e.stopPropagation();
});

/* ══════════════════════════════════════════════════
  GLOBAL MOUSE EVENTS
  ══════════════════════════════════════════════════ */
function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  rebuildChars();
  if (CONFIG.mode === 'pingpong') initBall();
}
window.addEventListener('resize', resize);

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top = my + 'px';

  if (draggingPanel) {
    panelEl.style.left = (e.clientX - panelOffX) + 'px';
    panelEl.style.top = (e.clientY - panelOffY) + 'px';
    return;
  }

  if (draggedChar && CONFIG.mode === 'earth') {
    draggedChar.vx = (mx - draggedChar.x) * 0.45;
    draggedChar.vy = (my - draggedChar.y) * 0.45;
    draggedChar.x = mx;
    draggedChar.y = my;
  }
});

document.addEventListener('mousedown', e => {
  if (draggingPanel || e.target.closest('nav, #panel, #bottom, #panel-toggle')) return;
  pressing = true;
  const m = CONFIG.mode;

  if (m === 'fire')    for (let i = 0; i < 18; i++) spawnFireP(e.clientX, e.clientY);
  if (m === 'earth')   startEarthDrag(e.clientX, e.clientY);
  if (m === 'suction') for (let i = 0; i < 10; i++) spawnModeP(e.clientX, e.clientY, 'suction');
  if (m === 'electro') triggerElectro(e.clientX, e.clientY);
  if (m === 'freeze')  toggleFreezeNear(e.clientX, e.clientY);
  if (m === 'simple') {
    glitchActive = true;
    setTimeout(() => { glitchActive = false; }, 220);
  }
});

document.addEventListener('mouseup', () => {
  draggingPanel = false;
  pressing = false;

  if (draggedChar) {
    draggedChar.dragging = false;
    draggedChar.floatTimer = performance.now() + 7000;
    draggedChar = null;
  }
});

/* ══════════════════════════════════════════════════
  EARTH DRAG LOGIC
  ══════════════════════════════════════════════════ */
function startEarthDrag(px, py) {
  let closest = null, minD = 60;
  chars.forEach(c => {
    const d = Math.hypot(px - c.x, py - c.y);
    if (d < minD) { minD = d; closest = c; }
  });
  if (closest) {
    draggedChar = closest;
    closest.dragging = true;
  }
  for (let i = 0; i < 8; i++) spawnEarthDust(px, py);
}

/* ══════════════════════════════════════════════════
  TEXT DATA REPOSITORIES
  ══════════════════════════════════════════════════ */
const TEXTS = {
  home: [
    { text: 'WELCOME',                     size: 118, y: 0.34 },
    { text: 'I AM SHREYASH',               size: 56,  y: 0.51 },
    { text: 'THIS IS MY DYNAMIC WEBSITE',  size: 28,  y: 0.62 },
  ],
  about: [
    { text: 'ABOUT ME',                        size: 100, y: 0.31 },
    { text: 'PURSUING B.TECH IN AI',           size: 30,  y: 0.48 },
    { text: 'CURRENTLY BASED IN NAGPUR',       size: 20,  y: 0.59 },
    { text: 'BUILDING DATA-DRIVEN SOLUTIONS',  size: 15,  y: 0.69 },
  ],
  skills: [
    { text: 'PYTHON',                   size: 84, y: 0.26 },
    { text: 'TENSORFLOW · PYTORCH',     size: 36, y: 0.42 },
    { text: 'TABLEAU · POWER BI · SQL', size: 26, y: 0.54 },
    { text: 'PANDAS · SKLEARN · DBT',   size: 21, y: 0.65 },
    { text: 'A LOT OF OTHER THINGS',    size: 16, y: 0.74 },
  ],
  info: [
    { text: 'I LIKE TO',                       size: 98, y: 0.33 },
    { text: 'BUILD PROJECTS AND LEARN',        size: 34, y: 0.50 },
    { text: 'AI · DATA · SECURITY',            size: 22, y: 0.61 },
    { text: 'EMAIL: SHREYASHBH820@GMAIL.COM',  size: 15, y: 0.72 },
  ]
};
let currentText = sessionStorage.getItem('portfolio_section') || 'home';

/* ══════════════════════════════════════════════════
  CHAR CLASS — Core Engine Entity & Fabulous Typography
  ══════════════════════════════════════════════════ */
let chars = [];

class Char {
  constructor(ch, ox, oy, size, frac) {
    this.ch = ch;
    this.ox = ox;
    this.oy = oy;
    this.x = ox + (Math.random() - 0.5) * W * 0.45;
    this.y = oy + (Math.random() - 0.5) * H * 0.45;
    this.vx = (Math.random() - 0.5) * 5;
    this.vy = (Math.random() - 0.5) * 5;
    this.size = size;
    this.frac = frac;

    this.frozen = false;
    this.dragging = false;
    this.heat = 0;
    this.chill = 0;
    this.energy = 0;
    this.shock = 0;
    this.glowPulse = 0;
    this.glowTimer = Math.random() * 200;
    this.rgbHue = Math.random() * 360;

    this.angle = (Math.random() - 0.5) * 0.25;
    this.va = (Math.random() - 0.5) * 0.015;
    this.wavePhase = Math.random() * Math.PI * 2;
    this.waveAmp = 3 + Math.random() * 4;
    this.waveFreq = 0.8 + Math.random() * 1.4;
    this.glitchX = 0;
    this.glitchY = 0;
    this.floatTimer = 0;
  }

  update() {
    const mode = CONFIG.mode;
    const t_now = performance.now() * 0.001;

    if (this.dragging) return;

    if (this.frozen && mode === 'freeze') {
      this.chill = Math.min(1, this.chill + 0.05);
      this.angle = Math.sin(t_now * 0.8 * this.waveFreq + this.wavePhase) * 0.015;
      return;
    }

    const cdx = mx - this.x, cdy = my - this.y;
    const cdist = Math.sqrt(cdx * cdx + cdy * cdy) || 1;

    if (mode === 'snake') {
      let maxForce = 0, bestPerpX = 0, bestPerpY = 0;
      const segs = snake.body;
      for (let i = 0; i < segs.length; i += 2) {
        const dx = this.x - segs[i].x, dy = this.y - segs[i].y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const thresh = 85 + this.size * 0.45;
        if (d < thresh) {
          const f = (1 - d / thresh) * CONFIG.force * 0.045;
          let sdx = snake.vx || 1, sdy = snake.vy || 0;
          if (i + 2 < segs.length) {
            sdx = segs[i].x - segs[i + 2].x;
            sdy = segs[i].y - segs[i + 2].y;
          }
          const slen = Math.sqrt(sdx * sdx + sdy * sdy) || 1;
          sdx /= slen; sdy /= slen;

          const dot = dx * (-sdy) + dy * sdx;
          const perpX = dot >= 0 ? -sdy : sdy;
          const perpY = dot >= 0 ? sdx : -sdx;
          if (f > maxForce) { maxForce = f; bestPerpX = perpX; bestPerpY = perpY; }
        }
      }
      if (maxForce > 0) {
        this.vx += bestPerpX * maxForce * 2.2;
        this.vy += bestPerpY * maxForce * 2.2;
        this.shock = Math.min(1, this.shock + 0.16);
      }
      this.shock *= 0.94;

    } else if (mode === 'earth') {
      if (pressing && cdist < CONFIG.radius) {
        const f = (1 - cdist / CONFIG.radius) * CONFIG.force;
        this.vx -= (cdx / cdist) * f * 0.04;
        this.vy -= (cdy / cdist) * f * 0.04;
        this.energy = Math.min(1, this.energy + 0.25);
        this.floatTimer = performance.now() + 7000;
      }
      // Earth downward gravity while displaced
      if (performance.now() < this.floatTimer) {
        this.vy += 0.18;
        const floor = H - 72;
        if (this.y > floor) {
          this.y = floor;
          this.vy *= -0.45;
          this.vx *= 0.86;
        }
      }

    } else if (mode === 'electro') {
      if (this.shock > 0.2) {
        chars.forEach(other => {
          if (other === this) return;
          const d2 = Math.hypot(other.x - this.x, other.y - this.y);
          if (d2 < 80 && other.shock < this.shock - 0.15) {
            other.shock = Math.max(other.shock, this.shock * 0.65);
            other.vx += (Math.random() - 0.5) * this.shock * 3;
            other.vy += (Math.random() - 0.5) * this.shock * 3;
          }
        });
      }
      if (this.shock > 0.05) {
        this.vx += (Math.random() - 0.5) * this.shock * 4;
        this.vy += (Math.random() - 0.5) * this.shock * 4;
      }
      this.shock *= 0.88;
      this.energy *= 0.97;

    } else if (mode === 'pingpong') {
      const bdx = this.x - ball.x, bdy = this.y - ball.y;
      const bd = Math.sqrt(bdx * bdx + bdy * bdy) || 1;
      if (bd < 72) {
        const f = (1 - bd / 72) * 55;
        this.vx += (bdx / bd) * f * 0.04;
        this.vy += (bdy / bd) * f * 0.04;
        this.energy = Math.min(1, this.energy + 0.45);
      }
      this.rgbHue = (this.rgbHue + 0.8) % 360;

    } else if (mode === 'simple') {
      if (pressing && cdist < CONFIG.radius) {
        this.glitchX = (Math.random() - 0.5) * 8;
        this.glitchY = (Math.random() - 0.5) * 6;
      } else {
        this.glitchX *= 0.75;
        this.glitchY *= 0.75;
      }

    } else if (mode === 'fire') {
      if (pressing && cdist < CONFIG.radius) {
        const f = (1 - cdist / CONFIG.radius) * CONFIG.force;
        this.vx += (cdx / cdist) * f * 0.02 + (Math.random() - 0.5) * 2.5;
        this.vy += (cdy / cdist) * f * 0.02 - Math.random() * 3.5;
        this.heat = Math.min(1, this.heat + 0.38);
      }

    } else if (mode === 'suction') {
      if (pressing && cdist < CONFIG.radius) {
        const f = (1 - cdist / CONFIG.radius) * CONFIG.force;
        this.vx += (cdx / cdist) * f * 0.045;
        this.vy += (cdy / cdist) * f * 0.045;
        this.energy = Math.min(1, this.energy + 0.3);
      }
      const waveOff = Math.sin(cdist * 0.012 - t_now * 2.2) * 1.8 * (1 / (1 + cdist * 0.005));
      this.vx += (cdx / cdist) * waveOff * 0.06;
      this.vy += (cdy / cdist) * waveOff * 0.06;
      this.x += Math.sin(t_now * 2 + this.wavePhase) * 0.3;
      this.y += Math.cos(t_now * 2 + this.wavePhase) * 0.3;
      this.glowTimer--;
      if (this.glowTimer <= 0) {
        this.glowPulse = 0.8 + Math.random() * 0.2;
        this.glowTimer = 80 + Math.random() * 180;
      }
      this.glowPulse *= 0.96;

    } else if (mode === 'freeze') {
      this.chill = Math.min(0.65, this.chill + 0.005);
      this.angle = Math.sin(t_now * this.waveFreq + this.wavePhase) * 0.12;
    }

    let tx = this.ox, ty = this.oy;
    if (mode === 'freeze') {
      tx += Math.sin(t_now * this.waveFreq + this.wavePhase) * this.waveAmp +
            Math.sin(t_now * (this.waveFreq * 1.25) + this.wavePhase * 1.7) * 1.5;
      ty += Math.cos(t_now * (this.waveFreq * 0.95) + this.wavePhase * 1.3) * this.waveAmp +
            Math.cos(t_now * (this.waveFreq * 1.4) + this.wavePhase * 0.9) * 1.2;
    }

    if (mode !== 'earth') {
      this.vx += (tx - this.x) * CONFIG.spring;
      this.vy += (ty - this.y) * CONFIG.spring;
    } else if (performance.now() > this.floatTimer) {
      this.vx += (tx - this.x) * CONFIG.spring * 0.55;
      this.vy += (ty - this.y) * CONFIG.spring * 0.55;
    }

    if (mode === 'fire') this.vy += CONFIG.gravity * this.heat;

    this.vx *= CONFIG.damping;
    this.vy *= CONFIG.damping;
    this.x += this.vx;
    this.y += this.vy;

    if (mode !== 'freeze') {
      this.angle += this.va * Math.abs(this.vx + this.vy) * 0.04;
      this.angle *= 0.96;
    }
    this.heat *= 0.96;
    if (mode !== 'electro') this.energy *= 0.96;
    if (mode !== 'freeze')  this.chill *= 0.97;
  }

  draw() {
    if (this.ch === ' ') return;
    const mode = CONFIG.mode;
    const spd = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    const t_now = performance.now() * 0.001;
    const halfH = this.size * 0.55;

    ctx.save();

    /* ── SIMPLE MODE: Editorial Glass & Chromatic Split Typography ── */
    if (mode === 'simple') {
      const cdx2 = mx - this.x, cdy2 = my - this.y;
      const cd = Math.sqrt(cdx2 * cdx2 + cdy2 * cdy2) || 1;
      const gi = cd < 210 ? 1 - cd / 210 : 0;
      const scale = 1 + gi * 0.38;

      ctx.translate(this.x + this.glitchX, this.y + this.glitchY);
      ctx.rotate(this.angle);
      ctx.scale(scale, scale);
      ctx.font = `800 ${this.size}px 'Syne', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const split = glitchActive ? 4.5 + gi * 6 : gi * 1.8;

      if (pressing || glitchActive || gi > 0.04) {
        const alphaSplit = pressing || glitchActive ? 0.65 : gi * 0.5;
        ctx.save();
        ctx.globalAlpha = alphaSplit;
        ctx.fillStyle = '#ff2a5f';
        ctx.translate(split, 0);
        ctx.fillText(this.ch, 0, 0);
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = alphaSplit;
        ctx.fillStyle = '#38bdf8';
        ctx.translate(-split, 0);
        ctx.fillText(this.ch, 0, 0);
        ctx.restore();
      }

      // 3D depth drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
      ctx.fillText(this.ch, 0, Math.max(2, this.size * 0.04));

      // Silver-white metallic gradient fill
      const grad = ctx.createLinearGradient(0, -halfH, 0, halfH);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.55, '#eef2ff');
      grad.addColorStop(1, '#94a3b8');

      ctx.shadowColor = gi > 0.05 ? `rgba(224, 231, 255, ${0.4 + gi * 0.5})` : 'rgba(255, 255, 255, 0.14)';
      ctx.shadowBlur = 10 + gi * 26 + (glitchActive ? 18 : 0);
      ctx.fillStyle = grad;
      ctx.fillText(this.ch, 0, 0);

      // Crisp specular rim stroke
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.35 + gi * 0.55})`;
      ctx.lineWidth = Math.max(0.8, this.size * 0.014);
      ctx.strokeText(this.ch, 0, 0);
      ctx.restore();
      return;
    }

    /* ── ALL OTHER MODES: Multi-Layered Luminous Gradient Typography ── */
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.font = `800 ${this.size}px 'Syne', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    let topCol = '#ffffff', midCol = '#00ff88', botCol = '#007744';
    let glowCol = 'rgba(0,255,136,0.45)', glowBlur = 10, rimCol = 'rgba(255,255,255,0.22)';
    let alpha = 0.94;

    if (mode === 'snake') {
      const t = Math.min(1, this.shock);
      topCol = t > 0.15 ? '#eafff5' : '#80ffbf';
      midCol = `rgb(${Math.round(lerp(0, 60, t))}, ${Math.round(lerp(235, 255, t))}, ${Math.round(lerp(125, 175, t))})`;
      botCol = '#046c3b';
      glowCol = `rgba(0, 255, 136, ${0.28 + t * 0.6})`;
      glowBlur = 8 + t * 24 + spd * 1.5;
      rimCol = `rgba(180, 255, 215, ${0.22 + t * 0.5})`;

    } else if (mode === 'earth') {
      const t = this.energy;
      topCol = '#fff3e6';
      midCol = `rgb(${Math.round(lerp(212, 245, t))}, ${Math.round(lerp(145, 195, t))}, ${Math.round(lerp(92, 145, t))})`;
      botCol = '#7c4722';
      glowCol = `rgba(224, 153, 99, ${0.25 + t * 0.5})`;
      glowBlur = 8 + t * 18 + spd * 1.4;
      rimCol = `rgba(255, 232, 208, ${0.24 + t * 0.45})`;

    } else if (mode === 'electro') {
      const t = Math.max(this.shock, this.energy * 0.4);
      topCol = '#ffffff';
      midCol = t > 0.05 ? '#fff36b' : '#ffea00';
      botCol = '#b38f00';
      glowCol = `rgba(255, 234, 0, ${0.35 + t * 0.6})`;
      glowBlur = 10 + t * 28;
      rimCol = `rgba(255, 252, 190, ${0.28 + t * 0.6})`;
      if (t > 0.05) {
        ctx.translate((Math.random() - 0.5) * t * 4, (Math.random() - 0.5) * t * 4);
      }

    } else if (mode === 'pingpong') {
      const h = (this.rgbHue + this.frac * 55) % 360;
      topCol = '#ffffff';
      midCol = `hsl(${h}, 95%, 68%)`;
      botCol = `hsl(${(h + 35) % 360}, 85%, 45%)`;
      glowCol = `hsla(${h}, 100%, 65%, ${0.25 + this.energy * 0.55})`;
      glowBlur = 8 + this.energy * 22;
      rimCol = `hsla(${h}, 100%, 88%, ${0.25 + this.energy * 0.45})`;

    } else if (mode === 'fire') {
      const t = this.heat;
      topCol = t > 0.35 ? '#fff8cc' : '#ffbb44';
      midCol = `rgb(255, ${Math.round(lerp(85, 210, Math.pow(t, 0.5)))}, ${Math.round(lerp(10, 60, t))})`;
      botCol = '#991b00';
      glowCol = t > 0.5 ? 'rgba(255, 200, 40, 0.85)' : 'rgba(255, 80, 0, 0.5)';
      glowBlur = 10 + t * 28 + spd * 2;
      rimCol = `rgba(255, 220, 130, ${0.22 + t * 0.55})`;

    } else if (mode === 'suction') {
      const t = Math.min(1, this.energy + this.glowPulse * 0.7);
      topCol = '#f5e8ff';
      midCol = `rgb(${Math.round(lerp(178, 216, t))}, ${Math.round(lerp(102, 165, t))}, 255)`;
      botCol = '#581c87';
      glowCol = `rgba(180, 105, 255, ${0.32 + t * 0.55})`;
      glowBlur = 10 + t * 24 + spd * 1.8;
      rimCol = `rgba(233, 213, 255, ${0.25 + t * 0.5})`;

    } else { // freeze
      const t = this.chill;
      if (this.frozen) {
        const bri = 0.75 + Math.sin(t_now * 2.5 + this.frac * 15) * 0.15;
        topCol = '#ffffff';
        midCol = '#bae6fd';
        botCol = '#38bdf8';
        glowCol = `rgba(186, 230, 253, ${0.7 + bri * 0.25})`;
        glowBlur = 16 + bri * 18;
        rimCol = 'rgba(255, 255, 255, 0.85)';
      } else {
        topCol = '#e0f2fe';
        midCol = `rgb(${Math.round(lerp(90, 155, t))}, ${Math.round(lerp(185, 225, t))}, 255)`;
        botCol = '#0369a1';
        glowCol = `rgba(125, 211, 252, ${0.25 + t * 0.45})`;
        glowBlur = 8 + t * 16;
        rimCol = `rgba(224, 242, 254, ${0.25 + t * 0.35})`;
      }
    }

    // 1. Subtle 3D drop-extrusion shadow for depth
    ctx.globalAlpha = alpha * 0.65;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillText(this.ch, 0, Math.max(2, this.size * 0.042));

    // 2. Vertical luminous gradient fill
    const grad = ctx.createLinearGradient(0, -halfH, 0, halfH);
    grad.addColorStop(0, topCol);
    grad.addColorStop(0.52, midCol);
    grad.addColorStop(1, botCol);

    ctx.globalAlpha = alpha;
    ctx.shadowColor = glowCol;
    ctx.shadowBlur = glowBlur;
    ctx.fillStyle = grad;
    ctx.fillText(this.ch, 0, 0);

    // 3. Crisp inner specular rim stroke
    ctx.shadowBlur = 0;
    ctx.strokeStyle = rimCol;
    ctx.lineWidth = Math.max(0.7, this.size * 0.012);
    ctx.strokeText(this.ch, 0, 0);

    ctx.restore();
  }
}

function lerp(a, b, t) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

/* ══════════════════════════════════════════════════
  TEXT REBUILD ENGINE
  ══════════════════════════════════════════════════ */
function rebuildChars() {
  chars = [];
  draggedChar = null;
  if (!W || !H) return;

  // Responsive scale factor so large headlines fit cleanly on narrower screens
  const scaleFactor = Math.min(1, (W - 96) / 760);

  TEXTS[currentText].forEach(line => {
    const scaledSize = Math.max(12, Math.round(line.size * scaleFactor));
    ctx.font = `800 ${scaledSize}px 'Syne', sans-serif`;
    const tw = ctx.measureText(line.text).width;
    let cx = W / 2 - tw / 2;
    const n = line.text.length;
    for (let i = 0; i < n; i++) {
      const ch = line.text[i];
      const cw = ctx.measureText(ch).width;
      chars.push(new Char(ch, cx + cw / 2, H * line.y, scaledSize, i / (n || 1)));
      cx += cw;
    }
  });
}

/* ══════════════════════════════════════════════════
  SNAKE MODE LOGIC — Slithering Viper Cursor
  ══════════════════════════════════════════════════ */
const snake = { body: [], maxLen: 44, vx: 1, vy: 0, angle: 0, lerpSpeed: 0.24 };

function updateSnake() {
  if (CONFIG.mode !== 'snake') return;

  if (snake.body.length === 0) {
    for (let i = 0; i < snake.maxLen; i++) {
      snake.body.push({ x: mx - i * 4, y: my });
    }
  }

  const head = snake.body[0];
  const dx = mx - head.x;
  const dy = my - head.y;
  const dist = Math.hypot(dx, dy);

  // Subtle organic slither wave perpendicular to movement direction
  const t = performance.now() * 0.012;
  const moveAng = dist > 0.5 ? Math.atan2(dy, dx) : snake.angle;
  if (dist > 0.5) snake.angle = moveAng;

  const slitherAmp = Math.min(3.5, dist * 0.08);
  const nx = head.x + dx * snake.lerpSpeed + Math.cos(moveAng + Math.PI / 2) * Math.sin(t) * slitherAmp;
  const ny = head.y + dy * snake.lerpSpeed + Math.sin(moveAng + Math.PI / 2) * Math.sin(t) * slitherAmp;

  snake.vx = nx - head.x;
  snake.vy = ny - head.y;

  snake.body.unshift({ x: nx, y: ny });
  if (snake.body.length > snake.maxLen) snake.body.pop();
}

function drawSnake() {
  if (CONFIG.mode !== 'snake' || snake.body.length < 2) return;
  const segs = snake.body;
  const t_now = performance.now() * 0.001;

  ctx.save();

  // 1. Tapered muscular snake body with dorsal spine highlight
  for (let i = segs.length - 1; i >= 1; i--) {
    const ratio = 1 - i / segs.length;
    const width = Math.max(1.5, Math.pow(ratio, 0.72) * 14);

    ctx.beginPath();
    ctx.moveTo(segs[i].x, segs[i].y);
    ctx.lineTo(segs[i - 1].x, segs[i - 1].y);
    ctx.strokeStyle = i % 2 === 0
      ? `rgba(0, 230, 118, ${0.25 + ratio * 0.72})`
      : `rgba(5, 150, 82, ${0.25 + ratio * 0.72})`;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Bright dorsal center ridge
    if (ratio > 0.25) {
      ctx.beginPath();
      ctx.moveTo(segs[i].x, segs[i].y);
      ctx.lineTo(segs[i - 1].x, segs[i - 1].y);
      ctx.strokeStyle = `rgba(185, 255, 215, ${ratio * 0.45})`;
      ctx.lineWidth = width * 0.28;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  // 2. Articulated Viper Head at segs[0]
  const hd = segs[0];
  const neck = segs[Math.min(3, segs.length - 1)];
  const headAng = Math.hypot(hd.x - neck.x, hd.y - neck.y) > 0.3
    ? Math.atan2(hd.y - neck.y, hd.x - neck.x)
    : snake.angle;

  ctx.translate(hd.x, hd.y);
  ctx.rotate(headAng);

  // Ambient aura around head
  const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 42);
  aura.addColorStop(0, 'rgba(0, 255, 136, 0.22)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fill();

  // Flickering forked crimson tongue
  const flick = Math.sin(t_now * 9);
  if (flick > -0.25) {
    const tongueLen = 11 + Math.max(0, flick) * 9;
    ctx.strokeStyle = '#ff3b5c';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(11 + tongueLen * 0.65, 0);
    ctx.lineTo(11 + tongueLen, -3.5);
    ctx.moveTo(11 + tongueLen * 0.65, 0);
    ctx.lineTo(11 + tongueLen, 3.5);
    ctx.stroke();
  }

  // Sculpted diamond viper head
  const headGrad = ctx.createLinearGradient(-10, 0, 14, 0);
  headGrad.addColorStop(0, '#047857');
  headGrad.addColorStop(0.55, '#00e676');
  headGrad.addColorStop(1, '#a7f3d0');

  ctx.shadowColor = '#00ff88';
  ctx.shadowBlur = 16;
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.moveTo(14, 0);                        // Snout tip
  ctx.quadraticCurveTo(6, -8.5, -5, -8);    // Left cheek
  ctx.quadraticCurveTo(-11, 0, -5, 8);      // Jaw base
  ctx.quadraticCurveTo(6, 8.5, 14, 0);      // Right cheek
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;

  // Glowing golden-amber viper eyes with vertical slit pupils
  [-4.2, 4.2].forEach(ey => {
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(3.5, ey, 2.3, 1.5, ey < 0 ? -0.25 : 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#020e04';
    ctx.beginPath();
    ctx.ellipse(3.8, ey, 0.7, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nostril pits
  ctx.fillStyle = '#022c22';
  ctx.beginPath();
  ctx.arc(10.5, -1.6, 0.7, 0, Math.PI * 2);
  ctx.arc(10.5, 1.6, 0.7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/* ══════════════════════════════════════════════════
  PING PONG MODE LOGIC
  ══════════════════════════════════════════════════ */
const ball = { x: 400, y: 300, vx: 5, vy: 3.5, r: 8, trail: [] };
const paddleH = 90, paddleW = 10;
let userY = 300, botY = 300;
let ppScore = { user: 0, bot: 0 };

function initBall() {
  ball.x = W / 2;
  ball.y = H / 2;
  ball.trail = [];
  const ang = (Math.random() - 0.5) * 0.6, spd = 5 + Math.random() * 2;
  ball.vx = (Math.random() > 0.5 ? 1 : -1) * Math.cos(ang) * spd;
  ball.vy = Math.sin(ang) * spd;
}

function updatePingPong() {
  if (CONFIG.mode !== 'pingpong') return;

  userY += (my - userY) * 0.22;
  botY += (ball.y - botY) * 0.075;

  const ph = paddleH / 2;
  userY = Math.max(ph, Math.min(H - ph, userY));
  botY = Math.max(ph, Math.min(H - ph, botY));

  ball.x += ball.vx;
  ball.y += ball.vy;

  if (ball.y - ball.r < 0) { ball.y = ball.r; ball.vy *= -1; }
  if (ball.y + ball.r > H) { ball.y = H - ball.r; ball.vy *= -1; }

  if (ball.x - ball.r < 40 + paddleW && ball.vx < 0 && Math.abs(ball.y - userY) < ph + ball.r) {
    ball.vx = Math.abs(ball.vx) * 1.04;
    ball.vy += (ball.y - userY) * 0.08 + (Math.random() - 0.5);
    ball.x = 40 + paddleW + ball.r;
    spawnBallHit(ball.x, ball.y);
  }

  if (ball.x + ball.r > W - 40 - paddleW && ball.vx > 0 && Math.abs(ball.y - botY) < ph + ball.r) {
    ball.vx = -Math.abs(ball.vx) * 1.04;
    ball.vy += (ball.y - botY) * 0.08 + (Math.random() - 0.5);
    ball.x = W - 40 - paddleW - ball.r;
    spawnBallHit(ball.x, ball.y);
  }

  if (ball.x < 0) { ppScore.bot++; updatePPScore(); initBall(); }
  if (ball.x > W) { ppScore.user++; updatePPScore(); initBall(); }

  ball.vy = Math.max(-12, Math.min(12, ball.vy));
  const s2 = Math.sqrt(ball.vx ** 2 + ball.vy ** 2);
  if (s2 > 14) { ball.vx *= 14 / s2; ball.vy *= 14 / s2; }
}

function updatePPScore() {
  const bu = document.getElementById('pp-user-score');
  const bb = document.getElementById('pp-bot-score');
  if (bu) bu.textContent = `YOU: ${ppScore.user}`;
  if (bb) bb.textContent = `BOT: ${ppScore.bot}`;
  const ls = document.getElementById('pp-left-score');
  const rs = document.getElementById('pp-right-score');
  if (ls) ls.textContent = ppScore.user;
  if (rs) rs.textContent = ppScore.bot;
}

function drawPingPong() {
  if (CONFIG.mode !== 'pingpong') return;
  const hue = (performance.now() * 0.05) % 360;

  ctx.setLineDash([8, 12]);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W / 2, 0);
  ctx.lineTo(W / 2, H);
  ctx.stroke();
  ctx.setLineDash([]);

  const ph = paddleH / 2;
  ctx.fillStyle = `hsl(${hue},80%,65%)`;
  ctx.shadowColor = `hsl(${hue},80%,65%)`;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.roundRect(40, userY - ph, paddleW, paddleH, 5);
  ctx.fill();

  ctx.fillStyle = `hsl(${(hue + 180) % 360},80%,65%)`;
  ctx.shadowColor = `hsl(${(hue + 180) % 360},80%,65%)`;
  ctx.beginPath();
  ctx.roundRect(W - 40 - paddleW, botY - ph, paddleW, paddleH, 5);
  ctx.fill();
  ctx.shadowBlur = 0;

  ball.trail.push({ x: ball.x, y: ball.y });
  if (ball.trail.length > 14) ball.trail.shift();
  ball.trail.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, ball.r * (i / ball.trail.length), 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${(hue + i * 5) % 360},100%,65%,${(i / ball.trail.length) * 0.35})`;
    ctx.fill();
  });

  const bg = ctx.createRadialGradient(ball.x, ball.y, 0, ball.x, ball.y, ball.r * 2.5);
  bg.addColorStop(0, `hsla(${hue},100%,90%,0.95)`);
  bg.addColorStop(0.4, `hsla(${hue},100%,65%,0.75)`);
  bg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r * 2.5, 0, Math.PI * 2);
  ctx.fill();
}

/* ══════════════════════════════════════════════════
  ELECTRO MODE LOGIC
  ══════════════════════════════════════════════════ */
let lightnings = [], bgSparks = [];

function triggerElectro(px, py) {
  chars.forEach(c => {
    const d = Math.hypot(px - c.x, py - c.y);
    if (d < CONFIG.radius) {
      c.shock = Math.min(1, (1 - d / CONFIG.radius) * 0.95);
      c.vx += (Math.random() - 0.5) * c.shock * 5;
      c.vy += (Math.random() - 0.5) * c.shock * 5;
    }
  });
  for (let i = 0; i < 5; i++) spawnLightning(px, py);
}

function spawnLightning(x, y) {
  const ang = Math.random() * Math.PI * 2, len = 60 + Math.random() * 120, segs = 4 + Math.floor(Math.random() * 4);
  const pts = [{ x, y }];
  for (let i = 1; i <= segs; i++) {
    pts.push({
      x: x + Math.cos(ang) * len * (i / segs) + (Math.random() - 0.5) * 35,
      y: y + Math.sin(ang) * len * (i / segs) + (Math.random() - 0.5) * 35
    });
  }
  lightnings.push({ pts, life: 1, decay: 0.08 + Math.random() * 0.1 });
}

function spawnBgSpark() {
  if (CONFIG.mode !== 'electro' || Math.random() > 0.04) return;
  const x = Math.random() * W, y = Math.random() * H;
  const ang = Math.random() * Math.PI * 2, len = 20 + Math.random() * 60;
  const segs = 2 + Math.floor(Math.random() * 3);
  const pts = [{ x, y }];
  for (let i = 1; i <= segs; i++) {
    pts.push({
      x: x + Math.cos(ang) * len * (i / segs) + (Math.random() - 0.5) * 20,
      y: y + Math.sin(ang) * len * (i / segs) + (Math.random() - 0.5) * 20
    });
  }
  bgSparks.push({ pts, life: 1, decay: 0.12 + Math.random() * 0.18, bright: Math.random() > 0.6 });
}

function updateDrawLightnings() {
  lightnings = lightnings.filter(l => l.life > 0);
  lightnings.forEach(l => {
    ctx.save();
    ctx.globalAlpha = l.life;
    ctx.strokeStyle = `rgba(255,240,50,${l.life})`;
    ctx.lineWidth = 1 + l.life;
    ctx.shadowColor = 'rgba(255,234,0,0.9)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(l.pts[0].x, l.pts[0].y);
    l.pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
    ctx.stroke();
    ctx.restore();
    l.life -= l.decay;
  });

  bgSparks = bgSparks.filter(s => s.life > 0);
  bgSparks.forEach(s => {
    ctx.save();
    ctx.globalAlpha = s.life * (s.bright ? 0.7 : 0.35);
    ctx.strokeStyle = s.bright ? `rgba(255,255,160,${s.life})` : `rgba(255,220,0,${s.life * 0.8})`;
    ctx.lineWidth = s.bright ? 1 : 0.5;
    ctx.shadowColor = 'rgba(255,234,0,0.6)';
    ctx.shadowBlur = s.bright ? 6 : 2;
    ctx.beginPath();
    ctx.moveTo(s.pts[0].x, s.pts[0].y);
    s.pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
    ctx.stroke();
    ctx.restore();
    s.life -= s.decay;
  });
}

function spawnElectroSpark() {
  if (CONFIG.mode !== 'electro' || Math.random() > 0.06) return;
  const ang = Math.random() * Math.PI * 2, r = 20 + Math.random() * 60;
  parts.push({
    kind: 'electro', sub: 'spark',
    x: mx + Math.cos(ang) * r, y: my + Math.sin(ang) * r,
    vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4,
    life: 1, decay: 0.06 + Math.random() * 0.08, size: 1 + Math.random() * 2
  });
}

/* ══════════════════════════════════════════════════
  SUCTION WAVE RINGS
  ══════════════════════════════════════════════════ */
function drawSuctionWaves() {
  if (CONFIG.mode !== 'suction') return;
  const t = performance.now() * 0.001;
  for (let i = 0; i < 4; i++) {
    const phase = (t * 0.8 + i * 0.5) % (Math.PI * 2);
    const r = 60 + Math.sin(phase) * 40 + i * 50;
    const alpha = (0.12 - i * 0.025) * Math.cos(phase * 0.5 + i) * 0.5 + 0.04;
    if (alpha <= 0) continue;
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(180,105,255,${Math.max(0, alpha)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/* ══════════════════════════════════════════════════
  GENERIC PARTICLES SYSTEM
  ══════════════════════════════════════════════════ */
let parts = [];

function spawnFireP(x, y) {
  for (let i = 0; i < 8; i++) {
    parts.push({
      kind: 'fire', sub: Math.random() > 0.4 ? 'ember' : 'spark',
      x: x + (Math.random() - 0.5) * 18, y: y + (Math.random() - 0.5) * 18,
      vx: (Math.random() - 0.5) * 7, vy: -Math.random() * 8 - 2,
      life: 1, decay: 0.018 + Math.random() * 0.025, size: 4 + Math.random() * 9
    });
  }
}
function spawnEarthDust(x, y) {
  for (let i = 0; i < 10; i++) {
    const ang = Math.random() * Math.PI * 2, spd = 1 + Math.random() * 5;
    parts.push({
      kind: 'earth', sub: 'dust',
      x: x + (Math.random() - 0.5) * 20, y: y + (Math.random() - 0.5) * 20,
      vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      life: 1, decay: 0.02 + Math.random() * 0.02, size: 2 + Math.random() * 5
    });
  }
}
function spawnModeP(x, y, kind) {
  for (let i = 0; i < 8; i++) {
    const ang = Math.random() * Math.PI * 2, spd = 1 + Math.random() * 5;
    parts.push({
      kind, sub: 'orb',
      x: x + (Math.random() - 0.5) * 20, y: y + (Math.random() - 0.5) * 20,
      vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      life: 1, decay: 0.015 + Math.random() * 0.02, size: 3 + Math.random() * 6
    });
  }
}
function spawnBallHit(x, y) {
  const h = (performance.now() * 0.05) % 360;
  for (let i = 0; i < 12; i++) {
    const ang = Math.random() * Math.PI * 2, spd = 2 + Math.random() * 6;
    parts.push({
      kind: 'pingpong', sub: 'hit', hue: h, x, y,
      vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      life: 1, decay: 0.025 + Math.random() * 0.03, size: 3 + Math.random() * 5
    });
  }
}

function spawnSnow() {
  if (CONFIG.mode !== 'freeze' || parts.length > 160 || Math.random() > 0.04) return;
  parts.push({
    kind: 'freeze', sub: 'snow', x: Math.random() * W, y: -8,
    vx: (Math.random() - 0.5) * 0.5, vy: 0.35 + Math.random() * 0.55,
    life: 1, decay: 0.003 + Math.random() * 0.003, size: 1 + Math.random() * 2.8,
    phase: Math.random() * Math.PI * 2, drift: 0.4 + Math.random() * 0.8
  });
}
function spawnEmber() {
  if (CONFIG.mode !== 'fire' || Math.random() > 0.04) return;
  parts.push({
    kind: 'fire', sub: 'ember', x: Math.random() * W, y: H + 5,
    vx: (Math.random() - 0.5) * 1.5, vy: -Math.random() * 2 - 1,
    life: 1, decay: 0.008 + Math.random() * 0.008, size: 2 + Math.random() * 4
  });
}
function spawnAmbientOrb() {
  if (CONFIG.mode !== 'suction' || Math.random() > 0.025) return;
  const ang = Math.random() * Math.PI * 2;
  parts.push({
    kind: 'suction', sub: 'orb', x: Math.random() * W, y: Math.random() * H,
    vx: Math.cos(ang) * 0.5, vy: Math.sin(ang) * 0.5,
    life: 1, decay: 0.004 + Math.random() * 0.006, size: 2 + Math.random() * 5
  });
}
function spawnSimpleDust() {
  if (CONFIG.mode !== 'simple' || parts.length > 60 || Math.random() > 0.06) return;
  parts.push({
    kind: 'simple', sub: 'dust', x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.15, vy: -Math.random() * 0.2 - 0.05,
    life: 1, decay: 0.003 + Math.random() * 0.004, size: 0.5 + Math.random() * 1.5
  });
}
function spawnEarthAmbient() {
  if (CONFIG.mode !== 'earth' || Math.random() > 0.02) return;
  parts.push({
    kind: 'earth', sub: 'dust', x: Math.random() * W, y: H - Math.random() * H * 0.3,
    vx: (Math.random() - 0.5) * 0.25, vy: -(Math.random() * 0.4 + 0.1),
    life: 1, decay: 0.004 + Math.random() * 0.005, size: 1 + Math.random() * 2
  });
}

function updateParts() {
  const t = performance.now() * 0.001;
  parts = parts.filter(p => p.life > 0);
  parts.forEach(p => {
    if (p.kind === 'freeze' && p.sub === 'snow' && p.phase !== undefined) {
      p.vx += Math.sin(t * p.drift + p.phase) * 0.02;
      p.x += Math.sin(t * p.drift + p.phase) * 0.4;
    }
    p.x += p.vx;
    p.y += p.vy;
    if (p.kind === 'fire') { p.vy -= 0.2; p.vx *= 0.97; }
    else { p.vx *= 0.98; p.vy *= 0.98; }
    p.size *= 0.98;
    p.life -= p.decay;
  });
}

function drawParts() {
  parts.forEach(p => {
    const t = p.life;
    ctx.save();
    ctx.globalAlpha = t * (p.sub === 'snow' ? 0.45 : 0.72);

    if (p.kind === 'fire') {
      if (p.sub === 'ember') {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.8);
        g.addColorStop(0, `rgba(255,255,180,${t})`);
        g.addColorStop(0.3, `rgba(255,160,20,${t})`);
        g.addColorStop(0.7, `rgba(220,40,0,${t * 0.7})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(255,180,40,${t})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.kind === 'earth') {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
      g.addColorStop(0, `rgba(224,153,99,${t})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'electro') {
      ctx.fillStyle = `rgba(255,234,0,${t})`;
      ctx.shadowColor = `rgba(255,234,0,${t})`;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'pingpong') {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
      g.addColorStop(0, `hsla(${p.hue},100%,80%,${t})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'simple') {
      ctx.fillStyle = `rgba(220,225,255,${t * 0.35})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'suction') {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
      g.addColorStop(0, `rgba(200,130,255,${t})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.shadowColor = 'rgba(180,225,255,0.5)';
      ctx.shadowBlur = 4;
      ctx.fillStyle = `rgba(200,235,255,${t})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.sub === 'snow' ? p.size * 0.8 : p.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
}

/* ══════════════════════════════════════════════════
  FREEZE TOGGLE
  ══════════════════════════════════════════════════ */
function toggleFreezeNear(px, py) {
  chars.forEach(c => {
    if (Math.hypot(px - c.x, py - c.y) < CONFIG.radius * 1.1) {
      c.frozen = !c.frozen;
      c.vx = 0;
      c.vy = 0;
      if (c.frozen) for (let i = 0; i < 14; i++) spawnModeP(c.x, c.y, 'freeze');
    }
  });
}

/* ══════════════════════════════════════════════════
  DRAW HELPERS — Ambient Vignette & Grid
  ══════════════════════════════════════════════════ */
function drawBackdrop() {
  const T = THEMES[CONFIG.mode];
  const rad = Math.max(W, H) * 0.72;
  const g = ctx.createRadialGradient(W / 2, H * 0.46, 0, W / 2, H * 0.46, rad);
  g.addColorStop(0, T.bgCenter);
  g.addColorStop(1, T.bg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function drawGrid() {
  const T = THEMES[CONFIG.mode];
  ctx.strokeStyle = T.grid;
  ctx.lineWidth = 1;
  const s = 64;
  for (let x = 0; x < W; x += s) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += s) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}

function drawCursorGlow() {
  const mode = CONFIG.mode;
  if (!pressing && mode !== 'freeze' && mode !== 'electro' && mode !== 'simple' && mode !== 'pingpong' && mode !== 'suction') return;
  const T = THEMES[mode];
  const h = T.cursor.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const rad = CONFIG.radius * (mode === 'freeze' ? 1.2 : mode === 'suction' ? 1.6 : mode === 'electro' ? 1.1 : 1.3);

  const gr = ctx.createRadialGradient(mx, my, 0, mx, my, rad);
  gr.addColorStop(0, `rgba(${r},${g},${b},${mode === 'simple' ? 0.06 : 0.09})`);
  gr.addColorStop(0.5, `rgba(${r},${g},${b},0.03)`);
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr;
  ctx.beginPath();
  ctx.arc(mx, my, rad, 0, Math.PI * 2);
  ctx.fill();
}

/* ══════════════════════════════════════════════════
  MAIN LOOP
  ══════════════════════════════════════════════════ */
function loop() {
  drawBackdrop();
  drawGrid();
  drawCursorGlow();
  if (CONFIG.mode === 'suction') drawSuctionWaves();

  updateSnake();
  drawSnake();
  updatePingPong();
  drawPingPong();
  updateDrawLightnings();

  spawnSnow();
  spawnEmber();
  spawnAmbientOrb();
  spawnSimpleDust();
  spawnEarthAmbient();
  spawnElectroSpark();
  spawnBgSpark();

  if (pressing) {
    if (CONFIG.mode === 'fire') spawnFireP(mx, my);
    if (CONFIG.mode === 'earth' && Math.random() > 0.5) spawnEarthDust(mx, my);
    if (CONFIG.mode === 'suction' && Math.random() > 0.35) spawnModeP(mx, my, 'suction');
    if (CONFIG.mode === 'electro' && Math.random() > 0.5) spawnLightning(mx, my);
  }

  updateParts();
  drawParts();

  chars.forEach(c => { c.update(); c.draw(); });

  requestAnimationFrame(loop);
}

/* ══════════════════════════════════════════════════
  THEME APPLICATION & CUSTOM CURSORS
  ══════════════════════════════════════════════════ */
function hexRgb(hex) {
  const h = hex.replace('#', '');
  return `${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)}`;
}

function applyTheme(m) {
  const T = THEMES[m];
  document.body.style.background = T.bg;

  // Custom Cursor Rules:
  // - Snake: Canvas draws the viper head directly, so hide DOM #cur dot
  // - Ping Pong: Small white circle (8px)
  // - Simple: Sharp white square (10px, border-radius: 0)
  if (m === 'snake') {
    cur.style.opacity = '0';
  } else if (m === 'pingpong') {
    cur.style.opacity = '1';
    cur.style.width = '8px';
    cur.style.height = '8px';
    cur.style.background = '#ffffff';
    cur.style.borderRadius = '50%';
    cur.style.boxShadow = '0 0 10px rgba(255,255,255,0.85)';
  } else if (m === 'simple') {
    cur.style.opacity = '1';
    cur.style.width = '10px';
    cur.style.height = '10px';
    cur.style.background = '#ffffff';
    cur.style.borderRadius = '0px';
    cur.style.boxShadow = '0 0 12px rgba(255,255,255,0.75)';
  } else {
    cur.style.opacity = '1';
    const curSizes = { earth: '14px', electro: '10px', fire: '16px', suction: '14px', freeze: '13px' };
    cur.style.width = curSizes[m] || '13px';
    cur.style.height = curSizes[m] || '13px';
    cur.style.background = T.cursor;
    cur.style.borderRadius = '50%';
    cur.style.boxShadow = `0 0 16px ${T.cursor}, 0 0 32px ${T.cursorGlow}`;
  }

  // Re-style UI Nav texts
  const logoEl = document.getElementById('logo');
  logoEl.style.color = T.accent;
  logoEl.style.textShadow = `0 0 18px ${T.cursorGlow}`;

  document.querySelectorAll('.nav-sections a').forEach(a => {
    a.style.color = T.tSub;
    a.style.fontWeight = '400';
    a.style.textShadow = 'none';
  });
  const activeNav = document.querySelector('.nav-sections a.active');
  if (activeNav) {
    activeNav.style.color = T.accent;
    activeNav.style.fontWeight = '700';
    activeNav.style.textShadow = `0 0 12px ${T.cursorGlow}`;
  }

  document.getElementById('mode-label').textContent = T.label;
  document.getElementById('mode-label').style.color = T.accent;
  const hint = document.getElementById('hint-text');
  if (hint) { hint.textContent = T.hint; hint.style.color = T.tSub; }

  panelEl.style.background = T.panelBg;
  panelEl.style.border = `1px solid ${T.panelBorder}`;
  document.getElementById('panel-title').style.color = T.accent;
  document.querySelectorAll('.ctrl-label').forEach(l => l.style.color = T.tSub);
  document.querySelectorAll('.ctrl-val').forEach(v => v.style.color = T.accent);
  document.querySelectorAll('.ctrl-btn').forEach(b => {
    b.style.borderColor = T.panelBorder;
    b.style.color = T.tSub;
    b.style.background = 'rgba(255,255,255,0.02)';
  });
  document.querySelectorAll('.ctrl-btn.active').forEach(b => {
    b.style.borderColor = T.accent;
    b.style.color = T.accent;
    b.style.background = `rgba(${hexRgb(T.accent)}, 0.14)`;
  });
  document.querySelectorAll('input[type=range]').forEach(r => r.style.background = T.tDim);

  document.querySelectorAll('.mode-btn').forEach(b => {
    b.style.background = 'rgba(8, 10, 10, 0.72)';
    b.style.borderColor = T.panelBorder;
    b.style.color = T.tSub;
    b.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.45)';
  });
  const ab = document.getElementById('mb-' + m);
  if (ab) {
    ab.style.borderColor = T.accent;
    ab.style.color = T.accent;
    ab.style.background = `rgba(${hexRgb(T.accent)}, 0.14)`;
    ab.style.boxShadow = `0 0 20px rgba(${hexRgb(T.accent)}, 0.25)`;
  }

  const pt = document.getElementById('panel-toggle');
  pt.style.background = T.panelBg;
  pt.style.border = `1px solid ${T.panelBorder}`;
  pt.style.color = T.accent;

  let st = document.getElementById('dyn-style');
  if (!st) { st = document.createElement('style'); st.id = 'dyn-style'; document.head.appendChild(st); }
  st.textContent = `input[type=range]::-webkit-slider-thumb{background:${T.accent}!important;box-shadow:0 0 8px ${T.accent};}`;

  const ppg = document.getElementById('pp-score-group');
  if (ppg) ppg.style.display = m === 'pingpong' ? 'block' : 'none';
  const ppo = document.getElementById('pp-overlay');
  if (ppo) ppo.style.display = m === 'pingpong' ? 'flex' : 'none';
}

/* ══════════════════════════════════════════════════
  SET MODE & STATE RESET
  ══════════════════════════════════════════════════ */
const ALL_MODES = ['snake', 'earth', 'electro', 'pingpong', 'simple', 'fire', 'suction', 'freeze'];

function setMode(m) {
  if (CONFIG.mode === 'freeze' && m !== 'freeze') chars.forEach(c => { c.frozen = false; c.chill = 0; });
  if (CONFIG.mode === 'snake') snake.body = [];
  if (CONFIG.mode === 'earth') draggedChar = null;

  CONFIG.mode = m;
  sessionStorage.setItem('portfolio_mode', m);

  chars.forEach(c => {
    c.energy = 0; c.shock = 0; c.glowPulse = 0;
    c.dragging = false; c.glitchX = 0; c.glitchY = 0;
  });
  parts = [];
  bgSparks = [];

  ALL_MODES.forEach(id => {
    document.getElementById('btn-' + id)?.classList.toggle('active', id === m);
    document.getElementById('mb-' + id)?.classList.toggle('active', id === m);
  });

  if (m === 'pingpong') {
    initBall();
    ppScore = { user: 0, bot: 0 };
    updatePPScore();
  }
  applyTheme(m);
}

function loadText(key) {
  if (!TEXTS[key]) key = 'home';
  currentText = key;
  sessionStorage.setItem('portfolio_section', key);

  document.querySelectorAll('.nav-sections a[data-section]').forEach(a => {
    a.classList.toggle('active', a.getAttribute('data-section') === key);
  });
  applyTheme(CONFIG.mode);
  rebuildChars();
}

function resetAll() {
  chars.forEach(c => {
    c.x = c.ox + (Math.random() - 0.5) * W * 0.45;
    c.y = c.oy + (Math.random() - 0.5) * H * 0.45;
    c.vx = (Math.random() - 0.5) * 7;
    c.vy = (Math.random() - 0.5) * 7;
    c.heat = 0; c.energy = 0; c.chill = 0; c.frozen = false; c.shock = 0;
    c.glowPulse = 0; c.dragging = false; c.glitchX = 0; c.glitchY = 0;
  });
  parts = [];
  bgSparks = [];
  draggedChar = null;
  if (CONFIG.mode === 'snake') snake.body = [];
  if (CONFIG.mode === 'pingpong') { initBall(); ppScore = { user: 0, bot: 0 }; updatePPScore(); }
}

let panelVisible = true;
function togglePanel() {
  panelVisible = !panelVisible;
  panelEl.classList.toggle('hidden', !panelVisible);
  document.getElementById('panel-toggle').style.display = panelVisible ? 'none' : 'block';
}

document.addEventListener('keydown', e => {
  if (e.key === 'p' || e.key === 'P') togglePanel();
  if (e.key === 'r' || e.key === 'R') resetAll();
  if (e.key === '1') loadText('home');
  if (e.key === '2') loadText('about');
  if (e.key === '3') loadText('skills');
  if (e.key === '4') loadText('info');

  const map = { s: 'snake', e: 'earth', l: 'electro', n: 'pingpong', g: 'simple', f: 'fire', a: 'suction', z: 'freeze' };
  if (map[e.key.toLowerCase()]) setMode(map[e.key.toLowerCase()]);
});

/* ══════════════════════════════════════════════════
  INIT EXECUTION
  ══════════════════════════════════════════════════ */
document.body.insertAdjacentHTML('beforeend', `
<div id="pp-overlay">
  <div class="pp-scores">
    <span class="pp-score-num" id="pp-left-score">0</span>
    <span class="pp-divider">:</span>
    <span class="pp-score-num" id="pp-right-score">0</span>
  </div>
</div>
<div id="hint-text">move cursor — viper slithers & parts the typography</div>
`);

function initApp() {
  resize();
  initPanelPos();
  setMode(CONFIG.mode);
  loadText(currentText);
  loop();
}

if (document.fonts && document.fonts.load) {
  document.fonts.load("800 16px Syne")
    .then(() => document.fonts.ready)
    .then(initApp)
    .catch(error => {
      console.error('Unable to load the Syne font before initializing the canvas:', error);
      initApp();
    });
} else {
  window.addEventListener('load', initApp, { once: true });
}
