/* =====================================================
   DATA KONTEN — ganti gambar, link, judul, tahun di sini
   B = alamat dasar gambar ibb.co.com (cukup ganti bagian setelahnya)
   ===================================================== */
const B = 'https://i.ibb.co.com/';
const YT = id => 'https://www.youtube.com/embed/' + id;

const TOOLS = ['Canva', 'CapCut', 'Lightroom', 'VN'];
const SKILLS = ['Content Creation', 'Video Editing', 'Feed Instagram Design', 'Poster Design', 'ID Card Design', 'Banner Design',
  'Social Media Management', 'Photography', 'Videography', 'Event Documentation', 'Reels & TikTok Editing', 'Basic Motion Graphic'];

const FEED_DESC = 'Desain konten media sosial untuk kebutuhan publikasi, informasi, dan komunikasi visual.';
// c=kategori, t=judul, d=deskripsi, y=tahun, ig=akun, tl=tools, r=role, im=gambar, v=link video
const WORKS = [
  { c: 'Feed Instagram', t: 'Instagram Feed Design', d: FEED_DESC, y: '2025', tl: 'Canva', r: 'Designer',
    ig: '@paigathering2025, @alquds_arrasyid, @islamiceducationfair2026, @matafpaiumy2025, @baksaf2026',
    im: ['NnWbRvQf/Whats-App-Image-2026-06-10-at-11-06-19.jpg'] },
  { c: 'Feed Instagram', t: 'Instagram Feed Design', d: FEED_DESC, y: '2022-2023', tl: 'Canva', r: 'Designer', ig: '@alqud_arrasyid',
    im: ['Dffj6qy1/Whats-App-Image-2026-06-10-at-11-06-04.jpg'] },
  { c: 'Feed Instagram', t: 'Instagram Feed Design', d: FEED_DESC, y: '2022-2023', tl: 'Canva', r: 'Designer', ig: '@himapaiumy',
    im: ['1Y02gFdT/Whats-App-Image-2026-06-10-at-11-05-38-1.jpg'] },
  { c: 'Poster', t: 'Event Poster Design', tl: 'Canva', r: 'Designer',
    d: 'Poster acara dengan fokus pada hierarki informasi, komposisi visual, dan daya tarik audiens.',
    im: ['BHvtHD22/Cyan-dan-Hijau-Elegan-Kajian-dan-Ceramah-Islam-A4.png', 'jZ6mRQCw/TAMPLATE-POSTER-DIVISI-6.png', 'YqqrZcp/TAMPLATE-POSTER-DIVISI-7.png',
         'XfP9sMdF/POSTER-TEMPLATE-2627-7.png', 'pvKW9HK1/AKHIR-PERIODE.png'] },
  { c: 'Banner', t: 'Event Banner & Backdrop', y: '2024', tl: 'Canva', r: 'Designer',
    d: 'Desain banner dan media publikasi acara dengan tampilan profesional dan mudah dibaca.', im: ['SwJHXYcV/Banner-mbkm.png'] },
  { c: 'Video', t: 'Reels / TikTok Video Editing', tl: 'CapCut', r: 'Video Editor',
    d: 'Editing video pendek untuk kebutuhan media sosial dengan pacing cepat, caption, dan transisi dinamis.',
    im: ['yBWDPynY/Whats-App-Image-2026-06-10-at-11-22-31.jpg'] },
  { c: 'Video', t: 'company profile', y: '2024', tl: 'CapCut, Lightroom', r: 'Videographer & Video Editor',
    d: 'Video dokumentasi acara yang dirangkai menjadi recap singkat, rapi, dan menarik.',
    im: ['HpKt5zgf/Whats-App-Image-2026-06-10-at-11-17-51.jpg'], v: YT('kJJopX_UAzQ') },
  { c: 'Video', t: 'company profile HIMA PAI UMY', y: '2024', tl: 'CapCut, Lightroom', r: 'Videographer & Video Editor',
    d: 'Video dokumentasi acara yang dirangkai menjadi recap singkat, rapi, dan menarik.',
    im: ['SDv70qtP/sddefault-1.jpg'], v: YT('wuH_fImnUFA') },
  { c: 'Poster', t: 'Social Campaign Poster', y: '2025', tl: 'Canva', r: 'Designer',
    d: 'Desain poster kampanye atau publikasi digital dengan pesan visual yang kuat.', im: ['v6TK9GKk/TEMPLATE-DESAIN-RPC.png'] }
];

