const fs = require('fs');
const path = require('path');
const c = require('./content');
const works = require('./works');

const OUT = path.join(__dirname, 'c');
fs.mkdirSync(OUT, { recursive: true });
const crypto = require('crypto');
const hash = str => crypto.createHash('sha1').update(str).digest('hex').slice(0, 8);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// `commercial` is not a medium but a context; it sits last so a work reads
// "intermedia · performance · commercial".
const MEDIA = ['sound', 'intermedia', 'video', 'performance', 'installation', 'painting', 'drawing', 'commercial'];
const MEDIA_LABEL = {
  sound: 'sound', intermedia: 'intermedia', video: 'video', performance: 'performance',
  installation: 'installation', photography: 'photography', painting: 'painting', drawing: 'drawing', commercial: 'commercial'
};

// Nav is a tree, following inbetweennoise.com: `works` opens into a by-year list
// and a by-medium list. A medium points at its own rich page where one exists
// (sound, intermedia, painting, photography); the rest are generated indexes.
// Commercial work is kept to its own page: it stays out of `all`, the year
// pages and the other media.
const isCommercial = w => w.m.includes('commercial');
const ALL_YEARS = [...new Set(require('./works').filter(w => !w.archiveOnly && !w.credit && !isCommercial(w)).map(w => w.y))].sort((a, b) => b - a);
// The early years hold one or two works each, so they read better as one range.
const YEAR_SPLIT = 2021;
const EARLY = ALL_YEARS.filter(y => y < YEAR_SPLIT);
const YEAR_BUCKETS = [
  ...ALL_YEARS.filter(y => y >= YEAR_SPLIT).map(y => ({ slug: String(y), label: String(y), from: y, to: y })),
  ...(EARLY.length ? [{
    slug: `${Math.min(...EARLY)}-${Math.max(...EARLY)}`,
    label: `${Math.min(...EARLY)}\u2013${Math.max(...EARLY)}`,
    from: Math.min(...EARLY), to: Math.max(...EARLY)
  }] : [])
];
const MEDIA_PAGE = {
  painting: 'paintings.html', drawing: 'drawings.html'
};
// photography reads as a medium tag on a work, but the archive itself is a
// section of the site, so it sits at the top level of the nav rather than
// inside `by medium`.
const MEDIA_NAV_SKIP = [];
const MEDIA_NAV_LABEL = { painting: 'paintings', drawing: 'drawings' };
const mediaHref = m => MEDIA_PAGE[m] || `works-m-${m}.html`;

// The name at the top of the sidebar already links to index.html, so the nav
// does not repeat it.
const NAV = [
  { f: 'about.html', t: 'about' },
  { f: 'works.html', t: 'works', toggle: true, children: [
      { group: '', items: [{ f: 'works.html', t: 'all' }] },
      { group: '', items: YEAR_BUCKETS.map(b => ({ f: `works-y-${b.slug}.html`, t: b.label })) },
      { group: '', items: [] }
    ] },
  { f: 'discography.html', t: 'discography' },
  { f: 'texts.html', t: 'texts' },
  { f: 'contact.html', t: 'contact' },
  // filled in from ARCHIVE once the content is loaded
  { f: 'residency-archive.html', t: 'archive', toggle: true, children: [{ group: '', items: [] }] },
  { f: 'orbitscore/', t: 'orbit score', cls: 'os' }
];

