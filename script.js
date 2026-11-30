'use strict';

/* ---------- Configuração (editar aqui) ---------- */
const u = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const CONFIG = {
  whatsapp: '5511999999999',
  message: 'Olá! Vim pelo site e gostaria de um orçamento.',
  stats: { anos: 20, clientes: 10000, produtos: 5000 }, // valores fictícios
  img: {
    hero: u('1504307651254-35680f356dfd', 2200),
    obra: u('1541888946425-d81bb19240f5'),
    planta: u('1503387762-592deb58ef4e'),
    loja: u('1581092918056-0c4c3acd3789'),
    cimento: u('1589939705384-5185137a7f0f', 1000),
    pisos: u('1615971677499-5467cbab01c0'),
    tintas: u('1562259949-e8e7689d7828'),
    ferramentas: u('1572981779307-38b8cabb2407'),
    eletrica: u('1621905251189-08b45d6a269e', 1000),
    hidraulica: u('1585704032915-c3400ca199e7', 1000),
    ferragens: u('1586864387789-628af9feed72', 1000)
  }
};
const CATEGORIES = [
  { id: 'cimento', n: 'Cimento e argamassa', d: 'Sacos, argamassas e aditivos' },
  { id: 'pisos', n: 'Pisos e revestimentos', d: 'Porcelanatos, cerâmicas e rejuntes' },
  { id: 'tintas', n: 'Tintas', d: 'Acrílicas, esmaltes e acessórios' },
  { id: 'ferramentas', n: 'Ferramentas', d: 'Manuais e elétricas' },
  { id: 'eletrica', n: 'Elétrica', d: 'Fios, quadros e tomadas' },
  { id: 'hidraulica', n: 'Hidráulica', d: 'Tubos, conexões e metais' },
  { id: 'ferragens', n: 'Ferragens', d: 'Parafusos, fixadores e dobradiças' }
];
const PRODUCTS = [ // produtos e preços fictícios
  { n: 'Cimento CP II-E-32, 50 kg', c: 'cimento', d: 'Uso geral em fundações, lajes e alvenaria.', p: 'R$ 34,90' },
  { n: 'Argamassa AC-II, 20 kg', c: 'cimento', d: 'Assentamento de pisos e revestimentos internos e externos.', p: 'R$ 21,90' },
  { n: 'Porcelanato acetinado 60x60', c: 'pisos', d: 'Caixa com 2,16 m².', p: 'R$ 129,00' },
  { n: 'Tinta acrílica fosca, 18 L', c: 'tintas', d: 'Rendimento para áreas internas e externas.', p: 'R$ 289,00' },
  { n: 'Furadeira de impacto 650 W', c: 'ferramentas', d: 'Mandril de 13 mm e velocidade variável.', p: 'R$ 249,00' },
  { n: 'Fio flexível 2,5 mm, 100 m', c: 'eletrica', d: 'Isolação 750 V para instalações residenciais.', p: 'R$ 219,00' },
  { n: 'Tubo PVC soldável 25 mm', c: 'hidraulica', d: 'Barra de 6 m para água fria.', p: 'R$ 32,50' },
  { n: 'Kit de chaves Phillips e fenda', c: 'ferramentas', d: 'Seis peças com cabo emborrachado.', p: 'R$ 39,90' },
  { n: 'Parafuso para madeira, 200 un.', c: 'ferragens', d: 'Cabeça chata, aço zincado.', p: 'R$ 24,90' },
  { n: 'Revestimento cerâmico 33x57', c: 'pisos', d: 'Para paredes de áreas molhadas.', p: 'R$ 49,90' }
];

/* ---------- Utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const waLink = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t || CONFIG.message)}`;

/* ---------- Interface ---------- */
function initLoader() {
  const l = $('#loader');
  const done = () => { l.classList.add('off'); document.body.classList.add('ready'); };
  addEventListener('load', () => setTimeout(done, 250));
  setTimeout(done, 2500);
}