// ID Card (juga muncul di filter "ID Card" pada Selected Works)
const IDS = [
  { t: 'ID CARD HIMA PAI UMY', y: '2026-2027', im: '1fk2MVwX/ID-CARD-LANYARD-HIMA-PAI-UMY-5.jpg' },
  { t: 'ID CARD PAI GATHERING', y: '2025', im: 'gL81jQFH/ID-CARD-LANYARD-HIMA-PAI-UMY-4.jpg' },
  { t: 'ID CARD MATAF FSIP 2026', y: '', im: 'kg4q9RpT/ID-CARD-LANYARD-HIMA-PAI-UMY-3.jpg' }  // isi tahun jika sudah ada
].map(i => ({ ...i, c: 'ID Card', tl: 'Canva', r: 'Designer', d: 'Desain ID card untuk kebutuhan identitas organisasi, kepanitiaan, dan acara.', im: [i.im] }));

const SOCIAL = ['C50jd7BQ/Whats-App-Image-2026-06-10-at-11-06-18-1.jpg', 'Dffj6qy1/Whats-App-Image-2026-06-10-at-11-06-04.jpg',
  'Q3bf8MJy/Whats-App-Image-2026-06-10-at-11-06-04-1.jpg', '1Y02gFdT/Whats-App-Image-2026-06-10-at-11-05-38-1.jpg',
  'f3w8WVn/Whats-App-Image-2026-06-10-at-11-05-38.jpg', 'yBWDPynY/Whats-App-Image-2026-06-10-at-11-22-31.jpg'];

const POSTER = ['sdCs03W5/TEMPLATE-DESAIN-RPC-1.png', 'jZ6mRQCw/TAMPLATE-POSTER-DIVISI-6.png', 'YqqrZcp/TAMPLATE-POSTER-DIVISI-7.png',
  'XfP9sMdF/POSTER-TEMPLATE-2627-7.png', 'pvKW9HK1/AKHIR-PERIODE.png', 'v6TK9GKk/TEMPLATE-DESAIN-RPC.png', 'rfGPg2c9/FEED-SATUAN-11.png',
  'nNdzMM6r/Feed-HIMA-2526-15.png', 'SwJHXYcV/Banner-mbkm.png', 'wZ6dFG0j/Selamat-Sukses.png', '0y4FShD0/BAKSAF-2026-3.png'];

// Foto prestasi: tambah/hapus baris sesuai kebutuhan (hapus satu untuk menampilkan lebih sedikit)
const ACH_CAP = 'AICIS 2026 — Kementerian Agama, 2026. Finalis dan 3 kategori Juara 2.';
const ACH = ['0p15tYqy/Whats-App-Image-2026-11-24-at-21-24-00-1.jpg', 'QFWGkbf7/Whats-App-Image-2026-11-24-at-21-23-59.jpg',
  'Kx3PMnXn/Whats-App-Image-2026-11-24-at-21-24-00.jpg'];

