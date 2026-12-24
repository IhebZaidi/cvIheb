const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 700px)');
const nodes = [...document.querySelectorAll('[data-i]')];
const english = new Map(nodes.map((n) => [n, n.textContent]));
let lang = 'en';
let paused = calm;
let routes = [];

/* Light and dark */
const themeButton = $('#theme');
themeButton.hidden = false;
function setTheme(next) {
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* storage is blocked: the choice lasts for this visit */ }
  readColours();
  labelButtons();
}
themeButton.onclick = () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  if (calm || !document.startViewTransition) { setTheme(next); return; }
  const b = themeButton.getBoundingClientRect();
  const x = b.left + b.width / 2;
  const y = b.top + b.height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(() => setTheme(next)).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
};

/* Moving background */
let colours = {};
const redraw = [];
function readColours() {
  const v = getComputedStyle(root);
  const get = (n) => v.getPropertyValue(n).trim();
  colours = {
    page: [get('--stream-a'), get('--stream-a'), get('--stream-b')],
    green: ['#184b43', '#1c544b', '#3a5a41'],
    wall: [get('--stream-c'), get('--stream-c'), get('--stream-a')],
  };
  redraw.forEach((f) => f());
}

function streams(host, palette, whole) {
  const canvas = document.createElement('canvas');
  canvas.className = whole ? 'streams whole' : 'streams';
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);
  const g = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let bars = [];
  let visible = false;
  let running = false;
  let before = 0;
  const draw = () => {
    g.clearRect(0, 0, w, h);
    bars.forEach((b) => {
      g.fillStyle = colours[palette][b.c];
      g.beginPath();
      g.roundRect(b.x, b.y, b.w, b.h, b.h / 2);
      g.fill();
    });
  };
  const step = (t) => {
    if (!visible || document.hidden) { running = false; return; }
    const dt = Math.min(50, t - before) / 1000;
    before = t;
    if (!paused) {
      bars.forEach((b) => {
        b.x += b.v * dt;
        if (b.x > w + 20) { b.x = -b.w - 20; b.y = Math.random() * h; }
      });
      draw();
    }
    requestAnimationFrame(step);
  };
  const start = () => {
    if (running || calm || !visible) return;
    running = true;
    before = performance.now();
    requestAnimationFrame(step);
  };
  const size = () => {
    const box = whole ? { width: innerWidth, height: innerHeight } : host.getBoundingClientRect();
    if (Math.round(box.width) === w && Math.abs(box.height - h) < 120) return;
    w = Math.round(box.width);
    h = Math.round(box.height);
    canvas.width = w;
    canvas.height = h;
    bars = Array.from({ length: Math.min(60, Math.round((w * h) / 26000)) }, () => {
      const near = Math.random();
      return { x: Math.random() * w, y: Math.random() * h, w: 30 + near * 130, h: 4 + near * 9, v: 10 + near * 38, c: Math.floor(Math.random() * 3) };
    });
    draw();
  };
  redraw.push(draw);
  new ResizeObserver(size).observe(whole ? root : host);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(canvas);
  document.addEventListener('visibilitychange', start);
}
readColours();
streams(document.body, 'page', true);
streams($('.hero'), 'green');
streams($('.flow'), 'wall');
streams($('.contact'), 'green');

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
  sayYears();
  drawPipeline();
  drawQuestions();
  drawRag();
  drawTry();
  drawMulti();
  drawShop();
  drawRide();
  drawSalon();
  labelButtons();
}

function labelButtons() {
  $('#pause').textContent = paused ? UI[lang].play : UI[lang].pause;
  $('#mask-btn').textContent = $('#mask').classList.contains('masked') ? UI[lang].show : UI[lang].mask;
  $('#copy').textContent = UI[lang].copy;
  const other = root.dataset.theme === 'dark' ? UI[lang].light : UI[lang].dark;
  themeButton.setAttribute('aria-label', other);
  themeButton.title = other;
}

/* Experience: 20 months of internships, plus full months in the job since November 2025 */
function sayYears() {
  const d = new Date();
  const months = 20 + (d.getFullYear() - 2025) * 12 + d.getMonth() - 10;
  const locale = lang === 'ar' ? 'ar-TN' : lang;
  const say = (n, unit) => new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'long' }).format(n);
  const parts = [[Math.floor(months / 12), 'year'], [months % 12, 'month']].filter(([n]) => n > 0);
  $('#years').textContent = new Intl.ListFormat(locale, { type: 'conjunction' }).format(parts.map(([n, u]) => say(n, u)));
}