const CSS = `
/* Redaction — Forest Young & Jeremy Mickel (OFL), served via jsDelivr/Fontsource.
   Supreme — Indian Type Foundry (free for commercial use), served via Fontshare. */

@import url("https://cdn.jsdelivr.net/npm/@fontsource/redaction-35@5.3.0/index.css");

:root{
  --bg:#FFFFFF; --ink:#292727; --ink-2:#666666; --ink-3:#8C8C8C;
  --rule:#DCDCD8; --hair:#EEEEEA;
  --serif:"Helvetica Neue",Helvetica,Arial,sans-serif;
  --display:"Helvetica Neue",Helvetica,Arial,sans-serif;
  --sans:"Helvetica Neue",Helvetica,Arial,sans-serif;
  --name:"Redaction 35",Georgia,"Times New Roman",serif;
  --side:196px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--ink-2);font-family:var(--serif);
  font-size:12px;line-height:18px;-webkit-font-smoothing:antialiased;font-kerning:normal}
a{color:inherit;text-decoration:none}
img,video{display:block;max-width:100%}
em{font-style:italic}

.lbl{font-size:12px;color:var(--ink-3)}

/* ---- frame: persistent left index, like a printed table of contents ---- */
.frame{display:grid;grid-template-columns:var(--side) minmax(0,1fr);min-height:100vh}
.side{padding:26px 20px 26px 26px;position:sticky;top:0;height:100vh;
  overflow-y:auto;display:flex;flex-direction:column;gap:26px}
.side .name{font-family:var(--name);font-size:19px;line-height:1.15;font-weight:400;letter-spacing:.005em;color:var(--ink)}
.side>div:first-child{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.menu{display:none;background:none;border:0;padding:4px 0;cursor:pointer;width:26px;flex:none;
  -webkit-tap-highlight-color:transparent}
.menu:focus{outline:none}
.menu:focus-visible{outline:1px solid var(--rule);outline-offset:3px}
.menu span{display:block;height:1px;background:var(--ink-2);margin:5px 0}
.side nav{display:flex;flex-direction:column}
.side nav a,.side nav .branch{padding:0;font-size:12px;color:var(--ink-2);border-bottom:1px solid transparent;width:fit-content}
.side nav a:hover,.side nav .branch:hover{color:var(--ink);border-color:var(--ink)}
.side nav a.os,.side nav a.os:hover{color:#9A8BD6}
.side nav a.os:hover{border-color:#9A8BD6}
.side nav .branch{background:none;border:0;border-bottom:1px solid transparent;font:inherit;
  color:var(--ink-2);text-align:left;cursor:pointer;width:fit-content;-webkit-tap-highlight-color:transparent}
.side nav .branch[aria-current="page"]{color:#BDB7AC}
.side nav .branch:focus{outline:none}
.side nav a[aria-current="page"]{color:#BDB7AC;border-color:transparent}
.side nav a[aria-current="page"]:hover{color:#BDB7AC;border-color:transparent}
.side nav .sub{display:flex;flex-direction:column;margin:3px 0 6px 12px;gap:0}
.side nav .sub[hidden]{display:none}
.side nav .sub .subgap{height:8px}
.side nav .sub a{font-size:12px;color:var(--ink-3);padding:1.5px 0}
.side nav .sub a:hover{color:var(--ink)}
.side nav .subhead{font-size:11px;
  color:var(--ink-3);opacity:.7;margin:6px 0 2px}
.side .grp{margin-top:14px}
.side .ext a{display:block;padding:2px 0;color:var(--ink-2)}
.side .ext a:hover{color:var(--ink)}
.cr{margin-top:56px;color:var(--ink-3);font-size:11.5px}

.main{padding:30px 40px 90px;max-width:1180px}
.hair{height:1px;background:var(--hair);margin:20px 0}

h1.pt{font-size:14px;line-height:18px;font-weight:700;color:var(--ink)}
h2.st{font-size:12px;line-height:18px;font-weight:700;color:var(--ink);margin-bottom:2px}
.intro{max-width:62ch;margin-top:14px;color:var(--ink-2)}

/* ---- home: everything visible at once ---- */
.toc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 46px;margin-top:34px}
.toc section h3{font-family:var(--sans);font-size:10.5px;letter-spacing:.14em;text-transform:lowercase;
  font-weight:500;color:var(--ink-3);padding-bottom:7px;margin-bottom:9px;border-bottom:1px solid var(--rule)}
.toc a{display:block;padding:2px 0;color:var(--ink-2);width:fit-content;border-bottom:1px solid transparent}
.toc a:hover{color:var(--ink);border-color:var(--ink)}
.toc .n{color:var(--ink-3);font-size:12.5px}

/* ---- home: one image at a time ---- */
.viewer{height:calc(100vh - 120px);min-height:420px}
.viewer .plate{height:100%;display:flex;align-items:center;justify-content:flex-start}
.viewer img{max-height:100%;max-width:100%;width:auto;height:auto;object-fit:contain;
  transition:opacity .7s ease}
.viewer img.fade{opacity:0}

/* ---- releases ---- */
.rels{margin-top:10px}
.rel{display:grid;grid-template-columns:56px minmax(0,1.4fr) minmax(0,1fr) 108px;gap:16px;
  padding:7px 0;align-items:start}

.rel .cover{display:block;width:56px;height:56px;border:1px solid var(--hair)}
.rel .cover img{width:100%;height:100%;object-fit:cover;display:block}
.rel .rt{line-height:1.35}
.rel .rt a{border-bottom:1px solid var(--rule)}
.rel .rt a:hover{border-color:var(--ink)}
.rel .ra{color:var(--ink-2);font-size:14px}
.rel .rd{font-family:var(--sans);font-size:10px;letter-spacing:.1em;color:var(--ink-3);text-align:right}
.relhead{display:grid;grid-template-columns:220px minmax(0,1fr);gap:34px;align-items:start;margin-top:6px}
.relhead .art img{width:100%;height:auto;display:block;border:1px solid var(--hair)}
.relhead blockquote{margin:0 0 16px;padding-left:14px;border-left:1px solid var(--rule);
  color:var(--ink-2);font-style:italic;max-width:56ch}
.relhead .tx{max-width:60ch;margin-bottom:12px}
.credits{font-size:13px;color:var(--ink-2);line-height:1.7}
.tracklist{counter-reset:trk;margin-top:8px}
.tracklist li{counter-increment:trk;list-style:none;padding:2px 0}
.tracklist li::before{content:counter(trk,decimal-leading-zero);font-family:var(--sans);font-size:10px;
  letter-spacing:.1em;color:var(--ink-3);margin-right:12px}
.backlink{display:inline-block;margin-bottom:20px;font-family:var(--sans);font-size:10.5px;
  letter-spacing:.14em;text-transform:lowercase;color:var(--ink-3)}
.backlink:hover{color:var(--ink)}
/* ---- work detail ---- */
.detail{display:grid;grid-template-columns:190px minmax(0,1fr);gap:38px;align-items:start;margin-top:4px}
.detail .dt-t{font-size:12px;line-height:18px;font-weight:700;color:var(--ink);margin-bottom:8px}
.detail .counter{font-family:var(--sans);font-size:10px;letter-spacing:.1em;color:var(--ink-3);margin-bottom:7px}
.picker{display:grid;grid-template-columns:repeat(3,50px);gap:10px;margin-bottom:14px}
.picker .thumb{padding:0;border:0;background:#F2F2EE;width:50px;height:50px;cursor:pointer;overflow:hidden;opacity:.55}
.picker .thumb img{width:100%;height:100%;object-fit:cover;display:block}
.picker .thumb.on,.picker .thumb:hover{opacity:1}
.detail .facts{font-size:12.5px;color:var(--ink-2);line-height:1.65}
.dlinks{margin-top:12px;display:flex;flex-direction:column;gap:3px}
.dlinks a{font-size:12.5px;color:var(--ink-2);border-bottom:1px solid var(--rule);width:fit-content}
.dlinks a:hover{border-color:var(--ink)}
.detail .dtext{margin-top:14px}
.detail .dtext .tx{font-size:13px;line-height:1.6}
.detail .credit{font-family:var(--sans);font-size:10px;letter-spacing:.1em;color:var(--ink-3);margin-top:10px}
.credit{font-family:var(--sans);font-size:10px;letter-spacing:.1em;color:var(--ink-3);margin-top:10px}
.detail .stage img{width:100%;height:auto;display:block;max-width:640px}
.detail .stage .vid{margin-top:18px;max-width:640px}
.detail .stage .vwrap{position:relative;padding-top:56.25%;background:#F2F2EE}
.detail .stage .vwrap iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.detail .stage video{width:100%;height:auto;display:block;background:#F2F2EE;max-width:640px}
.detail .stage .vid figcaption{font-family:var(--sans);font-size:10px;letter-spacing:.1em;color:var(--ink-3);padding-top:6px}
.statement{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:34px;margin-top:12px}
.statement .tx{max-width:52ch;margin-bottom:15px}
.txt{padding:0 0 22px;max-width:60ch}
.txt .dt{color:var(--ink-3);font-size:12px;margin:2px 0 10px}
.txt .tx{margin-bottom:10px}
.resrow{margin-bottom:36px}
.rescover{display:block;width:220px;margin-top:14px}
.rescover .ph{background:#F2F2EE;aspect-ratio:17/10;overflow:hidden}
.rescover .ph img{width:100%;height:100%;object-fit:cover;display:block}
.rescover:hover .ph{opacity:.82}
.rescover .tt{display:block;padding-top:7px;font-size:11px;color:var(--ink-3)}
.textlist{list-style:none;margin-top:22px;max-width:78ch}
.textlist li{padding:1px 0;padding-left:1.4em;text-indent:-1.4em}
.textlist a{color:var(--ink-2);border-bottom:1px solid transparent}
.textlist a:hover{color:var(--ink);border-color:var(--ink)}
.d3{display:grid;grid-template-columns:minmax(0,1fr);gap:34px;align-items:start;margin-top:10px}
.d3 .tx{max-width:56ch;margin-bottom:10px}
.d3 .genre{font-family:var(--sans);font-size:10px;letter-spacing:.1em;color:var(--ink-3);margin-top:12px}
.d3 .members{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.d3 .members .ph{background:#F2F2EE;aspect-ratio:1/1;overflow:hidden}
.d3 .members img{width:100%;height:100%;object-fit:cover;display:block}
.d3 .members figcaption{font-size:11.5px;color:var(--ink-3);padding-top:6px}

/* ---- works index (the spine) ---- */
.switch{display:flex;gap:16px;align-items:baseline;margin:26px 0 6px}
.switch button{font-family:var(--sans);font-size:10.5px;letter-spacing:.14em;text-transform:lowercase;
  background:none;border:0;padding:0 0 2px;cursor:pointer;color:var(--ink-3);border-bottom:1px solid transparent}
.switch button[aria-pressed="true"]{color:var(--ink);border-color:var(--ink)}
.switch .count{margin-left:auto;color:var(--ink-3);font-size:12.5px}

.wgroup{margin-top:26px}
.wgroup>h3{font-size:12px;font-weight:400;color:var(--ink-3);padding-bottom:2px}
.wrow{display:grid;grid-template-columns:52px minmax(0,1.35fr) minmax(0,1fr) 128px;gap:16px;
  padding:3px 0;align-items:baseline}

.wrow .wy{color:var(--ink-3);font-size:13px}
.wrow .wt{line-height:1.35}
.wrow .wt a{border-bottom:1px solid var(--rule)}
.wrow .wt a:hover{border-color:var(--ink)}
.wrow .wv{color:var(--ink-2);font-size:14px}
.wrow .wm{font-family:var(--sans);font-size:10px;letter-spacing:.1em;color:var(--ink-3);text-align:right}
.wrow .wk,.rel .wk{font-style:italic;color:var(--ink-3);font-size:13px}

/* ---- entries ---- */
.entry{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:40px;
  padding:30px 0;border-bottom:1px solid var(--rule);align-items:start}
.entry .dt{margin-top:10px;color:var(--ink-2);font-size:14px}
.entry .dt div+div{margin-top:2px}
.entry .tx{margin-top:16px;max-width:56ch}
.entry .media{display:flex;flex-direction:column;gap:8px}
.entry .media img{width:100%;background:#F2F2EE}
.entry .media video{width:100%;background:#F2F2EE}
.tiles .ph video{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.tiles .ph .play{position:absolute;right:6px;bottom:4px;font-size:10px;color:#fff;text-shadow:0 0 3px rgba(0,0,0,.6)}
.tiles button.ph{position:relative}
.lightbox video{max-width:100%;max-height:calc(100vh - 130px);width:auto;height:auto;cursor:auto}
.lightbox video[hidden],.lightbox img[hidden]{display:none}
.entry .more{display:inline-block;margin-top:14px;border-bottom:1px solid var(--rule)}
.entry .more:hover{border-color:var(--ink)}

/* ---- plates ---- */
.plates{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:22px}
.plates figure{background:#F2F2EE}
.plates img{width:100%;height:100%;object-fit:cover}
.plates figcaption{font-size:11px;color:var(--ink-3);padding-top:7px;line-height:16px}
.plates.art figcaption{font-size:11px}
.plates figcaption .pt-t{font-style:italic;font-weight:700;color:var(--ink-2)}
/* artwork plates: never crop a painting */
.plates.art{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));column-gap:20px;row-gap:24px;align-items:start}
.plates.art figure{background:none;display:flex;flex-direction:column}
.plates.art .ph{background:#F2F2EE;aspect-ratio:1/1;flex:none;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:12px}
.plates.art button.ph{border:0;width:100%;cursor:zoom-in;-webkit-tap-highlight-color:transparent}
.plates.art button.ph:hover{opacity:.85}
.plates.art button.ph:focus{outline:none}
.lightbox{position:fixed;inset:0;background:rgba(255,255,255,.97);display:none;
  align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:40px;z-index:50;cursor:zoom-out}
.lightbox[open]{display:flex}
.lightbox img{max-width:100%;max-height:calc(100vh - 130px);width:auto;height:auto;object-fit:contain}
.lightbox figcaption{font-size:11px;color:var(--ink-3);text-align:center}
.lightbox .close{position:absolute;top:18px;right:22px;background:none;border:0;font:inherit;
  font-size:12px;color:var(--ink-3);cursor:pointer}
.plates.art .ph img{width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain}
/* ---- thumbnail tiles ----
   Proportions taken from inbetweennoise.com: 170x100 thumb (17:10), 20px column
   gap, 7px between image and caption, title italic with the year on its own line
   beneath it, everything small and grey. Sizes are scaled up slightly because
   Redaction runs smaller than Helvetica at the same px. */
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));
  column-gap:20px;row-gap:24px;margin-top:16px;align-items:start}
.tiles figure{display:flex;flex-direction:column;max-width:220px}
.tiles .ph{background:#F2F2EE;aspect-ratio:17/10;flex:none;overflow:hidden}
.tiles.covers{grid-template-columns:repeat(auto-fill,170px);justify-content:start;column-gap:18px;row-gap:22px}
.tiles.covers .ph{aspect-ratio:1/1}
.tiles.covers figure{max-width:170px}
.tiles .ph img{width:100%;height:100%;object-fit:cover;display:block}
.tiles .ph[data-empty]{background:repeating-linear-gradient(135deg,#F4F4F0,#F4F4F0 6px,#EFEFEA 6px,#EFEFEA 12px)}
.tiles .ph-link{display:block}
.tiles button.ph{display:block;width:100%;border:0;padding:0;cursor:zoom-in;-webkit-tap-highlight-color:transparent}
.tiles button.ph:hover{opacity:.82}
.lightbox .step{position:absolute;top:50%;transform:translateY(-50%);background:none;border:0;font:inherit;
  font-size:12px;color:var(--ink-3);cursor:pointer;padding:20px 14px}
.lightbox .step:hover,.lightbox .close:hover{color:var(--ink)}
.lightbox .prev{left:4px}
.lightbox .next{right:4px}
.lightbox .step[hidden]{display:none}
.tiles .ph-link:hover .ph{opacity:.82}
.tiles .tt a{border-bottom:1px solid var(--rule)}
.tiles .tt a:hover{border-color:var(--ink)}
.tiles a.ph:hover{opacity:.82}
.tiles figcaption{padding-top:7px;line-height:1.45}
.tiles .tt{font-style:italic;font-weight:700;font-size:11px;line-height:16px;color:var(--ink-2)}
.tiles .ty,.tiles .tr,.tiles .tv{display:block;font-size:11px;line-height:16px;color:var(--ink-3)}
.tiles .tr{margin-top:2px}

/* ---- cv ---- */
.cvblock{margin-top:26px}
.cvblock h3{font-size:12px;font-weight:700;color:var(--ink-2);margin-bottom:4px}
.cve{padding:1px 0}
.cve .y{color:var(--ink-3);margin-right:10px}
.cve a{border-bottom:1px solid var(--rule)}
.cve a:hover{border-color:var(--ink)}
.cve .nt{color:var(--ink-3);font-style:italic}

.bio{max-width:64ch}
.bio p+p{margin-top:15px}
.bio h1.pt{margin-bottom:18px}
.contact{margin-top:26px;max-width:64ch}
.contact a{border-bottom:1px solid var(--rule)}
.contact a:hover{border-color:var(--ink)}
.contact .row{display:grid;grid-template-columns:88px 1fr;gap:14px;padding:3px 0}
.contact .row .k{color:var(--ink-3);font-size:13px}

audio{width:100%;max-width:460px;margin-top:12px;height:34px}

@media(max-width:1080px){ .toc{grid-template-columns:repeat(2,minmax(0,1fr))} .plates{grid-template-columns:repeat(3,1fr)} }
@media(max-width:860px){
  .frame{grid-template-columns:1fr}
  .side{position:static;height:auto;padding:24px 22px}
  .menu{display:block}
  .side nav{display:none;flex-direction:column;margin-top:18px}
  .side.open nav{display:flex}
  /* the toggle is a button, so it needs the same rhythm as the links */
  .side nav a,.side nav .branch{font-size:13px;padding:7px 0;letter-spacing:.02em;line-height:1.3}
  .side nav .sub[hidden]{display:none}
  .side nav .sub{flex-direction:column;margin:0 0 0 14px;padding:0}
  .side nav .sub a{font-size:13px;padding:7px 0}
  .side nav .sub .subgap{height:8px}
  .main{padding:26px 22px 70px}
  .entry{grid-template-columns:1fr;gap:20px}
  .wrow{grid-template-columns:44px 1fr;gap:8px}
  .wrow .wv,.wrow .wm{grid-column:2;text-align:left}
  .rel{grid-template-columns:56px minmax(0,1fr);gap:12px}
  .rel .ra,.rel .rd{grid-column:2;text-align:left}
  .detail{grid-template-columns:minmax(0,1fr);gap:20px}
  .d3{grid-template-columns:1fr;gap:18px}
  .statement{grid-template-columns:1fr;gap:6px}
  .relhead{grid-template-columns:1fr;gap:18px}
  .relhead .art{max-width:260px}
  .toc{grid-template-columns:1fr}
  .plates{grid-template-columns:repeat(2,1fr)}
  /* phones: grids fill the width two-up instead of one narrow column */
  .tiles,.tiles.covers{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:14px;row-gap:20px}
  .tiles figure,.tiles.covers figure{max-width:none}
  .rescover{width:100%}
  /* the picker becomes one swipeable row so the image is not pushed a screen down */
  .picker{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:50px;overflow-x:auto;scrollbar-width:none}
  .picker::-webkit-scrollbar{display:none}
  .cve{display:grid;grid-template-columns:4.8em minmax(0,1fr);column-gap:8px}
  .cve .y{margin-right:0}
  .viewer{height:calc(100svh - 150px);min-height:0}
  .viewer .plate{align-items:flex-start}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;

const VIEWER_JS = `
(function(){
  var data=document.getElementById('vdata');
  if(data){
    var imgs=JSON.parse(data.textContent);
    var im=document.getElementById('vimg');
    // Uniformly random, refusing anything seen in the recent window. A shuffle bag
    // walks the whole set before repeating, which reads as an order; this does not.
    var recent=[], window=Math.min(Math.max(3,Math.floor(imgs.length/3)),20);
    function pick(){
      if(imgs.length<2) return imgs[0];
      var next, guard=0;
      do { next=imgs[Math.floor(Math.random()*imgs.length)]; }
      while(recent.indexOf(next)!==-1 && ++guard<40);
      recent.push(next); if(recent.length>window) recent.shift();
      return next;
    }
    recent.push(im.getAttribute('src'));
    // only warm a handful; the pool is large now
    imgs.slice(0,8).forEach(function(s){var p=new Image();p.src=s;});
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setInterval(function(){
      if(document.hidden) return;
      var tries=0;
      (function attempt(){
        var next=pick(), pre=new Image();
        pre.onload=function(){
          if(reduce){ im.src=next; return; }
          im.classList.add('fade');
          setTimeout(function(){ im.src=next; im.classList.remove('fade'); },700);
        };
        pre.onerror=function(){ if(++tries<3) attempt(); };
        pre.src=next;
      })();
    },5000);
  }
})();
`;

const JS = `
(function(){
  // narrow screens: the index collapses behind a menu button
  var side=document.querySelector('.side'), btn=side&&side.querySelector('.menu');
  var lb=document.getElementById('lightbox');
  if(lb){
    var lbImg=document.getElementById('lightbox-img'), lbVid=document.getElementById('lightbox-vid'), lbCap=document.getElementById('lightbox-cap');
    // every zoomable image on the page is one sequence, stepped with prev/next or the arrow keys
    var zooms=[].slice.call(document.querySelectorAll('button.zoom')), at=-1;
    var prev=lb.querySelector('.prev'), next=lb.querySelector('.next');
    function show(i){
      at=(i+zooms.length)%zooms.length;
      var b=zooms[at], cap=b.dataset.cap||'';
      var vid='video' in b.dataset;
      lbVid.pause();
      lbImg.hidden=vid; lbVid.hidden=!vid;
      if(vid){ lbImg.src=''; lbVid.src=b.dataset.full; lbVid.play(); } else { lbVid.removeAttribute('src'); lbImg.src=b.dataset.full; }
      lbCap.textContent=zooms.length>1 ? (cap ? cap+' \u00b7 ' : '')+(at+1)+' / '+zooms.length : cap;
      lb.setAttribute('open','');
    }
    function close(){ lb.removeAttribute('open'); lbImg.src=''; lbVid.pause(); lbVid.removeAttribute('src'); at=-1; }
    // the video's own controls must not close the lightbox
    lbVid.addEventListener('click',function(e){ e.stopPropagation(); });
    prev.hidden=next.hidden=zooms.length<2;
    zooms.forEach(function(b,i){ b.addEventListener('click',function(){ show(i); }); });
    prev.addEventListener('click',function(e){ e.stopPropagation(); show(at-1); });
    next.addEventListener('click',function(e){ e.stopPropagation(); show(at+1); });
    lb.addEventListener('click',close);
    document.addEventListener('keydown',function(e){
      if(at<0) return;
      if(e.key==='Escape') close();
      else if(e.key==='ArrowLeft') show(at-1);
      else if(e.key==='ArrowRight') show(at+1);
    });
  }
  // a branch stays open across pages until it is clicked shut again
  var OPEN='ik-nav-open';
  function openSet(){ try{ return new Set(JSON.parse(localStorage.getItem(OPEN)||'[]')); }catch(e){ return new Set(); } }
  function saveOpen(set){ try{ localStorage.setItem(OPEN, JSON.stringify([...set])); }catch(e){} }
  var opened=openSet();
  document.querySelectorAll('.side nav .branch').forEach(function(b){
    var name=b.textContent.trim(), sub=b.nextElementSibling;
    function set(on){
      if(on){ sub.removeAttribute('hidden'); } else { sub.setAttribute('hidden',''); }
      b.setAttribute('aria-expanded', on?'true':'false');
    }
    if(opened.has(name)) set(true);
    b.addEventListener('click',function(){
      var on=sub.hasAttribute('hidden');
      set(on);
      var cur=openSet();
      if(on){ cur.add(name); } else { cur.delete(name); }
      saveOpen(cur);
    });
  });
  if(btn){
    btn.addEventListener('click',function(){
      var open=side.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
  }
})();
(function(){
  // Old deep links (works.html#m-sound, #y-2023) now have pages of their own.
  var h=location.hash;
  if(h.indexOf('#m-')===0){ var m=h.slice(3), rich=${JSON.stringify(MEDIA_PAGE)}; location.replace(rich[m]||('works-m-'+m+'.html')); return; }
  if(h.indexOf('#y-')===0){ var y=+h.slice(3), b=${JSON.stringify(YEAR_BUCKETS.map(b => [b.from, b.to, b.slug]))}.find(function(x){return y>=x[0]&&y<=x[1];}); location.replace('works-y-'+(b?b[2]:h.slice(3))+'.html'); return; }
})();
`;

const CSS_FILE = `style.${hash(CSS)}.css`;
const JS_FILE = `app.${hash(JS)}.js`;
const VIEWER_FILE = `viewer.${hash(VIEWER_JS)}.js`;

function shell(title, current, body) {
  const link = n => `<a href="${n.f}"${n.cls ? ` class="${n.cls}"` : ''}${n.f === current ? ' aria-current="page"' : ''}>${esc(n.t)}</a>`;
  const nav = NAV.map(n => {
    if (!n.children) return link(n);
    const owns = n.f === current || n.children.some(g => g.items.some(i => i.f === current));
    // always starts closed; it opens on click, wherever you are
    const sub = '<div class="sub" hidden>' + n.children.map(g =>
      (g.group ? `<span class="subhead">${esc(g.group)}</span>` : '') +
      g.items.map(link).join('')).join('<span class="subgap"></span>') + '</div>';
    // a toggle opens the list where you stand instead of loading a page
    const head = n.toggle
      ? `<button class="branch" type="button" aria-expanded="false"${owns ? ' aria-current="page"' : ''}>${esc(n.t)}</button>`
      : link(n);
    return head + '\n        ' + sub;
  }).join('\n        ');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.name)} — ${esc(title)}</title>
<meta name="description" content="${esc(c.tagline)}">
<link rel="stylesheet" href="${CSS_FILE}">
</head>
<body>
<div class="frame">
  <div class="side">
    <div>
      <a class="name" href="index.html">${esc(c.name)}</a>
      <button class="menu" type="button" aria-label="menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>
    <nav>
        ${nav}
    </nav>
  </div>
  <main class="main">
${body}
    <div class="cr">${esc(c.copyright)}</div>
  </main>
</div>
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true">
  <button class="close" type="button" aria-label="close">close</button>
  <button class="step prev" type="button" aria-label="previous">&lt; prev</button>
  <button class="step next" type="button" aria-label="next">next &gt;</button>
  <img id="lightbox-img" src="" alt="">
  <video id="lightbox-vid" controls playsinline hidden></video>
  <figcaption id="lightbox-cap"></figcaption>
</div>
<script src="${VIEWER_FILE}"></script>\n<script src="${JS_FILE}"></script>
</body>
</html>`;
}

/* ---------------- home: full table of contents, nothing hidden ---------------- */
const byMediumCount = {};
works.filter(w => !w.archiveOnly && !w.credit).forEach(w => (isCommercial(w) ? ['commercial'] : w.m).forEach(m => { byMediumCount[m] = (byMediumCount[m] || 0) + 1; }));
const years = [...new Set(works.map(w => w.y))].sort((a, b) => b - a);
NAV.find(n => n.t === 'works').children[2].items =
  MEDIA.filter(m => byMediumCount[m] && !MEDIA_NAV_SKIP.includes(m))
    .map(m => ({ f: mediaHref(m), t: MEDIA_NAV_LABEL[m] || MEDIA_LABEL[m] || m }));

// no thumbnail set? use the first detail image rather than showing an empty plate
const thumb = w => w.img || ((w.det && w.det.images && w.det.images[0]) || '');
const paintingItems = c.drawings.groups.flatMap(g => g.items || []);
// One image per work, plus the paintings and drawings. Residency photographs are
// documentation rather than works, and there are 52 of them, so only the single
// thumbnail each residency already carries reaches the home plate.
// One image per work, plus the paintings and drawings. Scores stay out — those
// images document someone else's performance — as does anything marked
// `noHome` in works.js.
// The plates the old Framer site opened with, kept in the rotation.
const HOME_EXTRA = ['img/home/home-01.jpg', 'img/home/home-02.jpg', 'img/home/home-03.png', 'img/home/home-04.jpg', 'img/home/home-05.png', 'img/home/home-06.png'];
const stripImgs = [...new Set([
  ...HOME_EXTRA,
  ...works.filter(w => !w.noHome).map(thumb).filter(im => im && !im.startsWith('img/scores/')),
  ...paintingItems.map(it => it.img)
])];

const home = `
    <div class="viewer" id="viewer">
      <div class="plate"><img id="vimg" src="${stripImgs[Math.floor(Math.random() * stripImgs.length)]}" alt=""></div>
    </div>
    <script id="vdata" type="application/json">${JSON.stringify(stripImgs)}</script>`;

/* ---------------- works: index + by-year + by-medium ----------------
   Thumbnail grid in the inbetweennoise.com manner: image, italic title, year.
   Works without a thumbnail yet fall back to an empty plate so the grid still
   reads as a grid — see HANDOFF gap on filling in images. */
const workHref = w => (w.slug ? `work-${w.slug}.html` : (w.link || w.href || ''));
const workTile = w => {
  const dest = workHref(w);
  const ext = dest.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
  const im = thumb(w);
  const ph = `<div class="ph"${im ? '' : ' data-empty="1"'}>${im ? `<img loading="lazy" src="${im}" alt="${esc(w.t)}">` : ''}</div>`;
  return `<figure>
        ${dest ? `<a class="ph-link" href="${dest}"${ext}>${ph}</a>` : ph}
        <figcaption><span class="tt">${dest ? `<a href="${dest}"${ext}>${esc(w.t)}</a>` : esc(w.t)}</span>
          <span class="ty">${w.y}</span>
          <span class="tr">${w.m.map(m => esc(MEDIA_LABEL[m])).join(' \u00b7 ')}</span>
          <span class="tv">${esc(w.v)}${w.w ? ' \u00b7 with ' + esc(w.w) : ''}</span></figcaption>
      </figure>`;
};
// Paintings and drawings live on their own pages; a single tile each puts them
// in the works grid instead of leaving them only in the nav.
const COLLECTIONS = [
  { key: 'paintings', title: 'Paintings', href: 'paintings.html' },
  { key: 'drawings', title: 'Drawings', href: 'drawings.html' }
];
const collItems = key => c.drawings.groups.filter(g => g.page === key).flatMap(g => g.items || []);
const collYears = it => (parseInt(it.year, 10) || 0);
const collTile = (col, from, to) => {
  const items = collItems(col.key).filter(it => from == null || (collYears(it) >= from && collYears(it) <= to));
  if (!items.length) return '';
  const media = [...new Set(items.map(it => it.medium).filter(Boolean))];
  return `<figure>
        <a class="ph-link" href="${col.href}"><div class="ph"><img loading="lazy" src="${items[0].img}" alt="${esc(col.title)}"></div></a>
        <figcaption><span class="tt"><a href="${col.href}">${esc(col.title)}</a></span>
          <span class="ty">${items.length} works</span>
          <span class="tr">${esc(media.slice(0, 2).join(' \u00b7 '))}</span></figcaption>
      </figure>`;
};
const worksGrid = (list, from, to, withCollections) => `<div class="tiles">
      ${(withCollections ? list.map(workTile).concat(COLLECTIONS.map(col => collTile(col, from, to)).filter(Boolean))
                         : list.map(workTile)).join('\n      ')}
    </div>`;

const worksPage = (heading, list, from, to, withCollections) => `
    <h1 class="pt">${esc(heading)}</h1>
    <div class="lbl" style="margin-top:22px">${list.length} work${list.length === 1 ? '' : 's'}</div>
    ${worksGrid(list, from, to, withCollections)}`;

// Residencies are archive material; they live on the archive page and stay out
// of the works index.
const indexWorks = works.filter(w => !w.archiveOnly && !w.credit && !isCommercial(w));
const commercialWorks = works.filter(w => !w.archiveOnly && !w.credit && isCommercial(w));
const creditWorks = works.filter(w => w.credit).sort((a, b) => b.y - a.y);
const byYear = indexWorks.slice().sort((a, b) => b.y - a.y || a.t.localeCompare(b.t));
const creditRow = w => {
  const dest = workHref(w);
  const ext = dest.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
  const what = (w.det && w.det.role) || '';
  return `<div class="wrow">
        <span class="wy">${w.y}</span>
        <span class="wt">${dest ? `<a href="${dest}"${ext}>${esc(w.t)}</a>` : esc(w.t)}</span>
        <span class="wv">${esc(w.v)}${w.w ? ' \u00b7 ' + esc(w.w) : ''}</span>
        <span class="wm">${esc(what.replace(/^I (made|did|worked as|wrote) /, '').split(' \u00b7 ')[0])}</span>
      </div>`;
};
const worksBody = worksPage('Works', byYear, null, null, true) + (creditWorks.length ? `
    <div class="lbl" id="credits">credits</div>
    <p class="tx" style="max-width:56ch;margin-top:8px;color:var(--ink-3)">Work made for other people's projects.</p>
    <div class="wgroup" style="margin-top:12px">
      ${creditWorks.map(creditRow).join('\n      ')}
    </div>` : '');

const yearPages = YEAR_BUCKETS.map(b => [`works-y-${b.slug}.html`,
  shell(b.label, `works-y-${b.slug}.html`,
    worksPage(b.label, indexWorks.filter(w => w.y >= b.from && w.y <= b.to).sort((x, y) => y.y - x.y), b.from, b.to, true))]);

// only media without a rich page of their own need a generated index
const mediumPages = MEDIA.filter(m => byMediumCount[m] && !MEDIA_PAGE[m]).map(m => [`works-m-${m}.html`,
  shell(MEDIA_LABEL[m], `works-m-${m}.html`,
    worksPage(MEDIA_LABEL[m], (m === 'commercial' ? commercialWorks : indexWorks.filter(w => w.m.includes(m))).sort((a, b) => b.y - a.y)))]);

/* ---------------- sound ---------------- */
const collab = c.sound.groups.find(g => g.id === 'collaborations');
const perf = c.sound.groups.find(g => g.id === 'performances');
const rel = c.sound.groups.find(g => g.id === 'releases');
const dj = c.sound.groups.find(g => g.id === 'djsets');

const soundBody = `
    <h1 class="pt">Sound</h1>
    ${c.sound.intro ? `<p class="intro">${esc(c.sound.intro)}</p>` : ''}
    <div class="lbl" id="djsets" style="margin-top:34px">dj sets</div>
    <div class="wgroup" style="margin-top:10px">
      ${dj.items.map(d => `<div class="wrow">
        <span class="wy">${esc(d.year)}</span>
        <span class="wt"><a href="${d.href}" target="_blank" rel="noopener">${esc(d.title)}</a></span>
        <span class="wv">${esc(d.venue)}</span>
        <span class="wm">${esc(d.date)}</span>
      </div>`).join('\n      ')}
    </div>

    <div class="lbl" id="live" style="margin-top:34px">live &amp; performance</div>
    <div class="wgroup" style="margin-top:10px">
      ${perf.items.map(p => `<div class="wrow">
        <span class="wy">${esc(p.year)}</span>
        <span class="wt">${esc(p.title)}${p.with ? ` <span class="wk">with ${esc(p.with)}</span>` : ''}</span>
        <span class="wv">${esc(p.venue)}</span>
        <span class="wm">${esc(p.kind.toLowerCase())}</span>
      </div>`).join('\n      ')}
    </div>

    <div class="lbl" id="scores" style="margin-top:34px">scores for performance &amp; installation</div>
    ${collab.items.map(it => `<article class="entry">
      <div>
        <h2 class="st">${esc(it.title)}</h2>
        <div class="dt">
          <div>${esc(it.year)}</div>
          <div>${esc(it.role)}</div>
          <div>${esc(it.venue)}</div>
        </div>
        <p class="tx">${esc(it.text)}</p>
        ${it.link ? `<a class="more" href="${it.link.href}" target="_blank" rel="noopener">${esc(it.link.label)}</a>` : ''}
        ${it.audio ? `<audio controls preload="none" src="${it.audio}"></audio>` : ''}
      </div>
      <div class="media">
        ${(it.videos || []).map(v => `<video src="${v}" controls muted loop playsinline preload="metadata"></video>`).join('\n        ')}
        ${(it.images || []).map(im => `<img loading="lazy" src="${im}" alt="${esc(it.title)}">`).join('\n        ')}
      </div>
    </article>`).join('\n    ')}`;

/* ---------------- intermedia ---------------- */
const proj = c.intermedia.groups.find(g => g.id === 'projects');
const lab = c.intermedia.groups.find(g => g.id === 'lab');
const interBody = `
    <h1 class="pt">Intermedia</h1>

    <div class="lbl" style="margin-top:26px">projects (${proj.items.length})</div>
    <div class="tiles">
      ${proj.items.map(p => `<figure>
        <div class="ph"><img loading="lazy" src="${p.img}" alt="${esc(p.title)}"></div>
        <figcaption><span class="tt">${esc(p.title)}</span>
          <span class="ty">${esc(p.year)}</span>
          <span class="tr">${esc(p.role)}</span>${p.venue ? `<span class="tv">${esc(p.venue)}</span>` : ''}</figcaption>
      </figure>`).join('\n      ')}
    </div>

    <div class="lbl" id="lab" style="margin-top:38px">lab \u2014 ${esc(lab.note.toLowerCase())}</div>
    <div class="plates" style="grid-template-columns:repeat(2,1fr);max-width:760px">
      ${lab.images.map(im => `<figure><img loading="lazy" src="${im}" alt="Lab"></figure>`).join('\n      ')}
    </div>`;

/* ---------------- photography ---------------- */
// `brief` is the archive index: an entry with its own page keeps its text
// for that page.
const resMeta = (s, brief) => `
    <div class="dt" style="color:var(--ink-2);font-size:13px;margin-top:4px">${[s.year, s.place, s.medium].filter(Boolean).map(esc).join(' \u00b7 ')}</div>
    <div class="dt" style="color:var(--ink-3);font-size:12.5px">${esc(s.context)}</div>
    ${[].concat(s.text || []).slice(0, brief && resDeep(s) ? 0 : undefined).map((t, i) => `<p class="tx" style="max-width:56ch;margin-top:${i ? 6 : 10}px">${esc(t)}</p>`).join('\n    ')}
    ${s.audio ? `<audio controls preload="none" src="${s.audio}"></audio>` : ''}
    ${(s.links || []).length ? `<div class="dlinks" style="margin-top:8px">
      ${s.links.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('\n      ')}
    </div>` : ''}`;

// A video in the list sits in the grid like a photograph and plays in the lightbox.
const isVideo = f => /\.mp4$/i.test(f);
const resPlates = list => `<div class="tiles" style="margin-top:14px">
      ${list.map(im => isVideo(im)
        ? `<figure><button class="ph zoom" type="button" data-full="${im}" data-video><video src="${im}#t=0.1" muted playsinline preload="metadata"></video><span class="play">\u25b6</span></button></figure>`
        : `<figure><button class="ph zoom" type="button" data-full="${im}"><img loading="lazy" src="${im}" alt=""></button></figure>`).join('\n      ')}
    </div>`;

// A residency with more than one photograph gets its own page, so the index
// stays readable; one photograph, or sound alone, sits inline.
const resDeep = s => (s.images || []).length > 1;

// The archive holds groups of the same kind of entry. A group shows in the nav
// once it has an entry, as a medium does.
const ARCHIVE = [
  { f: 'residency-archive.html', t: 'residency', heading: 'Residency', list: c.photography.series },
  { f: 'workshops.html', t: 'workshops', heading: 'Workshops', list: (c.workshops && c.workshops.series) || [] }
].filter(g => g.list.length);
NAV.find(n => n.t === 'archive').children[0].items = ARCHIVE.map(g => ({ f: g.f, t: g.t }));

const archiveBody = g => `
    <h1 class="pt">${esc(g.heading)}</h1>
    ${g.list.map(s => {
      const n = (s.images || []).length + (s.drawings || []).length;
      return `
    <div class="resrow">
      <h2 class="st" id="${s.id}">${resDeep(s) ? `<a href="archive-${s.id}.html">${esc(s.title)}</a>` : esc(s.title)}</h2>
      ${resMeta(s, true)}
      ${resDeep(s)
        ? `<a class="rescover" href="archive-${s.id}.html">
        <div class="ph"><img loading="lazy" src="${s.cover || s.images[0]}" alt="${esc(s.title)}"></div>
        <span class="tt">${n} images</span>
      </a>`
        : (s.images || []).length ? resPlates(s.images) : ''}
    </div>`;
    }).join('\n')}`;

const resPage = (s, g) => `
    <a class="backlink" href="${g.f}">\u2190 ${esc(g.t)}</a>
    <h1 class="pt">${esc(s.title)}</h1>
    ${resMeta(s)}
    ${s.credit ? `<p class="credit">${esc(s.credit)}</p>` : ''}
    ${resPlates(s.images)}
    ${(s.drawings || []).length ? `<div class="lbl" style="margin-top:26px">drawings</div>
    <div class="plates art" style="margin-top:10px">
      ${s.drawings.map(im => `<figure><button class="ph zoom" type="button" data-full="${im}"><img loading="lazy" src="${im}" alt="${esc(s.title)} drawing"></button></figure>`).join('\n      ')}
    </div>` : ''}`;

const archivePages = ARCHIVE.map(g => [g.f, shell(g.t, g.f, archiveBody(g))]);
const resPages = ARCHIVE.flatMap(g => g.list.filter(resDeep)
  .map(s => [`archive-${s.id}.html`, shell(s.title, g.f, resPage(s, g))]));

/* ---------------- drawings ---------------- */
const artPage = (heading, key) => `
    <h1 class="pt">${esc(heading)}</h1>
    ${c.drawings.groups.filter(g => g.page === key && (g.items || []).length).map(g => `
    <div class="lbl" id="${g.id}" style="margin-top:30px">${esc(g.title.toLowerCase())} (${g.items.length})${g.note ? ' \u2014 ' + esc(g.note) : ''}</div>
    <div class="plates art">
      ${g.items.map(it => `<figure>
        <button class="ph zoom" type="button" data-full="${it.img}" data-cap="${esc(it.title)}${it.year ? ', ' + esc(it.year) : ''}${it.medium ? ' \u00b7 ' + esc(it.medium) + (it.size ? ', ' + esc(it.size) : '') : ''}"><img loading="lazy" src="${it.img}" alt="${esc(it.title)}"></button>
        <figcaption><span class="pt-t">${esc(it.title)}</span>${it.year ? '<br>' + esc(it.year) : ''}${it.medium ? '<br>' + esc(it.medium) + (it.size ? ', ' + esc(it.size) : '') : ''}</figcaption>
      </figure>`).join('\n      ')}
    </div>`).join('\n')}`;

const paintBody = artPage('Paintings', 'paintings');
const drawBody  = artPage('Drawings', 'drawings');

/* ---------------- about (bio + cv) ---------------- */
// A CV entry with `work:` links to that work's detail page, `archive:` to an
// archive entry's page; `href:` links out.
const cvText = e => {
  if (e.archive) {
    if (!ARCHIVE.some(g => g.list.some(x => x.id === e.archive && resDeep(x)))) throw new Error(`cv: no archive page for "${e.archive}"`);
    return `<a href="archive-${e.archive}.html">${esc(e.text)}</a>`;
  }
  if (e.work) {
    if (!works.some(w => w.slug === e.work && w.det)) throw new Error(`cv: no work page for "${e.work}"`);
    return `<a href="work-${e.work}.html">${esc(e.text)}</a>`;
  }
  return e.href ? `<a href="${e.href}" target="_blank" rel="noopener">${esc(e.text)}</a>` : esc(e.text);
};
const idFor = t => t.toLowerCase().split(/[^a-z]+/).filter(Boolean)[0];
const aboutBody = `
    <div class="bio">
      <h1 class="pt">About</h1>
      ${c.bio.map(p => `<p>${esc(p)}</p>`).join('\n      ')}
    </div>
    ${c.cv.map(sec => `<div class="cvblock" id="${idFor(sec.title)}">
      <h3>${esc(sec.title.toLowerCase())}</h3>
      ${sec.entries.map(e => `<div class="cve"><span class="y">${esc(e.year)}</span><span>${cvText(e)}${e.note ? ` <span class="nt">(${esc(e.note)})</span>` : ''}</span></div>`).join('\n      ')}
    </div>`).join('\n    ')}`;

/* ---------------- cv (folded into about) ---------------- */
const cvBody = `
    <h1 class="pt">CV</h1>
    <p class="intro">Full listing. See <a href="works.html" style="border-bottom:1px solid var(--rule)">works</a> for the same material sorted by medium.</p>
    ${c.cv.map(s => `<div class="cvblock" id="${idFor(s.title)}">
      <h3>${esc(s.title.toLowerCase())}</h3>
      ${s.entries.map(e => `<div class="cve"><span class="y">${esc(e.year)}</span><span>${cvText(e)}${e.note ? ` <span class="nt">(${esc(e.note)})</span>` : ''}</span></div>`).join('\n      ')}
    </div>`).join('\n    ')}`;


/* ---------------- release detail pages ---------------- */
const releasePage = r => {
  const pg = r.page;
  return `
    <a class="backlink" href="discography.html">\u2190 discography</a>
    <h1 class="pt">${esc(r.title)}</h1>
    <p class="intro">${esc(r.artist)} \u00b7 ${esc(r.kind)}${r.detail ? ' \u00b7 ' + esc(r.detail) : ''} \u00b7 ${esc(r.date)}</p>
    <div class="relhead">
      <div class="art"><img src="${r.art}" alt="${esc(r.title)} cover"></div>
      <div>
        ${pg.quote ? `<blockquote>${esc(pg.quote)}</blockquote>` : ''}
        ${pg.text.map(t => `<p class="tx">${esc(t)}</p>`).join('\n        ')}
        <div style="margin-top:16px">
          ${pg.links.map(l => `<a class="more" style="margin-right:16px" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('\n          ')}
        </div>
        ${pg.related ? `<p style="margin-top:18px;font-size:13px;color:var(--ink-3)">${esc(pg.related.label)} \u2014
          <a href="${pg.related.href}" style="border-bottom:1px solid var(--rule)">works index</a></p>` : ''}
      </div>
    </div>

    ${pg.tracks.length ? `<div class="lbl" style="margin-top:34px">tracklist</div>
    <ol class="tracklist">
      ${pg.tracks.map(t => `<li>${esc(t)}</li>`).join('\n      ')}
    </ol>` : ''}

    ${pg.about ? `
    <div class="lbl">${esc(pg.about.heading)}</div>
    <div class="d3">
      <div>
        ${pg.about.lines.map(l => `<p class="tx">${esc(l)}</p>`).join('\n        ')}
        <p class="genre">${esc(pg.about.genre)}</p>
      </div>
      ${(pg.about.members || []).length ? `<div class="members">
        ${pg.about.members.map(m => `<figure><div class="ph"><img loading="lazy" src="${m.img}" alt="${esc(m.name)}"></div>
        <figcaption>${esc(m.name)}</figcaption></figure>`).join('\n        ')}
      </div>` : ''}
    </div>` : ''}

    ${pg.gallery ? `<div class="tiles" style="margin-top:26px">
      ${pg.gallery.map(g => `<figure><div class="ph"><img loading="lazy" src="${g}" alt="${esc(r.title)}"></div></figure>`).join('\n      ')}
    </div>` : ''}

    ${pg.physical ? `<div class="lbl" style="margin-top:34px">${esc(pg.physical.label.toLowerCase())}</div>
    <div class="tiles" style="margin-top:12px">
      ${pg.physical.images.map(g => `<figure><div class="ph"><img loading="lazy" src="${g}" alt="${esc(pg.physical.label)}"></div></figure>`).join('\n      ')}
    </div>` : ''}

    ${pg.alsoSingle ? `<div class="lbl" style="margin-top:34px">also released</div>
    <div class="tiles" style="margin-top:12px">
      <figure><div class="ph"><img loading="lazy" src="${pg.alsoSingle.img}" alt="${esc(pg.alsoSingle.label)}"></div>
      <figcaption><span class="tt">${esc(pg.alsoSingle.label)}</span></figcaption></figure>
    </div>` : ''}

    <div class="lbl" style="margin-top:34px">credits</div>
    <div class="credits" style="margin-top:8px">
      ${pg.credits.map(cr => `<div>${esc(cr)}</div>`).join('\n      ')}
    </div>`;
};

/* A watch link is worth more as a player. Recognise YouTube and Vimeo urls in a
   work's links and turn them into embeds; anything else stays a link. */
const videoEmbed = href => {
  let m = href.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/);
  if (m) {
    const t = (href.match(/[?&#]t=(\d+)/) || [])[1];
    return `https://www.youtube.com/embed/${m[1]}?rel=0&modestbranding=1${t ? '&start=' + t : ''}`;
  }
  m = href.match(/vimeo\.com\/(?:video\/)?(\d+)(?:[?&]h=(\w+))?/);
  if (m) return `https://player.vimeo.com/video/${m[1]}${m[2] ? '?h=' + m[2] : ''}`;
  if (/player\.vimeo\.com|youtube\.com\/embed/.test(href)) return href;
  return null;
};

