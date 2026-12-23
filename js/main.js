const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 700px)');
const nodes = [...document.querySelectorAll('[data-i]')];
const english = new Map(nodes.map((n) => [n, n.textContent]));
let lang = 'en';
let paused = calm;
let routes = [];

/* Languages */
function setLang(next) {
  lang = UI[next] ? next : 'en';
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = UI[lang].title;
  nodes.forEach((n) => { n.textContent = TEXT[lang]?.[n.dataset.i] ?? english.get(n); });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = `https://wa.me/21652107756?text=${encodeURIComponent(UI[lang].hello)}`;
  });
  drawPipeline();
  drawQuestions();
  labelButtons();
}

function labelButtons() {
  $('#pause').textContent = paused ? UI[lang].play : UI[lang].pause;
  $('#mask-btn').textContent = $('#mask').classList.contains('masked') ? UI[lang].show : UI[lang].mask;
  $('#copy').textContent = UI[lang].copy;
}

/* Pipeline: files travel through each step and come out as an answer */
function drawPipeline() {
  const [inputs, ...steps] = UI[lang].flow;
  const tall = narrow.matches;
  const W = tall ? 360 : 1100;
  const H = tall ? 630 : 300;
  const flip = (x) => (!tall && root.dir === 'rtl' ? W - x : x);
  const ins = inputs.map((name, i) => (tall
    ? { name, x: 47 + i * 88.6, y: 24, w: 82, h: 44 }
    : { name, x: flip(80), y: 42 + i * 72, w: 150, h: 48 }));
  const outs = steps.map(([name, tools], i) => (tall
    ? { name, tools, x: 180, y: 205 + i * 180, w: 230, h: 116 }
    : { name, tools, x: flip(420 + i * 285), y: 150, w: 200, h: 130 }));
  const stops = outs.map((o) => `L${o.x} ${o.y}`).join(' ');
  const path = (p) => {
    const a = outs[0];
    return tall
      ? `M${p.x} ${p.y} C${p.x} 110 ${a.x} 70 ${a.x} ${a.y} ${stops}`
      : `M${p.x} ${p.y} C${flip(280)} ${p.y} ${flip(230)} ${a.y} ${a.x} ${a.y} ${stops}`;
  };
  const box = (n, cls = '') => `<rect class="node ${cls}" x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="8"/>`;
  const dots = ins.flatMap((p, i) => [0, 1].map((k) => `<circle class="dot" r="5" >
    <animateMotion dur="7s" begin="${-(i * 0.9 + k * 3.5)}s" repeatCount="indefinite" path="${path(p)}"/></circle>`));
  $('#pipeline').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${UI[lang].alt}" direction="ltr">
    ${ins.map((p) => `<path class="wire" d="${path(p)}"/>`).join('')}
    ${calm ? '' : dots.join('')}
    <g id="burst"></g>
    ${ins.map((p) => `${box(p)}<text x="${p.x}" y="${p.y + 6}"${tall ? ' style="font-size:13px"' : ''}>${p.name}</text>`).join('')}
    ${outs.map((o, i) => {
      const c = i === outs.length - 1;
      return `${box(o, c ? 'last' : '')}<text class="${c ? 'on-sun' : ''}" style="font-size:22px" x="${o.x}" y="${o.y - 18}">${o.name}</text>
      ${o.tools.map((l, j) => `<text class="tools ${c ? 'on-sun' : ''}" x="${o.x}" y="${o.y + 12 + j * 21}">${l}</text>`).join('')}`;
    }).join('')}
  </svg>`;
  routes = ins.map(path);
  if (paused) $('#pipeline svg').pauseAnimations();
}
narrow.addEventListener('change', drawPipeline);

/* Questions: a burst of dots crosses the diagram, then the answer is written */
let asking = 0;
const wait = (ms) => new Promise((ok) => { setTimeout(ok, ms); });

function drawQuestions() {
  asking += 1;
  $('#ask').hidden = false;
  $('#answer').textContent = '';
  $('#questions').replaceChildren(...UI[lang].qa.map(([question, answer]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = question;
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => ask(b, answer);
    return b;
  }));
}

async function ask(button, answer) {
  asking += 1;
  const turn = asking;
  const out = $('#answer');
  document.querySelectorAll('#questions button').forEach((b) => b.setAttribute('aria-pressed', b === button));
  if (calm) { out.textContent = answer; return; }
  out.innerHTML = '<span class="thinking"><i></i><i></i><i></i></span>';
  burst();
  await wait(1300);
  if (turn !== asking) return;
  /* Screen readers get the whole answer at once; the typing is only visual */
  const full = document.createElement('span');
  full.className = 'heard';
  full.textContent = answer;
  const typed = document.createElement('span');
  typed.setAttribute('aria-hidden', 'true');
  out.replaceChildren(full, typed);
  const words = answer.split(' ');
  for (let i = 1; i <= words.length; i += 1) {
    if (turn !== asking) return;
    typed.textContent = words.slice(0, i).join(' ');
    await wait(55);
  }
}

function burst() {
  const layer = $('#burst');
  const paths = routes.map((d) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    return [p, p.getTotalLength()];
  });
  const dots = Array.from({ length: 28 }, (_, i) => {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('class', 'dot');
    c.setAttribute('r', 3 + (i % 3));
    layer.append(c);
    return { c, p: paths[i % paths.length], late: (i * 137) % 500, side: ((i * 53) % 17) - 8 };
  });
  const start = performance.now();
  const step = (t) => {
    let busy = false;
    dots.forEach(({ c, p: [path, length], late, side }) => {
      const k = Math.min(1, Math.max(0, (t - start - late) / 1100));
      if (k < 1) busy = true; else { c.remove(); return; }
      const at = path.getPointAtLength(length * k * k * (3 - 2 * k));
      c.setAttribute('cx', at.x);
      c.setAttribute('cy', at.y + side * Math.sin(k * Math.PI));
    });
    if (busy && layer.isConnected) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Name: scattered data points gather into letters, and move away from the pointer */
async function gatherName() {
  const h1 = $('#name');
  await document.fonts.load('600 80px "Readex Pro"');
  const box = h1.getBoundingClientRect();
  const hero = $('.hero').getBoundingClientRect();
  const style = getComputedStyle(h1);
  const scale = Math.min(2, devicePixelRatio || 1);
  const canvas = document.createElement('canvas');
  canvas.className = 'points';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = hero.width * scale;
  canvas.height = hero.height * scale;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  g.scale(scale, scale);

  /* Draw the name once, off screen, to know where the letters are */
  const range = document.createRange();
  range.selectNodeContents(h1);
  const text = range.getBoundingClientRect();
  const size = parseFloat(style.fontSize);
  g.font = `600 ${size}px "Readex Pro"`;
  if ('letterSpacing' in g) g.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
  g.textBaseline = 'alphabetic';
  const m = g.measureText(h1.textContent);
  const middle = text.top - hero.top + text.height / 2;
  const left = text.left - hero.left;
  const base = middle + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
  g.fillText(h1.textContent, left, base);
  const pixels = g.getImageData(0, 0, canvas.width, canvas.height).data;
  g.clearRect(0, 0, hero.width, hero.height);
  const gap = size > 80 ? 4 : 3;
  const dots = [];
  for (let y = Math.max(0, base - size); y < base + size * 0.35; y += gap) {
    for (let x = left; x < left + text.width + 4; x += gap) {
      if (pixels[(Math.round(y * scale) * canvas.width + Math.round(x * scale)) * 4 + 3] > 128) {
        const a = Math.random() * Math.PI * 2;
        const far = 120 + Math.random() * hero.width * 0.55;
        dots.push({ tx: x, ty: y, x: x + Math.cos(a) * far, y: y + Math.sin(a) * far * 0.6, vx: 0, vy: 0, late: Math.random() * 450, c: Math.random() });
      }
    }
  }
  if (!dots.length) return;
  $('.hero').prepend(canvas);
  h1.classList.add('dissolved');

  const mouse = { x: -999, y: -999, seen: -9999 };
  const start = performance.now();
  let running = false;
  const draw = (t) => {
    const age = t - start;
    const settled = age > 2300 && t - mouse.seen > 900;
    g.clearRect(0, 0, hero.width, hero.height);
    dots.forEach((d) => {
      if (age < d.late) { /* waiting */ } else {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const near = dx * dx + dy * dy;
        if (near < 4900 && near > 0) {
          const push = (1 - Math.sqrt(near) / 70) * 3.2 / Math.sqrt(near);
          d.vx += dx * push;
          d.vy += dy * push;
        }
        d.vx = (d.vx + (d.tx - d.x) * 0.028) * 0.8;
        d.vy = (d.vy + (d.ty - d.y) * 0.028) * 0.8;
        d.x += d.vx;
        d.y += d.vy;
      }
      g.fillStyle = d.c > 0.9 ? '#ffc857' : d.c > 0.6 ? '#2f7d6e' : '#1c2428';
      g.fillRect(d.x, d.y, gap - 0.8, gap - 0.8);
    });
    h1.classList.toggle('dissolved', !settled);
    canvas.classList.toggle('gone', settled);
    if (settled && t - mouse.seen > 1600) { running = false; return; }
    requestAnimationFrame(draw);
  };
  const run = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
  run();
  $('.hero').addEventListener('pointermove', (e) => {
    const now = $('.hero').getBoundingClientRect();
    mouse.x = e.clientX - now.left;
    mouse.y = e.clientY - now.top;
    const close = e.pointerType === 'mouse' && mouse.x > left - 40 && mouse.x < left + text.width + 40
      && mouse.y > base - size - 20 && mouse.y < base + 40;
    if (close) { mouse.seen = performance.now(); run(); } else { mouse.x = -999; }
  });
  stopName = () => { canvas.remove(); h1.classList.remove('dissolved'); dots.length = 0; stopName = () => {}; };
}
let stopName = () => {};

$('#pause').hidden = calm;
$('#pause').onclick = () => {
  paused = !paused;
  const svg = $('#pipeline svg');
  if (paused) svg.pauseAnimations(); else svg.unpauseAnimations();
  labelButtons();
};

/* Timeline: the current job always runs up to today */
const now = new Date();
const today = now.getFullYear() + now.getMonth() / 12 + now.getDate() / 365;
const last = Math.max(2027, now.getFullYear() + 1);
$('#time').style.setProperty('--max', last);
$('[data-live]').style.setProperty('--e', today.toFixed(2));
for (let y = 2019; y < last; y += 1) {
  const s = document.createElement('span');
  s.style.setProperty('--y', y);
  s.textContent = y;
  $('.scale').append(s);
}

/* Data Masker example */
const mask = $('#mask');
$('#mask-btn').hidden = false;
$('#mask-btn').onclick = () => { mask.classList.toggle('masked'); labelButtons(); };

/* Play each animation once, when it comes into view */
const once = (el, ratio, run) => new IntersectionObserver((seen, o) => {
  if (seen.some((s) => s.isIntersecting)) { o.disconnect(); run(); }
}, { threshold: ratio }).observe(el);
once($('#time'), 0.15, () => $('#time').classList.add('seen'));
once(mask, 0.7, () => setTimeout(() => {
  if (!mask.classList.contains('masked')) { mask.classList.add('masked'); labelButtons(); }
}, 900));

/* The WhatsApp bubble shows only when no other WhatsApp button is on screen */
const shown = new Set();
const watch = new IntersectionObserver((list) => {
  list.forEach((s) => (s.isIntersecting ? shown.add(s.target) : shown.delete(s.target)));
  $('#bubble').classList.toggle('away', shown.size > 0);
});
document.querySelectorAll('.btn[data-wa]').forEach((a) => watch.observe(a));

/* Copy the email address */
if (navigator.clipboard) {
  $('#copy').hidden = false;
  $('#copy').onclick = async () => {
    await navigator.clipboard.writeText('iheb.zaidi.med@gmail.com');
    $('#copy').textContent = UI[lang].copied;
    setTimeout(labelButtons, 2500);
  };
}

/* Contact form: sent through EmailJS, with the settings kept in Vercel */
$('#form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const button = form.querySelector('button');
  const status = $('#status');
  button.disabled = true;
  status.textContent = UI[lang].sending;
  try {
    const settings = await fetch('/api/config');
    if (!settings.ok) throw new Error('Contact form is not configured');
    const c = await settings.json();
    const sent = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: c.SERVICE_ID,
        template_id: c.TEMPLATE_ID,
        user_id: c.PUBLIC_KEY,
        template_params: Object.fromEntries(new FormData(form)),
      }),
    });
    if (!sent.ok) throw new Error(await sent.text());
    form.reset();
    status.textContent = UI[lang].sent;
  } catch (error) {
    console.error(error);
    status.textContent = UI[lang].failed;
  } finally {
    button.disabled = false;
  }
});

/* The language is kept in the address, so a link can be shared: ?lang=fr */
document.querySelectorAll('[data-lang]').forEach((b) => {
  b.onclick = () => {
    stopName();
    setLang(b.dataset.lang);
    const url = new URL(location);
    if (lang === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  };
});
setLang(new URLSearchParams(location.search).get('lang') || 'en');
if (!calm) gatherName();
addEventListener('resize', () => stopName());