function initMenu() {
  const b = $('#burger'), n = $('#nav');
  const set = o => {
    n.classList.toggle('open', o);
    b.setAttribute('aria-expanded', o);
    b.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu', o);
  };
  b.addEventListener('click', () => set(!n.classList.contains('open')));
  n.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

function initHeader() {
  const h = $('#hdr');
  new IntersectionObserver(([e]) => h.classList.toggle('on', !e.isIntersecting)).observe($('#top'));
}

function initNav() {
  const links = $$('.nav a[href^="#"]');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const t = $(a.getAttribute('href')); if (t && t.tagName === 'SECTION') io.observe(t); });
}

function initWhatsApp() {
  $$('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
}

function initImages() {
  document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.classList.add('miss'); }, true);
  $$('[data-img]').forEach(i => { i.src = CONFIG.img[i.dataset.img] || ''; i.decoding = 'async'; });
}

/* ---------- Categorias e produtos ---------- */
function renderCategories() {
  $('#track').innerHTML = CATEGORIES.map(c =>
    `<article class="cp"><img data-img="${c.id}" alt=""><div class="ov"></div>
     <div class="ci"><h3>${c.n}</h3><p>${c.d}</p><a href="#produtos" data-cat="${c.id}">Ver produtos</a></div></article>`).join('');
  $('#track').addEventListener('click', e => {
    const a = e.target.closest('[data-cat]'); if (a) setFilter(a.dataset.cat);
  });
}

const SPANS = [7, 5, 4, 4, 4, 5, 7, 4, 4, 4];
function renderProducts(cat = 'todos') {
  const list = PRODUCTS.filter(p => cat === 'todos' || p.c === cat);
  const label = Object.fromEntries(CATEGORIES.map(c => [c.id, c.n]));
  $('#grid').innerHTML = list.map((p, i) => {
    const s = SPANS[i % SPANS.length];
    return `<article class="pc s${s}" style="--s:${s}"><div class="fr"><img src="${CONFIG.img[p.c]}" alt="${p.n}" loading="lazy" decoding="async"></div>
      <div class="pi"><small>${label[p.c]}</small><h3>${p.n}</h3><p>${p.d}</p>
      <div class="pr"><b>${p.p}</b><a class="btn btn-s" href="${waLink('Olá! Tenho interesse em: ' + p.n)}" target="_blank" rel="noopener">Ver produto</a></div></div></article>`;
  }).join('');
}

function setFilter(id) {
  $$('.f').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === id));
  renderProducts(id);
}

function initFilters() {
  const box = $('#filters');
  box.innerHTML = [{ id: 'todos', n: 'Todos' }, ...CATEGORIES].map(c =>
    `<button class="f" type="button" data-f="${c.id}" aria-pressed="${c.id === 'todos'}">${c.n}</button>`).join('');
  box.addEventListener('click', e => { const b = e.target.closest('.f'); if (b) setFilter(b.dataset.f); });
  renderProducts();
}

/* ---------- Números ---------- */
function initCounters() {
  const els = $$('[data-stat]');
  const fmt = n => Math.round(n).toLocaleString('pt-BR');
  els.forEach(el => { el.dataset.to = CONFIG.stats[el.dataset.stat]; el.textContent = reduced ? fmt(el.dataset.to) : '0'; });
  if (reduced) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const to = +e.target.dataset.to, t0 = performance.now(), dur = 1500;
    (function step(t) {
      const k = clamp((t - t0) / dur);
      e.target.textContent = fmt(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  els.forEach(el => io.observe(el));
}

/* ---------- Fundo por seção ---------- */
function initTheme() {
  const root = document.documentElement;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    root.style.setProperty('--bg', e.target.dataset.bg);
    root.style.setProperty('--fg', e.target.dataset.fg || '#0e0f10');
  }), { rootMargin: '-50% 0px -50% 0px' });
  $$('[data-bg]').forEach(s => io.observe(s));
}