/* Tools used at each step: id, name, logo file. Tools without an official logo get a plain drawing. */
const STEPS = [
  [['whisper', 'Whisper', 'openai'], ['blip', 'BLIP', 'salesforce'], ['tesseract', 'Tesseract'], ['ffmpeg', 'FFmpeg', 'ffmpeg'], ['llava', 'LLaVA', 'llava']],
  [['embeddings', 'Embeddings'], ['chroma', 'ChromaDB', 'chroma']],
  [['langchain', 'LangChain', 'langchain'], ['ollama', 'Ollama', 'ollama'], ['huggingface', 'Hugging Face', 'huggingface']],
];
const TOOLS = new Map(STEPS.flat().map((tool) => [tool[0], tool]));
const FILE_TOOLS = [[], ['whisper'], ['blip', 'tesseract'], ['ffmpeg', 'llava']];
const PLAIN = {
  page: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  tesseract: '<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4M8 9h8M12 9v7"/>',
  embeddings: '<circle cx="6" cy="7" r="2"/><circle cx="17" cy="5" r="2"/><circle cx="12" cy="13" r="2"/><circle cx="19" cy="17" r="2"/><circle cx="6" cy="19" r="2"/>',
};
const KINDS = [
  PLAIN.page,
  '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4"/>',
  '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
];

/* The same logo tile is used inside the diagram and in the cards */
function logo(id, x, y, size) {
  const file = TOOLS.get(id)?.[2];
  const pad = size * 0.18;
  const inner = size - pad * 2;
  return `<g transform="translate(${x} ${y})"><rect class="tile" width="${size}" height="${size}" rx="${size * 0.2}"/>${file
    ? `<image href="assets/logos/${file}.svg" x="${pad}" y="${pad}" width="${inner}" height="${inner}"/>`
    : `<g class="plain" transform="translate(${pad} ${pad}) scale(${inner / 24})">${PLAIN[id]}</g>`}</g>`;
}
const badge = (id) => `<svg class="badge" viewBox="-1 -1 46 46" aria-hidden="true">${logo(id, 0, 0, 44)}</svg>`;

/* Pipeline: files travel through each step and come out as an answer */
function drawPipeline() {
  const [inputs, ...names] = UI[lang].flow;
  const tall = narrow.matches;
  const W = tall ? 360 : 1100;
  const H = tall ? 760 : 330;
  const flip = (x) => (!tall && root.dir === 'rtl' ? W - x : x);
  const ins = inputs.map((name, i) => (tall
    ? { name, x: 46 + i * 89.3, y: 34, w: 84, h: 64 }
    : { name, x: flip(84), y: 45 + i * 80, w: 168, h: 54 }));
  const outs = names.map((name, i) => {
    const tools = STEPS[i];
    const grid = Math.min(3, tools.length);
    return tall
      ? { name, tools, grid, x: 180, y: [260, 475, 670][i], w: 310, h: [230, 150, 150][i] }
      : { name, tools, grid, x: flip([388, 683, 967][i]), y: 165, w: [264, 212, 264][i], h: [246, 152, 152][i] };
  });
  const stops = outs.map((o) => `L${o.x} ${o.y}`).join(' ');
  const path = (p) => {
    const a = outs[0];
    return tall
      ? `M${p.x} ${p.y} C${p.x} 125 ${a.x} 80 ${a.x} ${a.y} ${stops}`
      : `M${p.x} ${p.y} C${flip(262)} ${p.y} ${flip(212)} ${a.y} ${a.x} ${a.y} ${stops}`;
  };
  const box = (n, cls = '') => `<rect class="node ${cls}" x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="8"/>`;
  const dots = ins.flatMap((p, i) => [0, 1].map((k) => `<circle class="dot" data-file="${i}" r="5">
    <animateMotion dur="7s" begin="${-(i * 0.9 + k * 3.5)}s" repeatCount="indefinite" path="${path(p)}"/></circle>`));
  const input = (p, i) => {
    const iconX = tall ? p.x - 11 : flip(28) - 12;
    const iconY = tall ? p.y - 25 : p.y - 12;
    return `<g class="input" data-file="${i}">${box(p)}
      <g class="kind" transform="translate(${iconX} ${iconY})">${KINDS[i]}</g>
      <text x="${tall ? p.x : p.x + (root.dir === 'rtl' ? -17 : 17)}" y="${tall ? p.y + 22 : p.y + 6}"${tall ? ' style="font-size:13px"' : ''}>${p.name}</text></g>`;
  };
  const step = (o, i) => {
    const last = i === outs.length - 1;
    const top = o.y - o.h / 2;
    const cell = o.grid === 3 ? (tall ? 94 : 82) : o.w / 2 - 4;
    return `<g class="step" data-step="${i + 1}">${box(o, last ? 'last' : '')}
      <text class="${last ? 'on-sun' : ''}" style="font-size:21px" x="${o.x}" y="${top + 34}">${o.name}</text>
      ${o.tools.map(([id, label], k) => {
    const first = k - (k % o.grid);
    const inRow = Math.min(o.grid, o.tools.length - first);
    const cx = o.x + (k - first - (inRow - 1) / 2) * cell;
    const cy = top + 52 + Math.floor(k / o.grid) * 90;
    return `<g class="tool" data-tool="${id}">${logo(id, cx - 25, cy, 50)}<text class="tools ${last ? 'on-sun' : ''}" x="${cx}" y="${cy + 68}">${label}</text></g>`;
  }).join('')}</g>`;
  };
  $('#pipeline').innerHTML = `<svg viewBox="-2 0 ${W + 4} ${H}" role="img" aria-label="${UI[lang].alt}" direction="ltr">
    ${ins.map((p, i) => `<path class="wire" data-file="${i}" d="${path(p)}"/>`).join('')}
    ${calm ? '' : dots.join('')}
    <g id="burst"></g>
    ${ins.map(input).join('')}
    ${outs.map(step).join('')}
  </svg>`;
  routes = ins.map(path);
  document.querySelectorAll('#pipeline .input').forEach((n) => {
    n.onclick = () => $('#try-files').children[n.dataset.file].click();
  });
  if (paused) $('#pipeline svg').pauseAnimations();
  light(shownFile, shownStep);
}

