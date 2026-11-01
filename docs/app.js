const T = {
  hu: {
    search: 'Keresés számra, címre, szerzőre, dallamra és szövegre', all: 'Minden kategória',
    catSearch: 'Kategória keresése', clear: 'Törlés', picked: n => `${n} kategória`,
    number: 'Szám', title: 'Cím', author: 'Szerző', melody: 'Dallam', image: 'Kotta', pptx: 'PPTX', text: 'Szöveg',
    view: 'kép', download: 'pptx', read: 'szöveg', close: 'Bezárás', refrain: 'Refrén', count: (n, m) => `${n} / ${m} ének`,
    sortBy: 'Rendezés', pages: 'oldal', none: 'Nincs találat.', site: 'Egyházi énekek', books: 'Énekeskönyv', allBooks: 'Összes',
    noFiles: 'Ehhez az énekeskönyvhöz még nincs kotta.', missing: 'nincs',
  },
  en: {
    search: 'Search number, title, author, melody and text', all: 'All categories',
    catSearch: 'Search categories', clear: 'Clear', picked: n => `${n} categories`,
    number: 'No.', title: 'Title', author: 'Author', melody: 'Melody', image: 'Score', pptx: 'PPTX', text: 'Text',
    view: 'image', download: 'pptx', read: 'text', close: 'Close', refrain: 'Refrain', count: (n, m) => `${n} of ${m} songs`,
    sortBy: 'Sort by', pages: 'pages', none: 'No songs found.', site: 'Church songs', books: 'Hymnal', allBooks: 'All',
    noFiles: 'No scores for this hymnal yet.', missing: 'none',
  },
};
const CATEGORY_EN = {
  'A teremtett világ és gondviselés': 'The created world and providence',
  'Alkalmi és nemzeti énekek': 'Occasional and national songs',
  'Anyaszentegyház és közösség': 'Holy Church and fellowship',
  'Asztali áldás és napközben': 'Table blessing and daytime',
  'Bibliaórai és ifjúsági énekek': 'Bible study and youth songs',
  'Böjt és nagyhét': 'Lent and Holy Week',
  'Bűnbánat és megtérés': 'Repentance and conversion',
  'Család és házasság': 'Family and marriage',
  'Dicsőítés és hálaadás': 'Praise and thanksgiving',
  'Elmúlás és temetés': 'Death and funeral',
  'Hitvallás és bizonyságtétel': 'Creed and testimony',
  'Hívogatás és evangélium': 'Gospel invitation',
  'Ifjúsági és bibliaórai énekek': 'Youth and Bible study songs',
  'Imádság és könyörgés': 'Prayer and supplication',
  'Istentisztelet és egyház': 'Worship and Church',
  'Jézus visszajövetele': 'Return of Jesus',
  'Keresztség és bemerítés': 'Baptism',
  'Konfirmáció és elköteleződés': 'Confirmation and commitment',
  'Krisztus követése és megszentelődés': 'Following Christ and sanctification',
  'Nemzeti énekek és haza': 'National songs and homeland',
  'Szolgálat és misszió': 'Ministry and mission',
  'Záróénekek és áldás': 'Closing hymns and blessing',
  'Óév és Újév': 'Old and New Year',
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
  'Egyéb énekek': 'Other songs', 'Bibliakör': 'Bible circle', 'Reggel': 'Morning', 'Főénekek': 'Main hymns', 'Zsoltárok': 'Psalms',
  'Hitvallás': 'Confession of faith', 'Bizalom Istenben': 'Trust in God', 'Hitvallás, hála': 'Confession of faith, thanks',
  'Könyörgések, fohászkodások': 'Prayers, supplications', 'Imádság': 'Prayer', 'Vízkereszt': 'Epiphany', 'Napközben': 'During the day',
  'Böjt': 'Lent', 'Zsoltárdicséretek': 'Psalm hymns', 'Óév, Újév': 'Old and New Year', 'Keresztyén élet': 'Christian life', 'Este': 'Evening',
  'Áldás': 'Blessing', 'Záróénekek': 'Closing hymns', 'Nagyhét': 'Holy Week', 'Szentírás': 'Scripture', 'Kezdőénekek': 'Opening hymns',
  'Anyaszentegyház': 'Mother Church', 'Egyéb': 'Other', 'Szentháromság': 'Trinity',
  'A Fiú megváltó munkája': 'The Son’s work of redemption', 'A Szentháromság dicsérete': 'Praise of the Trinity', 'A Szentlélek megszentelő munkája': 'The Holy Spirit’s sanctifying work', 'A gyülekezet közössége': 'Fellowship of the congregation', 'A gyülekezet és a szolgálat': 'The congregation and ministry', 'A hívő ember élete': 'The believer’s life', 'A teremtett világ': 'The created world', 'Advent és Karácsony': 'Advent and Christmas', 'Aratási hálaadás': 'Harvest thanksgiving', 'Asztali áldások és hálaadás': 'Table blessings and thanksgiving', 'Az Atya világteremtő munkája': 'The Father’s work of creation', 'Az Atya, Fiú, Szentlélek dicsőítése': 'Praise of Father, Son and Holy Spirit', 'Az elbukott ember megmentése': 'Saving fallen humanity', 'Az Úr napja és az istentisztelet': 'The Lord’s Day and worship', 'Az Úr szava, Isten igéje': 'The Lord’s voice, the Word of God', 'Az örök élet reménysége': 'Hope of eternal life', 'Bemerítés': 'Baptism by immersion', 'Bevezető zsoltárok': 'Introductory psalms', 'Bibliaórai énekek': 'Bible study songs', 'Bizalom és reménység': 'Trust and hope', 'Bizalom és vigasztalás': 'Trust and comfort', 'Böjt, nagyhét': 'Lent, Holy Week', 'Böjt, nagyhét, passió': 'Lent, Holy Week, Passion', 'Bűnbánat, bizalom, imádság': 'Repentance, trust, prayer', 'Bűnbánat, megtérés, hit': 'Repentance, conversion, faith', 'Bűnbánati zsoltárok': 'Penitential psalms', 'Confirma': 'Confirma', 'Családi élet': 'Family life', 'Dicséretek': 'Hymns of praise', 'Dicsőítés és magasztalás': 'Praise and exaltation', 'Egyház, haza és reformáció': 'Church, homeland and Reformation', 'Egyház, ige, szentségek': 'Church, Word, sacraments', 'Egyház, reformáció': 'Church, Reformation', 'Egyházi szolgálat': 'Church ministry', 'Egyéb ünnepek': 'Other feasts', 'Elhívás és tanítványság': 'Calling and discipleship', 'Elmúlás, temetés': 'Death, funeral', 'Esti énekek és megmaradás': 'Evening songs and preservation', 'Fohászkodások és istentiszteleti kezdőénekek': 'Supplications and opening hymns', 'Föltámadása (Húsvét)': 'His resurrection (Easter)', 'Genfi zsoltárok': 'Genevan psalms', 'Gyermekbemutatás': 'Presentation of children', 'Gyülekezeti énekek': 'Congregational songs', 'Hazaszeretet': 'Love of country', 'Hitünk alapjai, káté és hitvallás': 'Foundations of faith, catechism and creed', 'Hálaadás és öröm': 'Thanksgiving and joy', 'Házasság, család, ifjúság': 'Marriage, family, youth', 'Házasságkötés és család': 'Marriage and family', 'Húsvét és megváltás': 'Easter and redemption', 'Imádság és elcsendesedés': 'Prayer and stillness', 'Isten gondviselése és jósága': 'God’s providence and goodness', 'Isten imádása': 'Worship of God', 'Istentisztelet': 'Worship', 'Istentisztelet, Isten igéje': 'Worship, Word of God', 'Jézus Krisztus dicsőítése és imádása': 'Praise and worship of Jesus Christ', 'Jézus Krisztus személye és váltsága': 'The person and redemption of Jesus Christ', 'Jézus-énekek': 'Songs of Jesus', 'Kegyelem és megtérés': 'Grace and conversion', 'Keresztyén felelősség, küldetés': 'Christian responsibility, mission', 'Keresztyén hit': 'Christian faith', 'Kezdő énekversek': 'Opening verses', 'Konfirmáció': 'Confirmation', 'Krisztus visszajövetele': 'Christ’s return', 'Könyörgések': 'Prayers', 'Könyörgő és hálaadó zsoltárok': 'Psalms of prayer and thanksgiving', 'Követés, megszentelődés, küzdelem': 'Following, sanctification, struggle', 'Közösség és áldás': 'Fellowship and blessing', 'Magnificat (Mária éneke)': 'Magnificat (Song of Mary)', 'Mennybemenetele': 'His ascension', 'Mennyei haza és örök élet': 'Heavenly home and eternal life', 'Misszió és evangélizáció': 'Mission and evangelism', 'Napi és alkalmi énekek': 'Daily and occasional songs', 'Napszaki énekek': 'Songs for times of day', 'Nemzeti énekek': 'National songs', 'Pünkösd, Szentlélek': 'Pentecost, Holy Spirit', 'Reggeli énekek': 'Morning songs', 'Reggeli, esti és évszakok': 'Morning, evening and seasons', 'Szentlélek és megújulás': 'Holy Spirit and renewal', 'Szenvedése és halála (Nagypéntek)': 'His suffering and death (Good Friday)', 'Templomszentelés': 'Church dedication', 'Óév': 'Old Year', 'Újjászületés, istenfiúság': 'Rebirth, adoption as God’s children', 'Újév': 'New Year', 'Úrvacsorai énekversek': 'Communion verses',
  'Gyülekezeti és dicsőítő énekek': 'Congregational and worship songs', 'Ifjúsági énekek': 'Youth songs',
};
const BOOKS = [
  { code: 'D', label: 'Dicséretek', full: 'Dicséretek – Evangéliumi énekek gyűjteménye (Magyarországi Metodista Egyház)' },
  { code: 'M', label: 'MIKSZ', full: 'Magyarországi Metodista Egyház - MIKSZ Énektár (Ifjúsági és Gyülekezeti Énekek)' },
  { code: 'B', label: 'Baptista', full: 'Baptista Gyülekezeti Énekeskönyv' },
  { code: 'E', label: 'Evangélikus', full: 'A Magyarországi Evangélikus Egyház Énekeskönyve (2017)' },
  { code: 'R', label: 'Református 1948', full: 'Református Énekeskönyv (1948)' },
  { code: 'R21', label: 'Új Református 2021', full: 'Új Református Énekeskönyv (Kálvin Kiadó, 2021)' },
];
const COLS = ['number', 'title', 'author', 'melody'];
const $ = id => document.getElementById(id);
// Accent-free, lower-case: "o" finds ó ö ő, and typed accents match unaccented text.
const fold = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const stored = key => { try { return localStorage.getItem(key); } catch { return null; } };
const store = (key, v) => { try { localStorage.setItem(key, v); } catch {} };

