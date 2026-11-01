const T = {
  hu: {
    search: 'Keresés számra, címre, szerzőre, dallamra és szövegre', all: 'Minden kategória',
    number: 'Szám', title: 'Cím', author: 'Szerző', melody: 'Dallam', image: 'Kotta', pptx: 'PPTX', text: 'Szöveg',
    view: 'kép', download: 'pptx', read: 'szöveg', close: 'Bezárás', refrain: 'Refrén', count: (n, m) => `${n} / ${m} ének`,
    sortBy: 'Rendezés', pages: 'oldal', none: 'Nincs találat.',
  },
  en: {
    search: 'Search number, title, author, melody and text', all: 'All categories',
    number: 'No.', title: 'Title', author: 'Author', melody: 'Melody', image: 'Score', pptx: 'PPTX', text: 'Text',
    view: 'image', download: 'pptx', read: 'text', close: 'Close', refrain: 'Refrain', count: (n, m) => `${n} of ${m} songs`,
    sortBy: 'Sort by', pages: 'pages', none: 'No songs found.',
  },
};
const CATEGORY_EN = {
  'Dicséretek, könyörgések': 'Praise and prayer', 'Dicséret, hálaadás': 'Praise, thanksgiving', 'Könyörgés': 'Prayer',
  'Egyházi esztendő': 'Church year', 'Advent': 'Advent', 'Karácsony': 'Christmas', 'Ó - és Újév': 'Old and New Year',
  'Virágvasárnap': 'Palm Sunday', 'Nagypéntek': 'Good Friday', 'Húsvét': 'Easter', 'Mennybemenetel': 'Ascension', 'Pünkösd': 'Pentecost',
  'Egyház és Ige': 'Church and Word', 'Krisztus egyháza, közösség': 'Church of Christ, fellowship', 'Isten igéje': 'Word of God',
  'Keresztyén hit és élet': 'Christian faith and life', 'Hívogatás': 'Invitation', 'Isten utáni vágy': 'Longing for God',
  'Bűnbánat': 'Repentance', 'Megtérés, átadás': 'Conversion, surrender', 'Szabadulás, üdvbizonyosság': 'Deliverance, assurance',
  'Megszentelődés': 'Sanctification', 'Megújulás': 'Renewal', 'Bizalom, vigasztalás': 'Trust, comfort',
  'Munka, küzdelem Isten országáért': 'Work and struggle for God’s kingdom', 'Reggeli és esti énekek': 'Morning and evening songs',
  'Keresztyén reménység': 'Christian hope', 'Jézus várása': 'Awaiting Jesus', 'Örök élet': 'Eternal life', 'Temetési énekek': 'Funeral songs',
  'Liturgikus énekek': 'Liturgical songs', 'Keresztség': 'Baptism', 'Úrvacsora': 'Holy Communion', 'Mottó énekek': 'Motto songs',
  'Egyéb énekek': 'Other songs',
};
const COLS = ['number', 'title', 'author', 'melody'];
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(3, '0');
// Accent-free, lower-case: "o" finds ó ö ő, and typed accents match unaccented text.
const fold = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const stored = key => { try { return localStorage.getItem(key); } catch { return null; } };
const store = (key, v) => { try { localStorage.setItem(key, v); } catch {} };

let songs = [];
let lang = new URLSearchParams(location.search).get('lang') || stored('lang') || 'hu';
if (!T[lang]) lang = 'hu';
let sort = { col: 'number', dir: 1 };

const catLabel = c => lang === 'en' ? c.split(' / ').map(p => CATEGORY_EN[p] || p).join(' / ') : c;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function textOf(s) { return s.verses.flatMap(v => v.lines); }

function prepare(s) {
  s.key = fold([s.number, pad(s.number), s.title, s.author, s.melody, s.category, ...textOf(s)].join('\n'));
  s.lineKeys = textOf(s).map(fold);
}

function matches(s, terms, cat) {
  if (cat && s.category !== cat && !s.category.startsWith(cat + ' / ')) return false;
  return terms.every(t => s.key.includes(t));
}

function compare(a, b) {
  if (sort.col === 'number') return (a.number - b.number) * sort.dir;
  const x = a[sort.col], y = b[sort.col];
  if (!x !== !y) return x ? -1 : 1; // blanks last in both directions
  return (x.localeCompare(y, 'hu') * sort.dir) || a.number - b.number;
}

function highlight(text, terms) {
  // Folding can change length, so map matches back through per-character folding.
  const chars = [...text], map = []; let f = '';
  chars.forEach((c, i) => { const g = fold(c); for (let k = 0; k < g.length; k++) map.push(i); f += g; });
  const marks = new Array(chars.length).fill(false);
  for (const t of terms) {
    if (!t) continue;
    for (let i = f.indexOf(t); i >= 0; i = f.indexOf(t, i + 1))
      for (let k = i; k < i + t.length; k++) marks[map[k]] = true;
  }
  let out = '', on = false;
  chars.forEach((c, i) => {
    if (marks[i] !== on) { out += marks[i] ? '<mark>' : '</mark>'; on = marks[i]; }
    out += esc(c);
  });
  return on ? out + '</mark>' : out;
}