/* Light up one file, the steps it has reached and the tools that read it */
let shownFile = -1;
let shownStep = 0;
function light(file, step) {
  shownFile = file;
  shownStep = step;
  const svg = $('#pipeline svg');
  svg.classList.toggle('focus', file >= 0);
  svg.querySelectorAll('[data-file]').forEach((n) => n.classList.toggle('on', Number(n.dataset.file) === file));
  svg.querySelectorAll('.step').forEach((n) => n.classList.toggle('on', Number(n.dataset.step) <= step));
  svg.querySelectorAll('[data-step="1"] .tool').forEach((n) => n.classList.toggle('off', file >= 0 && !FILE_TOOLS[file].includes(n.dataset.tool)));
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
  type(out, answer, () => turn === asking);
}

/* Screen readers get the whole answer at once; the typing is only visual */
async function type(out, answer, current) {
  const full = document.createElement('span');
  full.className = 'heard';
  full.textContent = answer;
  const typed = document.createElement('span');
  typed.setAttribute('aria-hidden', 'true');
  out.replaceChildren(full, typed);
  const words = answer.split(' ');
  for (let i = 1; i <= words.length; i += 1) {
    if (!current()) return;
    typed.textContent = words.slice(0, i).join(' ');
    await wait(55);
  }
}

/* CV example: read each passage, light up the useful ones, then answer */
let searching = 0;
const passages = [...document.querySelectorAll('#rag-paper p')];

function drawRag() {
  searching += 1;
  $('#rag-answer').textContent = '';
  passages.forEach((p) => p.classList.remove('found', 'reading'));
  $('#rag-questions').replaceChildren(...UI[lang].rag.map(([question, useful, answer]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = question;
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => search(b, useful, answer);
    return b;
  }));
}

async function search(button, useful, answer) {
  searching += 1;
  const turn = searching;
  const current = () => turn === searching;
  const out = $('#rag-answer');
  document.querySelectorAll('#rag-questions button').forEach((b) => b.setAttribute('aria-pressed', b === button));
  passages.forEach((p) => p.classList.remove('found', 'reading'));
  if (calm) {
    useful.forEach((i) => passages[i].classList.add('found'));
    out.textContent = answer;
    return;
  }
  out.innerHTML = '<span class="thinking"><i></i><i></i><i></i></span>';
  for (let i = 0; i < passages.length; i += 1) {
    passages[i].classList.add('reading');
    await wait(260);
    if (!current()) return;
    passages[i].classList.remove('reading');
    if (useful.includes(i)) passages[i].classList.add('found');
  }
  await wait(350);
  if (current()) type(out, answer, current);
}