// Video: v = link (YouTube embed / Instagram / Google Drive). Kosongkan untuk pesan "Video link belum ditambahkan."
const VIDEOS = [
  { t: 'COMPANY PROFILE', k: 'Youtube', du: '14 seconds', tl: 'CapCut', im: 'HpKt5zgf/Whats-App-Image-2026-06-10-at-11-17-51.jpg', v: YT('kJJopX_UAzQ') },
  { t: 'COMPANY PROFILE HIMA PAI UMY', k: 'Youtube', du: '14 seconds', tl: 'CapCut', im: 'SDv70qtP/sddefault-1.jpg', v: YT('wuH_fImnUFA') },
  { t: 'Event Documentation Recap', k: 'Event Recap Instagram Reels / TikTok', du: '30–60 seconds', tl: 'CapCut', im: 'pvznfX0h/Whats-App-Image-2026-11-24-at-21-42-13.jpg',
    v: 'https://www.instagram.com/reel/DbVzlXgPhvP/?gwpx=eWtoZ3BzOWhycHBq' },
  { t: 'event video', k: 'Vlog / Content Creation', du: '1–3 minutes', tl: 'CapCut', im: 'WNzr4CWy/Blue-Minimalist-Solitude-You-Tube-Thumbnail.jpg',
    v: 'https://drive.google.com/file/d/1bAjW0BRxdMxmL5_YAJ112edShH0DX3FI/view?usp=drivesdk' },
  { t: 'Event Documentation Recap', k: 'Event Recap Instagram Reels / TikTok', du: '30–60 seconds', tl: 'CapCut', im: 'WvnYt25b/Whats-App-Image-2026-11-24-at-22-15-29.jpg',
    v: 'https://drive.google.com/drive/folders/1u9L5pC3IxnErhedTaRdsUftI0dewoQA3?usp=drive_link' },
  { t: 'Event Documentation Recap', k: 'Event Recap Instagram Reels / TikTok', du: '30–60 seconds', tl: 'CapCut', im: 'qY4GDCS4/Whats-App-Image-2026-11-24-at-22-15-29-1.jpg',
    v: 'https://drive.google.com/drive/folders/18dQpAgNVMO4ritBUMl1h5ajR6NooxtGk?usp=sharing' }
];

// Logo (nama tampil, file)
const LOGOS = [
  ['Mkf1SG9x/Logo-Proyek.png', 'Logo Proyek'],
  ['XZCNdn5c/Logo-Mapro-25.png', 'Logo Mapro 25'],
  ['8DSy0GG9/Vertikal-6.png', 'Logo Vertikal 6']
];

// Foto project (21 foto)
const PHOTOS = [
  'PGjQBqVQ/IMG-1690-2.png',
  'xSWd4fmK/IMG-1689.png',
  'gb1CSXwX/IMG-1688.png',
  'GfNC9V8w/IMG-1687.png',
  'm5JXWwTW/IMG-1686.png',
  'GQDrQZ6H/IMG-1685.png',
  'd0Y5bGRL/IMG-1684.png',
  'G37LXsRt/IMG-1682.png',
  '6c5SJBjz/IMG-1681.png',
  'pvsvfRZ8/IMG-1680.png',
  'B5NWrBWn/IMG-1671.jpg',
  '23pVPCfn/IMG-1670.jpg',
  'ks2fkM9W/Peragaan-Busana-di-Mal-Berkilau.png',
  'Mx98Rdb2/Peragaan-Busana-di-Atrium-Malam.png',
  'G1CMFRg/IMG-1660.jpg',
  'Hf6Dk96D/IMG-1692.png',
  'TBt3btrF/IMG-1673.jpg',
  'N2LMg3B7/3-DA07278-AFF9-4-D63-9-FF2-228-F40-C751-B1.jpg',
  '1tC2XSgs/48-ED4-DDE-067-D-46-ED-B9-FB-125-A4-EE58-EBF.jpg',
  'wFKGxc4R/502-D5-BC5-098-B-4799-9-BCD-46-EF56-A9-E6-E5.jpg',
  'rKtkCgp6/IMG-2851-VSCO.jpg'
];

// Dokumentasi saat bekerja / berkegiatan. Tambah foto: { im: 'KODE/file.jpg', k: 'nama kegiatan (opsional)', cap: 'keterangan (opsional)' }
const DOCS = [
  'gFD7rnGY/b1745783-09cf-4cc7-bc81-d9f91a9506a2-VSCO.jpg',
  'S4DcPdwP/F5495-C7-B-043-E-46-FC-9531-56207-F2-A9733.jpg',
  'CCFRcqf/IMG-2789-VSCO.jpg',
  '1fBFHy4Y/IMG-1672.jpg',
  'jktJkBPS/IMG-1677.jpg',
  'GfRt3cNH/IMG-1678.jpg',
  'svZtS7hp/Whats-App-Image-2026-12-05-at-02-29-27.jpg',
  's4MSpkM/Whats-App-Image-2026-12-05-at-02-30-09.jpg',
  'jPb7xFM2/Whats-App-Image-2026-12-05-at-02-29-40.jpg'
].map(im => ({ im, k: '', cap: '' }));