/* ---------------- work detail pages ----------------
   Meta column on the left (title, back, counter, 50x50 thumbnail picker, role,
   rule, text), the selected image large on the right. Pure CSS + a tiny script:
   clicking a thumb swaps the main image. */
const workPage = w => {
  const d = w.det || {};
  const imgs = d.images || (w.img ? [w.img] : []);
  const embedded = (d.links || []).filter(l => videoEmbed(l.href))
    .map(l => ({ label: l.label.replace(/^watch\s*[—-]?\s*/i, '') || l.label, src: videoEmbed(l.href) }));
  const plainLinks = (d.links || []).filter(l => !videoEmbed(l.href));
  const videos = (d.video || []).concat(embedded);
  const para = t => `<p class="tx">${esc(t)}</p>`;
  return `
    <a class="backlink" href="works.html">\u2190 works</a>
    <div class="detail">
      <div class="meta">
        <h1 class="dt-t">${esc(w.t)}</h1>
        ${imgs.length > 1 ? `<div class="counter"><span id="ct">1</span> / ${imgs.length}</div>
        <div class="picker">
          ${imgs.map((im, i) => `<button class="thumb${i ? '' : ' on'}" data-i="${i}" aria-label="image ${i + 1}"><img loading="lazy" src="${im}" alt=""></button>`).join('\n          ')}
        </div>` : ''}
        <div class="facts">
          <div>${w.y}</div>
          ${d.role ? `<div>${esc(d.role)}</div>` : ''}
          <div>${esc(w.m.map(m => MEDIA_LABEL[m]).join(' \u00b7 '))}</div>
          ${w.v && w.v !== '\u2014' ? `<div>${esc(w.v)}${w.c ? ', ' + esc(w.c) : ''}</div>` : ''}
          ${w.x ? `<div>in \u2039${esc(w.x)}\u203a</div>` : ''}
          ${w.w ? `<div>with ${esc(w.w)}</div>` : ''}
        </div>
        ${plainLinks.length ? `<div class="dlinks">
          ${plainLinks.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('\n          ')}
        </div>` : ''}
        ${(d.text || []).length ? `<div class="dtext">${d.text.map(para).join('\n        ')}</div>` : ''}
        ${d.credit ? `<p class="credit">${esc(d.credit)}</p>` : ''}
        ${d.audio ? `<audio controls preload="none" src="${d.audio}"></audio>` : ''}
      </div>
      ${imgs.length || videos.length || (d.files || []).length ? `<div class="stage">
        ${imgs.length ? `<img id="stage-img" src="${imgs[0]}" alt="${esc(w.t)}">` : ''}
        ${(d.files || []).map(v => `<figure class="vid">
          <video src="${v.src}" controls preload="metadata" playsinline></video>
          <figcaption>${esc(v.label)}</figcaption>
        </figure>`).join('\n        ')}
        ${videos.map(v => `<figure class="vid">
          <div class="vwrap"><iframe src="${v.src}" title="${esc(v.label)}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
          <figcaption>${esc(v.label)}</figcaption>
        </figure>`).join('\n        ')}
      </div>` : '<div></div>'}
    </div>
    ${d.statementKo ? `
    <div class="lbl">${esc(d.statementTitle || 'statement')}</div>
    <div class="statement">
      <div>${d.statementKo.map(para).join('\n        ')}</div>
      <div>${d.statementEn.map(para).join('\n        ')}</div>
    </div>` : ''}
    ${imgs.length ? `<script>(function(){
      var stage=document.getElementById('stage-img'), ct=document.getElementById('ct');
      document.querySelectorAll('.picker .thumb').forEach(function(b){
        b.addEventListener('click',function(){
          var i=+b.dataset.i;
          stage.src=b.querySelector('img').src;
          if(ct) ct.textContent=i+1;
          document.querySelectorAll('.picker .thumb').forEach(function(o){o.classList.toggle('on',o===b);});
        });
      });
    })();<\/script>` : ''}`;
};