/* A row of buttons where one can be chosen */
function chips(host, labels, pick) {
  const all = labels.map((label, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      all.forEach((x) => x.setAttribute('aria-pressed', x === b));
      pick(i, label);
    };
    return b;
  });
  host.replaceChildren(...all);
  return all;
}

/* Multimodal RAG: one small picture for each kind of file */
let multi = 0;
function filePicture(kind) {
  const wave = Array.from({ length: 34 }, (_, i) => {
    const h = 14 + Math.abs(Math.sin(i * 1.3) * 46) + (i % 5) * 5;
    return `<path class="draw" pathLength="1" style="--d:${(i * 0.02).toFixed(2)}s" d="M${40 + i * 12} ${70 - h / 2}v${h}" stroke="${i > 14 && i < 21 ? '#ffc857' : '#fff'}"/>`;
  }).join('');
  return [
    `<rect x="130" y="14" width="220" height="120" rx="6" fill="#fff"/><g stroke="#a3abaf" stroke-width="7" stroke-linecap="round"><path d="M150 36h150M150 54h176M150 108h160"/></g><rect class="pop" style="--d:.5s" x="142" y="67" width="196" height="28" rx="4" fill="#ffc857"/><text x="240" y="87" text-anchor="middle" font-size="16" font-weight="600" fill="#1c2428">${UI[lang].clause}</text>`,
    `<g stroke-width="6" stroke-linecap="round">${wave}</g><text x="246" y="138" text-anchor="middle" font-size="15" fill="#fff">2:14</text>`,
    `<rect x="110" y="12" width="260" height="124" rx="8" fill="#6da699"/><path d="M180 12v26M300 12v26" stroke="#1c2428" stroke-width="4"/><rect x="140" y="38" width="200" height="62" rx="6" fill="#fff"/><text x="240" y="76" text-anchor="middle" font-size="19" font-weight="600" fill="#1c2428">${UI[lang].sign}</text><rect class="draw" pathLength="1" style="--d:.4s" x="132" y="30" width="216" height="78" rx="6" fill="none" stroke="#ffc857" stroke-width="5"/>`,
    `<rect x="110" y="8" width="260" height="104" rx="8" fill="#6da699"/><rect x="170" y="44" width="140" height="68" fill="#1c2428"/><circle class="pop" style="--d:.5s" cx="240" cy="34" r="13" fill="#e5484d"/><circle cx="205" cy="80" r="17" fill="#fff"/><circle cx="275" cy="80" r="17" fill="#fff"/><path d="M110 130h260" stroke="#6da699" stroke-width="6" stroke-linecap="round"/><path class="draw" pathLength="1" d="M110 130h150" stroke="#ffc857" stroke-width="6" stroke-linecap="round"/><circle class="pop" style="--d:.8s" cx="260" cy="130" r="8" fill="#ffc857"/><text x="292" y="126" font-size="13" fill="#fff">1:37</text>`,
  ][kind];
}

function drawMulti() {
  multi += 1;
  $('#mm-view').innerHTML = '';
  $('#mm-question').textContent = '';
  $('#mm-answer').textContent = '';
  chips($('#mm-files'), UI[lang].mm.map(([name]) => name), async (i) => {
    multi += 1;
    const turn = multi;
    const [, source, question, answer] = UI[lang].mm[i];
    $('#mm-view').innerHTML = `<svg class="viz" viewBox="0 0 480 148" direction="ltr" aria-hidden="true">${filePicture(i)}</svg>`;
    const view = $('#mm-view svg');
    view.getBoundingClientRect();
    view.classList.add('seen');
    $('#mm-question').textContent = question;
    const out = $('#mm-answer');
    const text = document.createElement('p');
    const from = document.createElement('p');
    from.className = 'from';
    from.textContent = `${UI[lang].found} ${source}`;
    if (calm) { text.textContent = answer; out.replaceChildren(text, from); return; }
    out.innerHTML = '<span class="thinking"><i></i><i></i><i></i></span>';
    await wait(1300);
    if (turn !== multi) return;
    out.replaceChildren(text);
    await type(text, answer, () => turn === multi);
    if (turn === multi) out.append(from);
  });
}