let songs = [];
let lang = new URLSearchParams(location.search).get('lang') || stored('lang') || 'hu';
if (!T[lang]) lang = 'hu';
let sort = { col: 'number', dir: 1 };
let catOptions = [];
const picked = new Set();
let book = new URLSearchParams(location.search).get('book') || '';
if (!BOOKS.some(b => b.code === book)) book = '';

const catLabel = c => lang === 'en' ? c.split(' / ').map(p => CATEGORY_EN[p] || p).join(' / ') : c;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function textOf(s) { return s.verses.flatMap(v => v.lines); }

function prepare(s, i) {
  s.seq = i; // songs.json is in book and hymnal order
  s.key = fold([s.id, s.title, s.author, s.melody, s.category, ...textOf(s)].join('\n'));
  s.lineKeys = textOf(s).map(fold);
}

const inBook = s => !book || s.book === book;
const inPicked = s => !picked.size || [...picked].some(c => s.category === c || s.category.startsWith(c + ' / '));
const curTerms = () => fold($('q').value).split(/\s+/).filter(Boolean);

// Each filter's counts respect search and the other filter, so they show what a click would give.
function paintCounts(found) {
  const byBook = {}, byCat = {};
  for (const s of found) {
    if (inPicked(s)) { byBook[s.book] = (byBook[s.book] || 0) + 1; byBook[''] = (byBook[''] || 0) + 1; }
    if (inBook(s) && s.category) {
      byCat[s.category] = (byCat[s.category] || 0) + 1;
      const top = s.category.split(' / ')[0];
      if (top !== s.category) byCat[top] = (byCat[top] || 0) + 1;
    }
  }
  const paint = (el, n) => { el.querySelector('.n').textContent = ` (${n})`; el.classList.toggle('zero', !n); };
  document.querySelectorAll('#books button').forEach(b => paint(b, byBook[b.dataset.book] || 0));
  document.querySelectorAll('#cat-list label').forEach(l => paint(l, byCat[l.querySelector('input').value] || 0));
}