const workPages = works.filter(w => w.slug)
  .map(w => [`work-${w.slug}.html`, shell(w.t, 'works.html', workPage(w))]);

const releasePages = rel.items.filter(r => r.slug && r.page)
  .map(r => [`release-${r.slug}.html`, shell(r.title, 'sound.html', releasePage(r))]);

/* ---------------- discography / texts / contact ---------------- */
const relTile = r => {
  const dest = r.slug ? `release-${r.slug}.html` : r.href;
  const ext = r.slug ? '' : ' target="_blank" rel="noopener"';
  const second = r.artist === c.name ? '' : r.artist;
  return `<figure>
        <a class="ph-link" href="${dest}"${ext}><div class="ph"><img loading="lazy" src="${r.art}" alt="${esc(r.title)} cover"></div></a>
        <figcaption><span class="tt"><a href="${dest}"${ext}>${esc(r.title)}</a></span>
          <span class="ty">${esc(r.year)}</span>
          ${second ? `<span class="tr">${esc(second)}</span>` : ''}
          <span class="tv">${esc(r.kind)}${r.detail ? ' \u00b7 ' + esc(r.detail) : ''}</span></figcaption>
      </figure>`;
};

const DISCO = [
  ['solo', 'solo', 'solo'],
  ['collaborations', 'collaborations', 'collaboration'],
  ['compilations', 'compilations', 'compilation']
];
const discoBody = `
    <h1 class="pt">Discography</h1>
    ${DISCO.map(([id, label, key]) => {
      const list = rel.items.filter(r => r.group === key || (key === 'collaboration' && r.group === 'collective'));
      if (!list.length) return '';
      return `<div class="lbl" id="${id}" style="margin-top:26px">${label}</div>
    <div class="tiles covers">
      ${list.map(relTile).join('\n      ')}
    </div>`;
    }).join('\n')}

    <div class="lbl" id="djsets" style="margin-top:34px">dj sets</div>
    <ul class="textlist" style="margin-top:12px">
      ${dj.items.map(d => `<li><a href="${d.href}" target="_blank" rel="noopener">${esc(d.title)}</a>, ${esc(d.venue)}, ${esc(d.date)}</li>`).join('\n      ')}
    </ul>
`;