/* One worked example per type of file: the file, what is read, the search, the answer */
let trying = 0;
const CROP = ['120 4 240 140', '30 0 430 148', '100 4 280 140', '0 0 284 120'];
const SPOTS = [[[46, 96], [150, 48], [204, 118]], [[52, 40], [128, 100], [206, 58]], [[82, 52], [190, 104]], [[44, 60], [156, 88], [208, 30]]];

/* The video example: three images taken from the film, the useful one is framed */
function filmStrip() {
  const frame = (i, time, lamp, open) => `<g class="pop" style="--d:${i * 0.25}s"><g transform="translate(${8 + i * 92} 16)">
    <rect width="84" height="72" rx="5" fill="#6da699"/><rect x="18" y="32" width="48" height="40" fill="#1c2428"/>
    <circle cx="42" cy="${open ? 14 : 24}" r="7" fill="${lamp}"/>${open ? '<path d="M18 32L58 18" stroke="#1c2428" stroke-width="5" stroke-linecap="round"/>' : ''}
    <circle cx="31" cy="52" r="6" fill="#fff"/><circle cx="53" cy="52" r="6" fill="#fff"/>
    <text x="42" y="92" text-anchor="middle" font-size="14" fill="#fff">${time}</text></g></g>`;
  return `${frame(0, '1:20', '#bfe3d6')}${frame(1, '1:37', '#e5484d')}${frame(2, '1:52', '#e5484d', true)}
    <rect class="draw" pathLength="1" style="--d:.9s" x="96" y="12" width="92" height="80" rx="7" stroke="#ffc857" stroke-width="4"/>`;
}