const EXP = [
  ['Freelance Content Creator', 'Videographer, Photographer, Content Creation, Vlogging, Producing', 'Membuat dan mengolah konten visual berupa foto, video, vlog, serta dokumentasi kegiatan. Bertanggung jawab dalam proses pengambilan gambar, editing, penyusunan konsep konten, dan produksi materi visual untuk kebutuhan media sosial.'],
  ['Duta Qur’an Indonesia', 'Tim Media Lembaga', 'Mendukung kebutuhan publikasi dan dokumentasi lembaga melalui pembuatan konten media, pengelolaan materi visual, serta penyusunan konten untuk komunikasi digital.'],
  ['Al-Quds Ar-Rasyid', 'Sekretaris Lembaga, Tim Media, Social Media Handler', 'Mengelola konten media sosial, membantu kebutuhan administrasi organisasi, serta terlibat dalam publikasi kegiatan dan dokumentasi visual lembaga.'],
  ['Baksaf 2025–2026', 'Medkom / Media Komunikasi', 'Terlibat dalam tim media komunikasi untuk mendukung publikasi, dokumentasi, dan penyampaian informasi kegiatan melalui media sosial.'],
  ['Mataf PAI 2025', 'Medkom / Media Komunikasi', 'Mendukung kebutuhan konten, dokumentasi, dan publikasi kegiatan melalui media digital.'],
  ['Islamic Education Fair', 'Medkom / Media Komunikasi', 'Membantu proses dokumentasi dan publikasi acara, termasuk pengolahan materi visual untuk kebutuhan media sosial.'],
  ['PAI Gathering', 'Medkom / Media Komunikasi', 'Terlibat dalam dokumentasi dan publikasi kegiatan, serta mendukung kebutuhan komunikasi visual acara.']
];

/* =====================================================
   HELPER
   ===================================================== */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const img = (p, alt) => `<img src="${B + p}" alt="${alt}" loading="lazy">`;

/* Fallback gambar: tampilkan teks "Image not available" jika gagal dimuat */
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG') { e.target.style.display = 'none'; e.target.parentElement.classList.add('noimg'); }
}, true);

/* =====================================================
   RENDER KONTEN
   ===================================================== */
// Marquee tools & skills (daftar digandakan agar loop mulus)
const mq = [...TOOLS, ...SKILLS].map(s => `<span>${s}</span>`).join('');
$('#marquee').innerHTML = `<div class="mtrack">${mq}${mq}</div>`;
$('#tools').innerHTML = TOOLS.map(t => `<span>${t}</span>`).join('');
$('#skillList').innerHTML = SKILLS.map(t => `<span>${t}</span>`).join('');

// Kartu karya
const ALL = [...WORKS, ...IDS];
const card = (w, i) => `
<article class="card rev" data-cat="${w.c}">
  <button class="thumb" data-w="${i}" aria-label="View Project: ${w.t}">${img(w.im[0], w.t)}<span class="ov">View Project</span>
  ${w.im.length > 1 ? `<em class="cnt">${w.im.length} gambar</em>` : ''}</button>
  <div class="cbody"><small>${w.c}</small><h3>${w.t}</h3><p>${w.d}</p>${w.ig ? `<p class="ig">Instagram project: ${w.ig}</p>` : ''}
    <ul class="meta">${w.y ? `<li>${w.y}</li>` : ''}<li>Tools: ${w.tl}</li><li>Role: ${w.r}</li></ul>
    <button class="btn ghost sm" data-w="${i}">View Project</button></div>
</article>`;
$('#workGrid').innerHTML = ALL.map(card).join('');

// ID Card (khusus section ID Card)
$('#idGrid').innerHTML = IDS.map((w, i) => `
<article class="card rev">
  <button class="thumb" data-g="id" data-i="${i}" aria-label="Perbesar ${w.t}">${img(w.im[0], w.t)}<span class="ov">Lihat Desain</span></button>
  <div class="cbody"><small>ID Card</small><h3>${w.t}</h3>
    <ul class="meta">${w.y ? `<li>${w.y}</li>` : ''}<li>Tools: Canva</li><li>Role: Designer</li></ul></div>
</article>`).join('');