function compare(a, b) {
  if (sort.col === 'number') return (a.seq - b.seq) * sort.dir;
  const x = a[sort.col], y = b[sort.col];
  if (!x !== !y) return x ? -1 : 1; // blanks last in both directions
  return (x.localeCompare(y, 'hu') * sort.dir) || a.seq - b.seq;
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
  const t = T[lang], id = s.id;
  const none = `<span class="no" title="${t.missing}" aria-label="${t.missing}">–</span>`;
  const hitIndex = terms.length ? s.lineKeys.findIndex(l => terms.some(x => l.includes(x))) : -1;
  const titleHit = terms.some(x => fold(s.title).includes(x));
  const hit = hitIndex >= 0 && !titleHit ? `<span class="hit">${highlight(textOf(s)[hitIndex], terms)}</span>` : '';
  return `<tr>
    <td class="num">${id}</td>
    <td class="title">${highlight(s.title, terms)}${hit}</td>
    <td class="author dim">${highlight(s.author, terms)}</td>
    <td class="melody dim">${highlight(s.melody, terms)}</td>
    <td class="links${s.image ? '' : ' empty'}">${s.image ? `<a href="img/${id}.jpg" target="_blank" rel="noopener">${t.view}</a>` : none}</td>
    <td class="links${s.pptx ? '' : ' empty'}">${s.pptx ? `<a href="pptx/${id}.pptx" download>${t.download}</a>` : none}</td>
    <td class="links${s.verses.length ? '' : ' empty'}">${s.verses.length ? `<a href="#${id}">${t.read}</a>` : none}</td>
  </tr>`;
}