const textsBody = `
    <h1 class="pt">Texts</h1>
    <ul class="textlist">
      ${(c.texts.items || []).map(t =>
        `<li><a href="text-${t.slug}.html">${esc(t.title)}, ${esc(t.meta)}</a></li>`).join('\n      ')}
    </ul>`;

const textPage = t => `
    <a class="backlink" href="texts.html">\u2190 texts</a>
    <h1 class="pt">${esc(t.title)}</h1>
    <div class="dt" style="color:var(--ink-3);font-size:12px;margin-top:4px">${esc(t.meta)}</div>
    ${t.work ? `<div class="dt" style="font-size:12.5px;margin-top:2px">written for
      <a href="${t.work.href}" style="border-bottom:1px solid var(--rule)">${esc(t.work.label)}</a></div>` : ''}
    <div class="statement">
      <div>${t.ko.map(x => `<p class="tx">${esc(x)}</p>`).join('\n        ')}</div>
      <div>${t.en.map(x => `<p class="tx">${esc(x)}</p>`).join('\n        ')}
        ${t.note ? `<p class="credit">${esc(t.note)}</p>` : ''}</div>
    </div>`;

const textPages = (c.texts.items || []).map(t => [`text-${t.slug}.html`, shell(t.title, 'texts.html', textPage(t))]);

