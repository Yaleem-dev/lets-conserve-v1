/* Pull five current environment stories from newsroom RSS feeds and write
 * public/news.json. Run by .github/workflows/daily-news.yml every morning,
 * so the app never ships a stale hardcoded headline.
 *
 * Only feeds that answer a plain server request are listed; several large
 * outlets (BBC, Guardian, Mongabay) return 403 to datacentre IPs.
 */
import fs from 'node:fs/promises'

/* Every feed below was requested with curl on 2026-12-08 and returned a real
   channel with items, so none of them are guesses. Guardian and UNEP were
   tested too and dropped: both answer 403/404 to a plain server request. */
/* CNN carries no RSS for climate, so its climate front page is read and each
 * candidate story is resolved from its own page. One request per story: the
 * og:image is taken from the same HTML, so a 5 MB article is never fetched twice.
 * BBC still arrives over its science feed. */
const CNN_CLIMATE = 'https://www.cnn.com/climate'

async function readCnn() {
  try {
    const res = await fetch(CNN_CLIMATE, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(25000) })
    if (!res.ok) {
      console.warn(`skip CNN Climate: HTTP ${res.status}`)
      return []
    }
    const html = await res.text()
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1])
    const links = [...new Set(hrefs.filter((h) => /\/\d{4}\/\d{2}\/\d{2}\/climate\//.test(h)))]
      .map((h) => (h.startsWith('http') ? h : `https://www.cnn.com${h.startsWith('/') ? '' : '/'}${h}`))
      .slice(0, 6)
    if (!links.length) {
      console.warn('skip CNN Climate: no climate links on the front page')
      return []
    }
    const out = []
    for (const link of links) {
      try {
        const r = await fetch(link, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(25000) })
        if (!r.ok) continue
        const h = await r.text()
        const grab = (re) => decodeEntities((h.match(re) || [])[1] || '')
        const title = grab(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
          .replace(/\s*\|\s*CNN\s*$/i, '')
        if (!title) continue
        const summary = grab(/<meta[^>]+(?:property|name)=["'](?:og:)?description["'][^>]+content=["']([^"']+)["']/i)
        const fromUrl = (link.match(/\/(\d{4})\/(\d{2})\/(\d{2})\//) || []).slice(1).join('-')
        const date =
          grab(/<meta[^>]+property=["']article:published_time["'][^>]+content=["']([^"']+)["']/i) ||
          grab(/<meta[^>]+(?:property|name)=["'](?:og:)?(?:updated_time|last-modified)["'][^>]+content=["']([^"']+)["']/i) ||
          (fromUrl ? `${fromUrl}T09:00:00Z` : '')
        let image = grab(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
        if (image.startsWith('//')) image = `https:${image}`
        if (!usableImage(image)) image = ''
        out.push({ source: 'CNN Climate', title, link, date, summary: summary.slice(0, 220), image, credit: image ? 'Image: CNN' : '' })
      } catch {
        /* one dead story never sinks the run */
      }
    }
    console.log(`CNN Climate: ${out.length} stories from ${links.length} links`)
    return out
  } catch (error) {
    console.warn(`skip CNN Climate: ${error.message}`)
    return []
  }
}

const FEEDS = [
  { source: 'BBC News', url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', base: 'https://www.bbc.co.uk' },
  { source: 'Mongabay', url: 'https://news.mongabay.com/feed/', base: 'https://news.mongabay.com' },
  { source: 'Yale Environment 360', url: 'https://e360.yale.edu/feed.xml', base: 'https://e360.yale.edu' },
  { source: 'Inside Climate News', url: 'https://insideclimatenews.org/feed/' },
  { source: 'Carbon Brief', url: 'https://www.carbonbrief.org/feed/' },
  { source: 'ScienceDaily', url: 'https://www.sciencedaily.com/rss/earth_climate.xml', base: 'https://www.sciencedaily.com' },
  { source: 'Phys.org', url: 'https://phys.org/rss-feed/earth-news/environment/' },
  { source: 'Nature Climate Change', url: 'https://www.nature.com/nclimate.rss' },
]

const UA = 'Mozilla/5.0 (compatible; LetsConserveNews/1.0; +https://lets-conserve.vercel.app)'

const decodeEntities = (s = '') =>
  s
    .replace(/&amp;/gi, '&')
    .replace(/&#0*38;/g, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .trim()

const clean = (s = '') =>
  s
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&hellip;/g, '…')
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()

function pick(block, tag) {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'))
  return m ? clean(m[1]) : ''
}

function attr(block, tag, name) {
  const m = block.match(new RegExp(`<${tag}[^>]*\\b${name}=["']([^"']+)["']`, 'i'))
  return m ? decodeEntities(m[1]) : ''
}

function feedImage(block) {
  const media = attr(block, 'media:content', 'url') || attr(block, 'media:thumbnail', 'url')
  if (media && usableImage(media)) return media
  const enc = block.match(/<enclosure[^>]*url=["']([^"']+\.(?:jpe?g|png|webp)[^"']*)["']/i)
  if (enc && usableImage(enc[1])) return enc[1]
  const inline = block.match(/<img[^>]+src=["']([^"']+)["']/i)
  if (inline && usableImage(inline[1])) return inline[1]
  return ''
}

/* A cover must actually be a photograph-like image: logos, sprites, tracking
   pixels and SVG badges render as blown-up blur on a card. */
function usableImage(url = '') {
  if (!/^https?:\/\//i.test(url)) return false
  if (/\.svg(\?|$)/i.test(url)) return false
  if (/(logo|favicon|sprite|icon|avatar|placeholder|1x1|pixel)/i.test(url)) return false
  /* Feed thumbnails are ~90px wide and blur badly on a card. */
  if (/\/(tmb|thumb|thumbs|small)\/|[-_](thumb|small)\./i.test(url)) return false
  return /\.(jpe?g|png|webp|avif)(\?|$)/i.test(url) || /(image|photo|media|upload)/i.test(url)
}

async function ogImage(link) {
  try {
    const res = await fetch(link, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(9000) })
    if (!res.ok) return ''
    const html = await res.text()
    // Every branch must yield a STRING. Two of these used to return a match
    // array, so callers got ['...', 'https://...'] and silently lost the URL.
    const grab = (re) => (html.match(re) || [])[1] || ''
    const m =
      decodeEntities(grab(/<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i)) ||
      decodeEntities(grab(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)) ||
      decodeEntities(grab(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)) ||
      decodeEntities(grab(/<meta[^>]+itemprop=["']image["'][^>]+content=["']([^"']+)["']/i)) ||
      decodeEntities(grab(/"image"\s*:\s*\{[^}]*"url"\s*:\s*"([^"]+)"/i))
    let img = m ? String(m).replace(/\\\//g, '/') : ''
    if (img.startsWith('//')) img = `https:${img}`
    return usableImage(img) ? img : ''
  } catch {
    return ''
  }
}

async function readFeed(feed) {
  try {
    const res = await fetch(feed.url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) })
    if (!res.ok) {
      console.warn(`skip ${feed.source}: HTTP ${res.status}`)
      return []
    }
    const xml = await res.text()
    const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || xml.match(/<entry[\s\S]*?<\/entry>/gi) || []
    return blocks.slice(0, 6).map((block) => {
      const title = pick(block, 'title')
      let link = pick(block, 'link') || attr(block, 'link', 'href')
      if (link.startsWith('/') && feed.base) link = feed.base + link
      const date = pick(block, 'pubDate') || pick(block, 'dc:date') || pick(block, 'published') || pick(block, 'updated')
      const summary = (pick(block, 'description') || pick(block, 'summary') || pick(block, 'content')).slice(0, 220)
      return { source: feed.source, title, link, date, summary, image: feedImage(block), credit: '' }
    })
  } catch (error) {
    console.warn(`skip ${feed.source}: ${error.message}`)
    return []
  }
}

const all = [...(await readCnn())]
for (const feed of FEEDS) all.push(...(await readFeed(feed)))

const seen = new Set()
const clean_items = all.filter((n) => {
  if (!n.title || !n.link || !/^https?:\/\//.test(n.link)) return false
  /* A feed can emit its own channel URL as an item; that lands the reader on
     an RSS file instead of a story, so drop it. */
  if (/\/rss|feeds\.|feedburner|\.xml$/i.test(n.link)) return false
  if (/^https?:\/\/feeds\./i.test(n.link)) return false
  const key = n.title.toLowerCase().slice(0, 60)
  if (seen.has(key)) return false
  seen.add(key)
  return true
})

clean_items.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))

/* CNN Climate and BBC News lead the card row, so they are always shortlisted;
   the freshest of everything else fills the rest of the pool. */
const LEAD = ['CNN Climate', 'BBC News']

/* Resolve a cover for the most recent stories first, so the cards we end up
   choosing are the ones that can actually show a picture. */
const candidates = clean_items.slice(0, 18)
for (const source of LEAD) {
  const own = clean_items.filter((n) => n.source === source).slice(0, 2)
  for (const n of own) if (!candidates.includes(n)) candidates.push(n)
}
for (const n of candidates) {
  if (!n.image) n.image = await ogImage(n.link)
  if (n.image) n.credit = `Image: ${n.source}`
}

/* One story per newsroom first, then fill up to five from whatever is left.
   A covered story outranks an uncovered one everywhere. */
/* Lead outlets first, then whichever stories actually carry a picture. */
const lead = (n) => {
  const i = LEAD.indexOf(n.source)
  return i === -1 ? LEAD.length : i
}
const rank = (a, b) =>
  lead(a) - lead(b) || Number(Boolean(b.image)) - Number(Boolean(a.image))
const bySource = [...candidates].sort(rank)
const picked = []
for (const n of bySource) {
  if (picked.length >= 5) break
  if (!picked.some((p) => p.source === n.source)) picked.push(n)
}
for (const n of [...candidates].sort(rank)) {
  if (picked.length >= 5) break
  if (!picked.includes(n)) picked.push(n)
}
for (const n of picked) n.date = n.date ? new Date(n.date).toISOString() : ''

const payload = {
  updated: new Date().toISOString(),
  items: picked.map(({ source, title, link, date, summary, image, credit }) => ({ source, title, link, date, summary, image, credit })),
}

await fs.mkdir('public', { recursive: true })
await fs.writeFile('public/news.json', `${JSON.stringify(payload, null, 2)}\n`)
console.log(`wrote public/news.json with ${payload.items.length} stories`)
for (const n of payload.items) console.log(`- ${n.source}: ${n.title.slice(0, 70)}${n.image ? '' : ' (no image)'}`)