function row(s, terms) {
  const t = T[lang], id = 'D-' + pad(s.number);
  const hitIndex = terms.length ? s.lineKeys.findIndex(l => terms.some(x => l.includes(x))) : -1;
  const titleHit = terms.some(x => fold(s.title).includes(x));
  const hit = hitIndex >= 0 && !titleHit ? `<span class="hit">${highlight(textOf(s)[hitIndex], terms)}</span>` : '';
  return `<tr>
    <td class="num">${pad(s.number)}</td>
    <td class="title">${highlight(s.title, terms)}${hit}</td>
    <td class="author dim">${highlight(s.author, terms)}</td>
    <td class="melody dim">${highlight(s.melody, terms)}</td>
    <td class="links">${s.image ? `<a href="img/${id}.jpg" target="_blank" rel="noopener">${t.view}</a>` : ''}</td>
    <td class="links">${s.pptx ? `<a href="pptx/${id}.pptx" download>${t.download}</a>` : ''}</td>
    <td class="links">${s.verses.length ? `<a href="#${s.number}">${t.read}</a>` : ''}</td>
  </tr>`;
}

function render() {
  const terms = fold($('q').value).split(/\s+/).filter(Boolean);
  const cat = $('category').value;
  const list = songs.filter(s => matches(s, terms, cat)).sort(compare);
  $('rows').innerHTML = list.length ? list.map(s => row(s, terms)).join('') : `<tr><td colspan="7" class="dim">${T[lang].none}</td></tr>`;
  $('count').textContent = T[lang].count(list.length, songs.length);
  document.querySelectorAll('#head th[data-col]').forEach(th =>
    th.setAttribute('aria-sort', th.dataset.col === sort.col ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'));
  $('sort').value = `${sort.col}:${sort.dir}`;
}

function chrome() {
  const t = T[lang];
  document.documentElement.lang = lang;
  $('q').placeholder = t.search;
  $('q').setAttribute('aria-label', t.search);
  $('close').textContent = t.close;
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('head').innerHTML = COLS.map(c => `<th data-col="${c}"${c === 'number' ? ' class="num"' : ''}><button type="button">${t[c]}</button></th>`).join('')
    + `<th>${t.image}</th><th>${t.pptx}</th><th>${t.text}</th>`;
  $('sort').setAttribute('aria-label', t.sortBy);
  $('sort').innerHTML = COLS.flatMap(c => [1, -1].map(d =>
    `<option value="${c}:${d}">${t.sortBy}: ${t[c]} ${d > 0 ? '↑' : '↓'}</option>`)).join('');
  const cur = $('category').value;
  const cats = [...new Set(songs.flatMap(s => {
    if (!s.category) return [];
    const top = s.category.split(' / ')[0];
    return [top, s.category];
  }))].sort((a, b) => a.localeCompare(b, 'hu'));
  $('category').setAttribute('aria-label', t.all);
  $('category').innerHTML = `<option value="">${t.all}</option>` +
    cats.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}</option>`).join('');
  $('category').value = cur;
  render();
  if ($('text').open) openText();
}

function openText() {
  const s = songs.find(x => x.number === Number(location.hash.slice(1)));
  if (!s || !s.verses.length) { if ($('text').open) $('text').close(); return; }
  const t = T[lang];
  $('t-title').textContent = `${pad(s.number)}. ${s.title}`;
  const pages = s.pages.length ? `${s.pages.join('–')}. ${t.pages}` : '';
  $('t-meta').textContent = [s.author, s.melody, pages].filter(Boolean).join(' · ');
  $('t-body').innerHTML = s.verses.map(v => v.refrain
    ? `<p class="verse refrain"><b>${t.refrain}</b>\n${esc(v.lines.join('\n'))}</p>`
    : `<p class="verse"><b>${v.verse_number}.</b>\n${esc(v.lines.join('\n'))}</p>`).join('');
  $('t-body').lang = 'hu';
  if (!$('text').open) $('text').showModal();
}

$('q').addEventListener('input', render);
$('category').addEventListener('change', render);
$('sort').addEventListener('change', e => { const [c, d] = e.target.value.split(':'); sort = { col: c, dir: Number(d) }; render(); });
$('head').addEventListener('click', e => {
  const th = e.target.closest('th[data-col]');
  if (!th) return;
  sort = { col: th.dataset.col, dir: sort.col === th.dataset.col ? -sort.dir : 1 };
  render();
});
document.querySelector('.lang').addEventListener('click', e => {
  if (!e.target.dataset.lang) return;
  lang = e.target.dataset.lang; store('lang', lang); chrome();
});
const closeText = () => { history.replaceState(null, '', location.pathname + location.search); if ($('text').open) $('text').close(); };
$('close').addEventListener('click', closeText);
$('text').addEventListener('cancel', e => { e.preventDefault(); closeText(); });
$('text').addEventListener('click', e => { if (e.target === $('text')) closeText(); });
addEventListener('hashchange', openText);

fetch('songs.json').then(r => r.json()).then(data => {
  songs = data; songs.forEach(prepare); chrome(); openText();
});