const contactBody = `
    <h1 class="pt">Contact</h1>
    <div class="contact" style="margin-top:20px">
      <div class="row"><span class="k">email</span><span><a href="mailto:${c.contact.email}">${c.contact.email}</a></span></div>
      ${c.contact.links.map(l => `<div class="row"><span class="k">${esc(l.label.toLowerCase())}</span><span><a href="${l.href}" target="_blank" rel="noopener">${esc(l.href.replace(/^https?:\/\//, ''))}</a></span></div>`).join('\n      ')}
    </div>`;

const pages = [
  ['index.html', shell('index', 'index.html', home)],
  ['works.html', shell('works', 'works.html', worksBody)],
  ['paintings.html', shell('paintings', 'paintings.html', paintBody)],
  ['drawings.html', shell('drawings', 'drawings.html', drawBody)],
  ['discography.html', shell('discography', 'discography.html', discoBody)],
  ['texts.html', shell('texts', 'texts.html', textsBody)],
  ['about.html', shell('about', 'about.html', aboutBody)],
  ['contact.html', shell('contact', 'contact.html', contactBody)]
];

// Custom domain. GitHub Pages serves the site at the domain named in c/CNAME,
// and redirects the github.io address to it — so this must stay empty until the
// domain is registered and its DNS points at GitHub, or the site goes dark.
// To switch over: register the domain, set the DNS records (see README), then
// put 'iverkim.com' here and push.
const CUSTOM_DOMAIN = 'iverkim.com';
if (CUSTOM_DOMAIN) fs.writeFileSync(path.join(OUT, 'CNAME'), CUSTOM_DOMAIN + '\n');

const ASSETS = path.join(__dirname, 'assets');
const IMGOUT = path.join(OUT, 'img');
if (fs.existsSync(ASSETS)) {
  // mirror, don't merge — cpSync alone leaves files behind after a source delete
  fs.rmSync(IMGOUT, { recursive: true, force: true });
  fs.cpSync(ASSETS, IMGOUT, { recursive: true });
}
// Standalone pages kept outside the site's templates and nav, published at
// their own path (iverkim.com/<dir>/) exactly as they are. Not linked from the site.
for (const dir of ['td-workshop', 'td-beginner-course']) {
  const src = path.join(__dirname, dir), dest = path.join(OUT, dir);
  fs.rmSync(dest, { recursive: true, force: true });
  if (fs.existsSync(src)) fs.cpSync(src, dest, { recursive: true });
}
// Orbit Score: one site at iverkim.com/orbitscore/ — home, tutorials, wiki — built from three source folders.
// The old addresses (/orbitscore-wiki/, /orbitscore-tutorial/) forward to the new ones, keeping ?lang= and #section.
{
  const OS = path.join(OUT, 'orbitscore');
  fs.rmSync(OS, { recursive: true, force: true });
  for (const [dir, to] of [['orbitscore-home', ''], ['orbitscore-wiki', 'wiki'], ['orbitscore-tutorial', 'tutorials']]) {
    const src = path.join(__dirname, dir);
    if (fs.existsSync(src)) fs.cpSync(src, path.join(OS, to), { recursive: true });
  }
  for (const f of ['PENDING.md']) fs.rmSync(path.join(OS, 'wiki', f), { force: true });
  // Screenshots in two themes: where media/name-light.(jpg|png) exists next to name.(jpg|png), mark the <img> with data-light
  // and load shots.js, which swaps the picture to match the page's light or dark look.
  for (const sub of ['', 'wiki', 'tutorials', 'overview', 'download']) {
    const f = path.join(OS, sub, 'index.html');
    if (!fs.existsSync(f)) continue;
    let html = fs.readFileSync(f, 'utf8'), n = 0;
    html = html.replace(/<img\b([^>]*?)\ssrc="([^"?]+)\.(jpg|png)(\?[^"]*)?"/g, (all, pre, base, ext, q) => {
      for (const e of ['jpg', 'png']) {
        const light = `${base}-light.${e}`;
        if (fs.existsSync(path.join(path.dirname(f), light))) { n++; return `<img${pre} src="${base}.${ext}${q || ''}" data-light="${light}${q || ''}"`; }
      }
      return all;
    });
    if (n) html = html.replace('</body>', '<script src="/orbitscore/shots.js"></script>\n</body>');
    fs.writeFileSync(f, html);
  }
  const forward = to => `<!doctype html><meta charset="utf-8"><title>Orbit Score</title><link rel="canonical" href="${to}">` +
    `<script>location.replace('${to}'+location.search+location.hash)</script>` +
    `<meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">${to}</a>`;
  for (const [old, to] of [['orbitscore-wiki', '/orbitscore/wiki/'], ['orbitscore-tutorial', '/orbitscore/tutorials/'],
                           [path.join('orbitscore', 'orbitscore-wiki'), '/orbitscore/wiki/']]) {
    const d = path.join(OUT, old);
    fs.rmSync(d, { recursive: true, force: true });
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, 'index.html'), forward(to));
  }
}
fs.writeFileSync(path.join(OUT, CSS_FILE), CSS);
fs.writeFileSync(path.join(OUT, JS_FILE), JS);
fs.writeFileSync(path.join(OUT, VIEWER_FILE), VIEWER_JS);
// drop the previous build's hashed assets
fs.readdirSync(OUT)
  .filter(f => /^(style\.[0-9a-f]{8}\.css|app\.[0-9a-f]{8}\.js|viewer\.[0-9a-f]{8}\.js)$/.test(f))
  .filter(f => ![CSS_FILE, JS_FILE, VIEWER_FILE].includes(f))
  .forEach(f => fs.unlinkSync(path.join(OUT, f)));