function searchMap(file, hit, count) {
  const points = SPOTS[file].slice(0, count);
  const [x, y] = points[hit];
  const q = [x - 34, y + (y > 75 ? -26 : 28)];
  return `<svg class="viz near" viewBox="0 0 240 150" direction="ltr" aria-hidden="true">
    <g stroke="#2c5b53"><path d="M0 37.500H240M0 75H240M0 112.500H240M60 0V150M120 0V150M180 0V150"/></g>
    <path class="draw" pathLength="1" style="--d:.5s" d="M${q[0]} ${q[1]}L${x} ${y}" stroke="#ffc857" stroke-width="3"/>
    ${points.map(([a, b], i) => `<g class="pop" style="--d:${i * 0.12}s"><circle cx="${a}" cy="${b}" r="14" fill="${i === hit ? '#ffc857' : '#6da699'}"/><text x="${a}" y="${b + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="#1c2428">${i + 1}</text></g>`).join('')}
    <g class="pop" style="--d:.4s"><circle cx="${q[0]}" cy="${q[1]}" r="12" fill="#fff"/><text x="${q[0]}" y="${q[1] + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="#1c2428">?</text></g>
  </svg>`;
}

/* The recording is read aloud by a voice of the visitor's own device, when it has one */
const speech = window.speechSynthesis;
const voice = () => speech?.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang));
function hush() {
  speech?.cancel();
  document.querySelectorAll('#trace .heard-now').forEach((n) => n.classList.remove('heard-now'));
  const b = $('#listen');
  if (b) { b.textContent = UI[lang].run.listen; b.dataset.on = ''; }
}
function listen() {
  const b = $('#listen');
  if (b.dataset.on) { hush(); return; }
  b.dataset.on = 'yes';
  b.textContent = UI[lang].run.stop;
  const lines = [...document.querySelectorAll('#trace .passages li')];
  UI[lang].run.runs[1].forEach(([, , words], i, all) => {
    const u = new SpeechSynthesisUtterance(words);
    u.voice = voice();
    u.lang = u.voice.lang;
    u.onstart = () => lines.forEach((n, k) => n.classList.toggle('heard-now', k === i));
    if (i === all.length - 1) u.onend = () => { if (b.isConnected) hush(); };
    speech.speak(u);
  });
}
function offerVoice() {
  const b = $('#listen');
  if (b) b.hidden = !voice();
}
speech?.addEventListener?.('voiceschanged', offerVoice);

function drawTry() {
  trying += 1;
  const again = shownFile;
  hush();
  $('#try').hidden = false;
  $('#try-question').textContent = '';
  $('#trace').replaceChildren();
  light(-1, 0);
  chips($('#try-files'), UI[lang].flow[0], tryFile).forEach((b, i) => {
    b.insertAdjacentHTML('afterbegin', `<svg class="kind" viewBox="0 0 24 24" aria-hidden="true">${KINDS[i]}</svg>`);
  });
  if (again >= 0) $('#try-files').children[again].click();
}

async function tryFile(file) {
  trying += 1;
  const turn = trying;
  const current = () => turn === trying;
  hush();
  const { run, flow, mm, found } = UI[lang];
  const [, source, question, answer] = mm[file];
  const passages = run.runs[file];
  const hit = file === 2 ? 0 : 1;
  const used = [...new Set(passages.map(([tool]) => tool))];
  const job = { tesseract: run.reads, blip: run.sees, llava: run.frames, ffmpeg: run.cut };
  const who = (id) => `<span class="by-tool">${badge(id)}<span><bdi>${id === 'page' ? run.page : TOOLS.get(id)[1]}</bdi>${job[id] ? `<small>${job[id]}</small>` : ''}</span></span>`;
  const line = ([, time, words]) => `<li><span>${time ? `<bdi class="when">${time}</bdi> ` : ''}${words}</span></li>`;
  const read = used.length > 1
    ? passages.map((p, i) => `${who(p[0])}<ol class="passages" start="${i + 1}" style="--from:${i}">${line(p)}</ol>`).join('')
    : `${who(used[0])}<ol class="passages">${passages.map(line).join('')}</ol>`;
  $('#try-question').textContent = question;
  $('#trace').innerHTML = `
    <li><h4>${run.file}</h4><div class="body"><svg class="viz${file === 1 ? ' wave' : ''}" viewBox="${CROP[file]}" direction="ltr" aria-hidden="true">${file === 3 ? filmStrip() : filePicture(file)}</svg>
      <p class="from">${source}</p>${file === 3 ? who('ffmpeg') : ''}${file === 1 ? `<button type="button" class="quiet" id="listen" hidden>${run.listen}</button>` : ''}</div></li>
    <li><h4>${flow[1]}</h4><div class="body">${read}</div></li>
    <li><h4>${flow[2]}</h4><div class="body">${who('chroma')}${searchMap(file, hit, passages.length)}<p class="from">${run.near.replace('{n}', hit + 1)}</p></div></li>
    <li class="end"><h4>${flow[3]}</h4><div class="body">${who('langchain')}<div class="said" aria-live="polite"></div><p class="from">${found} ${source}</p></div></li>`;
  if (file === 1) { $('#listen').onclick = listen; offerVoice(); }
  const cards = [...$('#trace').children];
  const said = $('#trace .said');
  const reach = (i) => {
    light(file, i);
    cards[i].classList.add('on');
    cards[i].querySelectorAll('.viz').forEach((v) => { v.getBoundingClientRect(); v.classList.add('seen'); });
    if (i === 2) document.querySelectorAll('#trace .passages li')[hit].classList.add('found');
  };
  if (calm) { cards.forEach((c, i) => reach(i)); said.textContent = answer; return; }
  burst(file, 3600);
  for (let i = 0; i < 4; i += 1) {
    reach(i);
    if (i < 3) await wait([1000, 1500, 1500][i]);
    if (!current()) return;
  }
  type(said, answer, current);
}

/* Online shop: recordings, in French for French visitors and in English otherwise */
const videos = ['shop', 'assistant', 'admin', 'driver'];
function drawShop() {
  const video = $('#sh-video');
  const show = (i) => {
    video.pause();
    video.poster = `assets/video/${videos[i]}.jpg`;
    video.src = `assets/video/${videos[i]}-${lang === 'fr' ? 'fr' : 'en'}.mp4`;
    video.setAttribute('aria-label', UI[lang].shop[i]);
  };
  const tabs = chips($('#sh-tabs'), UI[lang].shop, (i) => { show(i); video.play().catch(() => {}); });
  tabs[0].setAttribute('aria-pressed', 'true');
  show(0);
}

/* Travioo: the car reaches the client, then drives to the airport */
let ride = 0;
function drawRide() {
  ride += 1;
  const [ready, looking, found, here, going, done] = UI[lang].ride;
  const status = $('#tv-status');
  const button = $('#tv-go');
  const car = $('#tv-car');
  const place = (path, k) => {
    const length = path.getTotalLength();
    const p = path.getPointAtLength(length * k);
    const q = path.getPointAtLength(Math.min(length, length * k + 2));
    const o = path.getPointAtLength(Math.max(0, length * k - 2));
    car.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${(Math.atan2(q.y - o.y, q.x - o.x) * 180) / Math.PI})`);
  };
  const drive = (path, ms, turn) => new Promise((ok) => {
    const start = performance.now();
    const step = (t) => {
      const k = Math.min(1, Math.max(0, (t - start) / ms));
      if (turn !== ride) { ok(); return; }
      place(path, k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k));
      if (k < 1) requestAnimationFrame(step); else ok();
    };
    requestAnimationFrame(step);
  });
  place($('#tv-near'), 0);
  status.textContent = ready;
  button.hidden = false;
  button.disabled = false;
  button.textContent = UI[lang].book;
  button.onclick = async () => {
    ride += 1;
    const turn = ride;
    const say = (text) => { if (turn === ride) status.textContent = text; };
    button.disabled = true;
    place($('#tv-near'), 0);
    say(looking);
    await wait(1200);
    say(found);
    if (calm) { if (turn === ride) place($('#tv-near'), 1); await wait(1500); } else await drive($('#tv-near'), 3200, turn);
    say(here);
    await wait(1400);
    say(going);
    if (calm) { if (turn === ride) place($('#tv-far'), 1); await wait(1500); } else await drive($('#tv-far'), 3800, turn);
    say(done);
    if (turn === ride) {
      button.textContent = UI[lang].again;
      button.disabled = false;
    }
  };
}