// Galeri masonry
const gal = (arr, g, alt, cap) => arr.map((p, i) =>
  `<figure class="rev"><button data-g="${g}" data-i="${i}" aria-label="Perbesar ${alt} ${i + 1}">${img(p, alt + ' ' + (i + 1))}</button></figure>`).join('');
$('#socialGrid').innerHTML = gal(SOCIAL, 'social', 'Desain feed Instagram');
$('#posterGrid').innerHTML = gal(POSTER, 'poster', 'Desain poster dan banner');
$('#achGrid').innerHTML = gal(ACH, 'ach', 'Foto prestasi AICIS 2026');

// Video
$('#videoGrid').innerHTML = VIDEOS.map((v, i) => `
<article class="card rev">
  <button class="thumb" data-v="${i}" aria-label="Watch Video: ${v.t}">${img(v.im, 'Thumbnail ' + v.t)}<span class="play">▶</span></button>
  <div class="cbody"><small>${v.k}</small><h3>${v.t}</h3>
    <ul class="meta"><li>${v.du}</li><li>Tools: ${v.tl}</li></ul>
    <button class="btn primary sm" data-v="${i}">Watch Video</button></div>
</article>`).join('');

// Timeline pengalaman
$('#timeline').innerHTML = EXP.map(e => `
<article class="tl glass rev"><h3>${e[0]}</h3><p class="role2">Role: ${e[1]}</p><p>${e[2]}</p></article>`).join('');

// Logo & foto project
$('#logoGrid').innerHTML = LOGOS.map(([p, n], i) =>
  `<figure class="rev"><button data-g="logo" data-i="${i}" aria-label="Perbesar ${n}">${img(p, n)}</button><figcaption>${n}</figcaption></figure>`).join('');
$('#photoGrid').innerHTML = gal(PHOTOS, 'photo', 'Foto project');

// Dokumentasi: filter muncul hanya jika foto punya nama kegiatan (k) berbeda
let docFilter = 'All';
const visibleDocs = () => DOCS.filter(d => docFilter === 'All' || d.k === docFilter);
function renderDocs() {
  const tags = [...new Set(DOCS.map(d => d.k).filter(Boolean))];
  $('#docFilters').innerHTML = tags.length > 1 ? ['All', ...tags].map(t => `<button class="${t === docFilter ? 'on' : ''}" data-df="${t}">${t === 'All' ? 'Semua' : t}</button>`).join('') : '';
  const list = visibleDocs();
  $('#docGrid').innerHTML = list.map((d, i) => `<figure class="rev in"><button data-g="doc" data-i="${i}" aria-label="Perbesar dokumentasi ${i + 1}">${img(d.im, 'Dokumentasi kerja ' + (i + 1))}</button>
    ${d.k || d.cap ? `<figcaption>${d.k ? `<b>${d.k}</b>` : ''}${d.cap || ''}</figcaption>` : ''}</figure>`).join('');
}
$('#docFilters').addEventListener('click', e => {
  const b = e.target.closest('[data-df]'); if (!b) return;
  docFilter = b.dataset.df; renderDocs();
});

/* =====================================================
   FILTER PORTOFOLIO (transisi fade)
   ===================================================== */
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
  $$('#workGrid .card').forEach(c => {
    const show = b.dataset.f === 'All' || c.dataset.cat === b.dataset.f;
    clearTimeout(c._t);
    if (show) { c.hidden = false; c.classList.add('in'); requestAnimationFrame(() => c.classList.remove('out')); }
    else { c.classList.add('out'); c._t = setTimeout(() => c.hidden = true, 300); }
  });
});

/* =====================================================
   MODAL: LIGHTBOX GAMBAR + VIDEO
   ===================================================== */
