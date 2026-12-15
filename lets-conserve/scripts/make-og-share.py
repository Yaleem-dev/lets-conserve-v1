#!/usr/bin/env python3
"""Builds the 1200x630 link-preview card.

Left panel: mark, wordmark, gold rule, tagline, domain.
Right panel: a hand-drawn figure holding an open map, over flat geometric hills.
Type is Nimbus Sans (Helvetica metrics), embedded so the render cannot substitute.

Run:  python3 scripts/make-og-share.py   ->  public/og-share-4.jpg
"""
from playwright.sync_api import sync_playwright
import base64, pathlib, io
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
logo_b64 = base64.b64encode((ROOT / 'public/favicon.svg').read_bytes()).decode()
reg  = base64.b64encode(open('/usr/share/fonts/opentype/urw-base35/NimbusSans-Regular.otf','rb').read()).decode()
bold = base64.b64encode(open('/usr/share/fonts/opentype/urw-base35/NimbusSans-Bold.otf','rb').read()).decode()

HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'HN';src:url(data:font/otf;base64,@@REG@@) format('opentype');font-weight:400}
@font-face{font-family:'HN';src:url(data:font/otf;base64,@@BOLD@@) format('opentype');font-weight:700}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden;background:#f6fbe6}
body{font-family:'HN','Helvetica Neue',Helvetica,Arial,sans-serif;
  -webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
.card{position:relative;width:1200px;height:630px;overflow:hidden;background:#f6fbe6}
.diag{position:absolute;inset:0;background:
  linear-gradient(101deg,#f6fbe6 0%,#f6fbe6 57%,#eef7d6 57%,#e3f4e4 72%,#dceefb 100%)}
.art{position:absolute;right:0;top:0;width:560px;height:630px;overflow:hidden}
.art svg{width:560px;height:630px;display:block}
.mark{position:absolute;left:78px;top:196px;display:flex;align-items:center;gap:19px}
.mark img{width:76px;height:76px;display:block}
.word{font-size:54px;font-weight:700;letter-spacing:-1.7px;color:#17603c;line-height:1}
.rule{position:absolute;left:80px;top:306px;width:92px;height:6px;background:#f2a63c;border-radius:3px}
.tag{position:absolute;left:78px;top:350px;font-size:43px;font-weight:400;color:#22322b;
  letter-spacing:-0.9px;line-height:1.16}
.tag b{font-weight:700;color:#10402a}
.dom{position:absolute;left:80px;bottom:58px;font-size:22px;font-weight:700;color:#3a6b4d}
</style></head><body>
<div class="card">
  <div class="diag"></div>
  <div class="art">@@ART@@</div>
  <div class="mark"><img src="data:image/svg+xml;base64,@@LOGO@@" alt=""><div class="word">Let&#8217;s Conserve</div></div>
  <div class="rule"></div>
  <div class="tag">Your personal guide<br/><b>for eco-action</b></div>
  <div class="dom">lets-conserve.guide</div>
</div></body></html>"""

# ── the scene: sun, layered hills, a figure reading a map ──────────────────
ART = """
<svg viewBox="0 0 560 630" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fdf4cf"/><stop offset="58%" stop-color="#f9edbe"/>
      <stop offset="100%" stop-color="#eaf6d6"/>
    </linearGradient>
  </defs>
  <rect width="560" height="630" fill="url(#sky)"/>

  <!-- sun -->
  <circle cx="392" cy="118" r="88" fill="#f2a63c"/>
  <circle cx="392" cy="118" r="118" fill="none" stroke="#f2a63c" stroke-opacity=".30" stroke-width="2.5"/>
  <g stroke="#e0a63a" stroke-opacity=".42" stroke-width="2.2" stroke-linecap="round">
    <path d="M392 6v-22"/><path d="M474 52l16-16"/><path d="M486 118h22"/><path d="M300 118h-22"/>
  </g>
  <g fill="#fdf7e0" opacity=".95"><circle cx="118" cy="86" r="8"/><circle cx="166" cy="52" r="4.5"/></g>
  <g fill="none" stroke="#e2b978" stroke-opacity=".65" stroke-width="2.2" stroke-linecap="round">
    <path d="M236 150q7-7 14 0t14 0"/><path d="M268 136q7-7 14 0t14 0"/>
  </g>

  <!-- hills -->
  <path d="M0 470 Q120 404 246 456 T560 432 V630 H0Z" fill="#a8cf85"/>
  <path d="M0 514 Q132 452 268 508 T560 486 V630 H0Z" fill="#6aa85c"/>
  <path d="M0 568 Q146 514 300 566 T560 554 V630 H0Z" fill="#2f7a4a"/>
  <path d="M0 604 Q160 566 314 604 T560 596 V630 H0Z" fill="#1d5c38"/>

  <!-- trees -->
  <g fill="#17492c">
    <path d="M56 470 l17-126 17 126z"/><path d="M104 486 l13-94 13 94z"/>
    <path d="M470 452 l16-116 16 116z"/><path d="M512 476 l11-80 11 80z"/>
  </g>

  <!-- a path leading off into the hills -->
  <path d="M150 508 q54-16 108-6 t128-26" fill="none" stroke="#f7fbe8"
        stroke-opacity=".75" stroke-width="3" stroke-dasharray="10 11" stroke-linecap="round"/>

  <!-- figure, standing on the second hill, map held up in the right hand -->
  <g stroke="#1d4a31" stroke-width="10" stroke-linecap="round" fill="none">
    <circle cx="176" cy="352" r="25" fill="#1d4a31" stroke="none"/>
    <path d="M176 380v78"/>
    <path d="M176 458l-26 50"/><path d="M176 458l28 48"/>
    <path d="M176 402l-34 34"/>
    <path d="M176 404l52-30"/>
  </g>

  <!-- the open map -->
  <g transform="rotate(-7 288 336)">
    <path d="M236 296l52-14 52 14v84l-52-14-52 14z" fill="#fbf6e4" stroke="#22543a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M288 282v98" stroke="#c3b184" stroke-width="2" stroke-dasharray="5 5"/>
    <path d="M250 352c14-2 20-26 34-26s18 20 32 16" fill="none" stroke="#e0862f" stroke-width="3.5"
          stroke-linecap="round" stroke-dasharray="7 6"/>
    <g stroke="#22543a" stroke-width="3" fill="none">
      <path d="M256 306h14"/><path d="M256 318h9"/><path d="M306 306h16"/><path d="M306 318h10"/>
    </g>
    <circle cx="330" cy="340" r="7" fill="#b8452f" stroke="none"/>
  </g>

  <!-- grass tufts in front -->
  <g stroke="#1d5c38" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".85">
    <path d="M206 528v-16"/><path d="M214 528q4-14 12-18"/><path d="M198 528q-4-13-12-17"/>
    <path d="M404 520v-14"/><path d="M412 520q4-12 11-16"/>
  </g>
</svg>"""

html = (HTML.replace('@@REG@@', reg).replace('@@BOLD@@', bold)
            .replace('@@ART@@', ART).replace('@@LOGO@@', logo_b64))
pathlib.Path('/tmp/og4.html').write_text(html, encoding='utf-8')

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width':1200,'height':630}, device_scale_factor=2)
    pg.goto('file:///tmp/og4.html')
    pg.wait_for_timeout(1100)
    ok = pg.evaluate("document.fonts.check('700 54px HN') && document.fonts.check('400 43px HN')")
    print('helvetica-metric font loaded:', ok)
    pg.screenshot(path='/tmp/og4.png', clip={'x':0,'y':0,'width':1200,'height':630})
    b.close()

im = Image.open('/tmp/og4.png').convert('RGB').resize((1200,630), Image.LANCZOS)
for q in (90,86,82,78):
    buf = io.BytesIO(); im.save(buf,'JPEG',quality=q,optimize=True,progressive=True,subsampling=1)
    kb = len(buf.getvalue())/1024
    print(' q',q,round(kb),'KB')
    if kb <= 235:
        (ROOT/'public/og-share-4.jpg').write_bytes(buf.getvalue()); print(' wrote og-share-4.jpg', round(kb),'KB'); break
print('final', Image.open(ROOT/'public/og-share-4.jpg').size)