/* Re-Glow: a service and a time make an appointment */
function drawSalon() {
  let service = '';
  let time = '';
  const ticket = $('#rg-ticket');
  const update = () => {
    if (service && time) ticket.textContent = UI[lang].booked.replace('{s}', service).replace('{h}', time);
    else ticket.textContent = service ? UI[lang].pickTime : UI[lang].pick;
  };
  chips($('#rg-services'), UI[lang].services, (i, label) => { service = label; update(); });
  chips($('#rg-times'), ['10:00', '11:30', '14:00', '16:30'], (i, label) => { time = label; update(); });
  update();
}

function burst(only, time = 1100) {
  const layer = $('#burst');
  const paths = routes.filter((_, i) => only === undefined || i === only).map((d) => {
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
      const k = Math.min(1, Math.max(0, (t - start - late) / time));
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
  $('.hero .wrap').before(canvas);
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
      g.fillStyle = d.c > 0.85 ? '#ffc857' : d.c > 0.6 ? '#6da699' : '#ffffff';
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
  root.classList.toggle('paused', paused);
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
once($('#try'), 0.3, () => {
  if (!document.querySelector('#try-files [aria-pressed=true]')) $('#try-files button').click();
});
once($('#ask'), 0.5, () => {
  if (!document.querySelector('#questions [aria-pressed=true]')) $('#questions button').click();
});
once($('#rag'), 0.6, () => {
  if (!document.querySelector('#rag-questions [aria-pressed=true]')) $('#rag-questions button').click();
});
once($('#mm'), 0.6, () => {
  if (!document.querySelector('#mm-files [aria-pressed=true]')) $('#mm-files button').click();
});
once($('#time'), 0.15, () => $('#time').classList.add('seen'));
document.querySelectorAll('.viz').forEach((v) => {
  once(v, 0.4, () => v.classList.add('seen'));
  v.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || calm) return;
    v.classList.remove('seen');
    v.getBoundingClientRect();
    v.classList.add('seen');
  });
});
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

/* Contact form: sent to my inbox by Web3Forms. This key is public by design:
   it can only send messages to my own address. */
const FORM_KEY = 'ce3f034b-ee37-430b-a301-96b8c0033983';
$('#form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const button = form.querySelector('button');
  const status = $('#status');
  const data = new FormData(form);
  data.append('access_key', FORM_KEY);
  /* The inbox shows who wrote and why, before the email is opened */
  const subject = data.get('subject').trim() || 'Contact';
  data.set('subject', `Portfolio : ${subject} (${data.get('name').trim()})`);
  data.append('from_name', 'Portfolio Iheb Zaidi');
  data.append('Langue du visiteur', { en: 'Anglais', fr: 'Français', ar: 'Arabe' }[lang]);
  button.disabled = true;
  status.textContent = UI[lang].sending;
  try {
    const answer = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
    const result = await answer.json();
    if (!answer.ok || !result.success) throw new Error(result.message);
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