function render() {
  const terms = curTerms();
  const found = songs.filter(s => terms.every(t => s.key.includes(t)));
  paintCounts(found);
  const list = found.filter(s => inBook(s) && inPicked(s)).sort(compare);
  $('rows').innerHTML = list.length ? list.map(s => row(s, terms)).join('') : `<tr><td colspan="7" class="dim">${T[lang].none}</td></tr>`;
  const total = book ? songs.filter(s => s.book === book).length : songs.length;
  $('count').textContent = T[lang].count(list.length, total);
  const b = BOOKS.find(x => x.code === book);
  const noFiles = b && !songs.some(s => s.book === book && s.image);
  $('book-name').textContent = b ? b.full + (noFiles ? ' · ' + T[lang].noFiles : '') : '';
  document.querySelectorAll('#books button').forEach(x => x.setAttribute('aria-pressed', x.dataset.book === book));
  document.querySelectorAll('#head th[data-col]').forEach(th =>
    th.setAttribute('aria-sort', th.dataset.col === sort.col ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'));
  $('sort').value = `${sort.col}:${sort.dir}`;
}

function catSummary() {
  const t = T[lang], [first] = picked;
  $('cat-label').textContent = !picked.size ? t.all : picked.size === 1 ? catLabel(first) : t.picked(picked.size);
}

function catList() {
  const q = fold($('cat-q').value.trim());
  // While searching, show the full path, as a sub-category name alone can be ambiguous.
  $('cat-list').innerHTML = catOptions.filter(c => !q || fold(c + ' ' + catLabel(c)).includes(q)).map(c => {
    const label = catLabel(c), sub = c.includes(' / ') && !q;
    return `<label class="${sub ? 'sub' : ''}" title="${esc(label)}"><input type="checkbox" value="${esc(c)}"${picked.has(c) ? ' checked' : ''}><span>${esc(sub ? label.split(' / ').pop() : label)}<span class="n"></span></span></label>`;
  }).join('') || `<p class="dim">${T[lang].none}</p>`;
  catSummary();
  paintCounts(songs.filter(s => curTerms().every(t => s.key.includes(t))));
}

function chrome() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.title = $('site').textContent = t.site;
  $('books').setAttribute('aria-label', t.books);
  $('books').innerHTML = [{ code: '', label: t.allBooks, full: t.allBooks }, ...BOOKS].map(b =>
    `<button type="button" data-book="${b.code}" title="${esc(b.full)}">${esc(b.label)}<span class="n"></span></button>`).join('');
  $('q').placeholder = t.search;
  $('q').setAttribute('aria-label', t.search);
  $('close').textContent = t.close;
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('head').innerHTML = COLS.map(c => `<th data-col="${c}"${c === 'number' ? ' class="num"' : ''}><button type="button">${t[c]}</button></th>`).join('')
    + `<th>${t.image}</th><th>${t.pptx}</th><th>${t.text}</th>`;
  $('sort').setAttribute('aria-label', t.sortBy);
  $('sort').innerHTML = COLS.flatMap(c => [1, -1].map(d =>
    `<option value="${c}:${d}">${t.sortBy}: ${t[c]} ${d > 0 ? '↑' : '↓'}</option>`)).join('');
  catOptions = [...new Set(songs.flatMap(s => {
    if (!s.category || (book && s.book !== book)) return [];
    const top = s.category.split(' / ')[0];
    return [top, s.category];
  }))].sort((a, b) => a.localeCompare(b, 'hu'));
  picked.forEach(c => { if (!catOptions.includes(c)) picked.delete(c); });
  $('cat-q').placeholder = t.catSearch;
  $('cat-q').setAttribute('aria-label', t.catSearch);
  $('cat-clear').textContent = t.clear;
  catList();
  render();
  if ($('text').open) openText();
}

function openText() {
  const h = location.hash.slice(1);
  // Bare numbers are old Dicséretek links.
  const id = /^\d+$/.test(h) ? 'D-' + h.padStart(3, '0') : decodeURIComponent(h);
  const s = songs.find(x => x.id === id);
  if (!s || !s.verses.length) { if ($('text').open) $('text').close(); return; }
  const t = T[lang];
  $('t-title').textContent = `${s.id}. ${s.title}`;
  const pages = s.pages.length ? `${s.pages.join('–')}. ${t.pages}` : '';
  const b = BOOKS.find(x => x.code === s.book);
  $('t-meta').textContent = [b.label, s.author, s.melody, pages].filter(Boolean).join(' · ');
  $('t-body').innerHTML = s.verses.map(v => v.refrain
    ? `<p class="verse refrain"><b>${t.refrain}</b>\n${esc(v.lines.join('\n'))}</p>`
    : `<p class="verse"><b>${v.verse_number}.</b>\n${esc(v.lines.join('\n'))}</p>`).join('');
  $('t-body').lang = 'hu';
  if (!$('text').open) $('text').showModal();
}

// Thousands of rows: wait for a pause in typing.
let typing;
$('q').addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(render, 150); });
$('cat-q').addEventListener('input', catList);
$('cat-list').addEventListener('change', e => {
  if (e.target.checked) picked.add(e.target.value); else picked.delete(e.target.value);
  catSummary(); render();
});
$('cat-clear').addEventListener('click', () => { picked.clear(); $('cat-q').value = ''; catList(); render(); });
document.addEventListener('click', e => { if (!e.target.closest('#category')) $('category').open = false; });
$('category').addEventListener('keydown', e => { if (e.key === 'Escape') { $('category').open = false; $('category').querySelector('summary').focus(); } });
$('sort').addEventListener('change', e => { const [c, d] = e.target.value.split(':'); sort = { col: c, dir: Number(d) }; render(); });
$('head').addEventListener('click', e => {
  const th = e.target.closest('th[data-col]');
  if (!th) return;
  sort = { col: th.dataset.col, dir: sort.col === th.dataset.col ? -sort.dir : 1 };
  render();
});
$('books').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  book = b.dataset.book;
  const q = new URLSearchParams(location.search);
  if (book) q.set('book', book); else q.delete('book');
  history.replaceState(null, '', location.pathname + (q.size ? '?' + q : '') + location.hash);
  chrome();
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