const emitted = pages.concat(archivePages, releasePages, yearPages, mediumPages, workPages, textPages, resPages);
// Remove pages left behind by earlier builds (a work removed from works.js used to
// keep its stale work-*.html around). Scratch pages starting with _ are left alone.
fs.readdirSync(OUT)
  .filter(f => f.endsWith('.html') && !f.startsWith('_') && !emitted.some(([n]) => n === f))
  .forEach(f => fs.unlinkSync(path.join(OUT, f)));
// Cloudflare sits in front of Pages and caches media by url, so a file replaced
// under the same name (a photograph turned upright) kept serving the old copy.
// Every local media reference gets ?v=<content hash>; the url changes only when
// the file does.
const assetVer = {};
const versioned = html => html.replace(/(["'(])(img\/[^"'()?#\s]+)/g, (m, q, ref) => {
  const file = path.join(OUT, ref);
  if (!(ref in assetVer)) assetVer[ref] = fs.existsSync(file) ? hash(fs.readFileSync(file)) : '';
  return assetVer[ref] ? `${q}${ref}?v=${assetVer[ref]}` : m;
});
emitted.forEach(([f, html]) => fs.writeFileSync(path.join(OUT, f), versioned(html)));
console.log('built C:', pages.map(p => p[0]).join(', '));