/* ---------- Scroll: um único listener + rAF ---------- */
function initScroll() {
  if (reduced) return;
  const par = $$('[data-par]'), zoom = $$('[data-zoom]'), rev = $$('[data-reveal]'), cross = $$('[data-cross]');
  const pins = $$('[data-pin]').map(el => ({
    el, type: el.dataset.pin, bar: $('.bar i', el), track: $('.track', el), max: 0, idx: -1,
    steps: $$('.steps li', el), imgs: $$('.st-i .fr', el), fr: $('.cta-fr', el), txt: $('.cta-t', el)
  }));

  const measure = () => pins.forEach(p => { if (p.track) p.max = p.track.scrollWidth - innerWidth; });

  const doParallax = vh => par.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -300 || r.top > vh + 300) return;
    const d = r.top + r.height / 2 - vh / 2;
    el.style.transform = `translate3d(0,${(-d * el.dataset.par).toFixed(1)}px,0)`;
  });

  const doZoom = vh => zoom.forEach(el => {
    const r = el.closest('.fr').getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const p = clamp((vh - r.top) / (vh + r.height));
    el.style.transform = `scale(${(el.dataset.zoom === 'in' ? 1 + 0.22 * p : 1.22 - 0.22 * p).toFixed(3)})`;
  });

  const doReveal = vh => rev.forEach(el => {
    const r = el.getBoundingClientRect();
    const i = (1 - clamp((vh - r.top) / (vh * 0.8))) * 38;
    el.style.clipPath = `inset(${i.toFixed(1)}% ${(i * 0.5).toFixed(1)}% ${i.toFixed(1)}% ${(i * 0.5).toFixed(1)}%)`;
  });

  const doCross = vh => cross.forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    const p = clamp((vh - r.top) / (vh + r.height));
    el.style.transform = `translate3d(${((1 - 2 * p) * innerWidth * 0.35).toFixed(0)}px,0,0)`;
  });

  const doPins = vh => pins.forEach(p => {
    const r = p.el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const k = clamp(-r.top / (r.height - vh));
    if (p.bar) p.bar.style.transform = `scaleX(${k.toFixed(3)})`;
    if (p.type === 'h') p.track.style.transform = `translate3d(${(-k * p.max).toFixed(1)}px,0,0)`;
    if (p.type === 'story') {
      const n = p.steps.length, i = Math.min(n - 1, Math.floor(k * n));
      if (i !== p.idx) {
        p.idx = i;
        p.steps.forEach((s, j) => s.classList.toggle('on', j === i));
        p.imgs.forEach((s, j) => s.classList.toggle('on', j === i));
      }
      const img = p.imgs[i].firstElementChild;
      img.style.transform = `scale(${(1.12 - 0.12 * (k * n - i)).toFixed(3)})`;
    }
    if (p.type === 'cta') {
      const i = (1 - clamp(k * 1.5)) * 32;
      p.fr.style.clipPath = `inset(${i.toFixed(1)}% ${(i * 1.2).toFixed(1)}% ${i.toFixed(1)}% ${(i * 1.2).toFixed(1)}%)`;
      const o = clamp((k - 0.4) * 3);
      p.txt.style.opacity = o.toFixed(2);
      p.txt.style.transform = `translate3d(0,${((1 - o) * 40).toFixed(0)}px,0)`;
    }
  });

  let queued = false;
  const frame = () => {
    queued = false;
    const vh = innerHeight;
    doParallax(vh); doZoom(vh); doReveal(vh); doCross(vh); doPins(vh);
  };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };

  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { measure(); request(); });
  addEventListener('load', () => { measure(); request(); });
  measure(); request();
}

/* ---------- Início ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#yr').textContent = new Date().getFullYear();
  renderCategories();
  initFilters();
  initImages();
  initLoader();
  initMenu();
  initHeader();
  initNav();
  initWhatsApp();
  initCounters();
  initTheme();
  initScroll();
});