const modal = $('#modal'), mbody = $('#mbody');
let list = [], idx = 0;
const GROUPS = {
  social: () => SOCIAL.map(p => [p, 'Social Media Design']),
  poster: () => POSTER.map(p => [p, 'Poster & Banner Design']),
  id: () => IDS.map(w => [w.im[0], `${w.t}${w.y ? ' — ' + w.y : ''}`]),
  ach: () => ACH.map(p => [p, ACH_CAP]),
  doc: () => visibleDocs().map(d => [d.im, [d.k, d.cap].filter(Boolean).join(' — ') || 'Dokumentasi kerja']),
  logo: () => LOGOS.map(([p, n]) => [p, n]),
  photo: () => PHOTOS.map(p => [p, 'Foto project'])
};
function openModal() { modal.hidden = false; document.body.style.overflow = 'hidden'; }
function closeModal() { modal.hidden = true; mbody.innerHTML = ''; document.body.style.overflow = ''; }
function showImg() {
  const [p, cap] = list[idx];
  mbody.innerHTML = `${img(p, cap)}<p>${cap}${list.length > 1 ? ` (${idx + 1}/${list.length})` : ''}</p>`;
  $('#mprev').style.display = $('#mnext').style.display = list.length > 1 ? '' : 'none';
}
function openLightbox(items, i) { list = items; idx = i; showImg(); openModal(); }
function openVideo(v, title) {
  $('#mprev').style.display = $('#mnext').style.display = 'none';
  if (!v) { mbody.innerHTML = '<p>Video link belum ditambahkan.</p>'; return openModal(); }
  let src = v;
  if (/instagram\.com\/reel\//.test(v)) src = v.split('?')[0] + 'embed';
  else if (/drive\.google\.com\/file\//.test(v)) src = v.replace(/\/view.*$/, '/preview');
  const embeddable = /youtube\.com\/embed|instagram\.com\/reel|drive\.google\.com\/file/.test(v);
  mbody.innerHTML = (embeddable ? `<iframe src="${src}" title="${title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>` : '')
    + `<p><a class="btn primary sm" href="${v.replace('/embed/', '/watch?v=')}" target="_blank" rel="noopener">Buka di tab baru</a></p>`;
  openModal();
}
document.addEventListener('click', e => {
  const w = e.target.closest('[data-w]'), g = e.target.closest('[data-g]'), v = e.target.closest('[data-v]');
  if (w) { const x = ALL[+w.dataset.w]; x.v ? openVideo(x.v, x.t) : openLightbox(x.im.map(p => [p, x.t]), 0); }
  else if (g) openLightbox(GROUPS[g.dataset.g](), +g.dataset.i);
  else if (v) { const x = VIDEOS[+v.dataset.v]; openVideo(x.v, x.t); }
});
const step = d => { if (list.length > 1 && !mbody.querySelector('iframe')) { idx = (idx + d + list.length) % list.length; showImg(); } };
$('#mprev').onclick = () => step(-1); $('#mnext').onclick = () => step(1);
$('#mclose').onclick = closeModal;
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeModal(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1);
});

/* =====================================================
   NAVBAR: hamburger, sticky, link aktif, smooth scroll
   ===================================================== */
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger'), totop = $('#totop');
burger.onclick = () => {
  const o = menu.classList.toggle('open'); burger.classList.toggle('open', o); burger.setAttribute('aria-expanded', o);
};
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.classList.remove('open'); } });
totop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

addEventListener('scroll', () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('stuck', y > 30);
  totop.classList.toggle('show', y > 600);
  $('#progress').style.width = (y / h * 100) + '%';
}, { passive: true });

/* =====================================================
   SCROLL REVEAL + LINK NAV AKTIF
   ===================================================== */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { threshold: .12 });
$$('.rev').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

renderDocs();
const links = $$('.menu a');
const so = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => so.observe(s));

/* =====================================================
   EFEK INTERAKTIF: cursor glow + tilt foto hero
   ===================================================== */
const cur = $('#cursor');
addEventListener('mousemove', e => { cur.style.opacity = 1; cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
const tilt = $('#tilt');
if (tilt && matchMedia('(hover:hover)').matches) {
  const hv = $('.hero-visual');
  hv.addEventListener('mousemove', e => {
    const r = hv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    tilt.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  });
  hv.addEventListener('mouseleave', () => tilt.style.transform = '');
}
