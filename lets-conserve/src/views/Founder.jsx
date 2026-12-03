import { useState } from 'react'
import { Btn, Chapter, Ext } from '../components/ui.jsx'
import { Icon } from '../components/StickmanArt.jsx'
import { DONATE_URL } from '../data/content.js'

/* "Meet Our Founder". The palette is deliberately blue with green growing out of
   it: stars, a moon, a ringed planet and a small ship above, living trees below.
   The portrait frame looks for /founder/portrait.png and falls back to a drawn
   emblem, so the page never shows a broken image. */

function CosmicBand() {
  return (
    <svg
      viewBox="0 0 1000 340"
      role="img"
      aria-label="A blue night sky with a moon, a ringed planet and a small ship above green hills and trees"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08243d" />
          <stop offset="58%" stopColor="#123f63" />
          <stop offset="100%" stopColor="#1d6b6a" />
        </linearGradient>
      </defs>
      <rect width="1000" height="340" fill="url(#sky)" />

      {/* stars */}
      {[
        [64, 46], [128, 92], [196, 38], [268, 76], [332, 30], [404, 64],
        [470, 40], [540, 88], [606, 34], [676, 70], [742, 44], [806, 84],
        [872, 36], [934, 72], [96, 140], [236, 128], [356, 148], [500, 132],
        [640, 144], [780, 126], [912, 138],
      ].map(([x, y], i) => (
        <circle key={`s${i}`} cx={x} cy={y} r={i % 4 === 0 ? 2.6 : 1.7} fill="#eaf6ff" opacity={i % 3 ? 0.75 : 0.95} />
      ))}

      {/* moon */}
      <circle cx="852" cy="86" r="40" fill="#f2f8e6" />
      <circle cx="838" cy="72" r="7" fill="#cddcc0" />
      <circle cx="866" cy="98" r="5" fill="#cddcc0" />
      <circle cx="846" cy="104" r="3.6" fill="#cddcc0" />

      {/* ringed planet */}
      <ellipse cx="192" cy="104" rx="56" ry="18" fill="none" stroke="#8fd8e8" strokeWidth="3" transform="rotate(-16 192 104)" />
      <circle cx="192" cy="100" r="34" fill="#2f7da6" stroke="#8fd8e8" strokeWidth="2.4" />
      <path d="M168 92q22-12 46 2M170 112q24 10 44-4" fill="none" stroke="#8fd8e8" strokeWidth="2" opacity="0.7" />

      {/* small ship and its beam */}
      <g>
        <ellipse cx="646" cy="118" rx="30" ry="9" fill="#a9d3b4" stroke="#eaf6ff" strokeWidth="2" />
        <path d="M632 114a15 15 0 0 1 28 0Z" fill="#cfe9d6" stroke="#eaf6ff" strokeWidth="2" />
        <path d="M620 126l14 26 12-18 12 20 16-28" fill="none" stroke="#a9e56f" strokeWidth="2.2" opacity="0.55" />
      </g>

      {/* green hills and trees */}
      <path d="M0 240q120-58 240-16t240-22 244 26 276-20v132H0Z" fill="#1d5c37" />
      <path d="M0 286q150-46 300-8t300-20 400 22v62H0Z" fill="#2f8a52" />
      {[
        [110, 246, 26], [368, 250, 30], [622, 244, 24], [868, 252, 28],
      ].map(([x, y, s], i) => (
        <g key={`t${i}`}>
          <rect x={x - 3} y={y} width="6" height={s * 0.6} fill="#5a3a17" />
          <circle cx={x} cy={y - 8} r={s * 0.5} fill="#6fbf83" />
          <circle cx={x - s * 0.32} cy={y + 2} r={s * 0.36} fill="#2f8a52" />
          <circle cx={x + s * 0.3} cy={y + 2} r={s * 0.34} fill="#b3dd9f" />
        </g>
      ))}
      <path d="M470 320q30-16 60 0" fill="none" stroke="#b3dd9f" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M760 326q26-12 52 2" fill="none" stroke="#b3dd9f" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function Portrait() {
  const [broken, setBroken] = useState(false)
  return (
    <div className="relative overflow-hidden rounded-[20px] border-[2px] border-[#8fd8e8] bg-[#0b2c4a]">
      {broken ? (
        <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Drawn emblem for Tariq Lawal">
          <rect width="400" height="400" fill="#0b2c4a" />
          {[[40, 60], [120, 40], [320, 70], [360, 150], [70, 300], [340, 320], [200, 30]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.4" fill="#eaf6ff" opacity="0.8" />
          ))}
          <circle cx="200" cy="176" r="92" fill="#1d5c37" stroke="#8fd8e8" strokeWidth="3" />
          <circle cx="200" cy="176" r="68" fill="#2f8a52" />
          <path d="M160 250q40-26 80 0" fill="none" stroke="#b3dd9f" strokeWidth="3" strokeLinecap="round" />
          <text x="200" y="200" textAnchor="middle" fontFamily="Helvetica, Arial, sans-serif" fontSize="62" fontWeight="700" fill="#eaf6ff">TL</text>
          <path d="M108 316q92-22 184 0" fill="none" stroke="#8fd8e8" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      ) : (
        <img
          src="/founder/portrait.png"
          alt="Tariq Lawal, founder of Let's Conserve"
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  )
}

const ARTICLES = [
  {
    title: "Tariq's Climate Awakening",
    source: 'UNICEF Nigeria',
    url: 'https://www.unicef.org/nigeria/stories/tariqs-climate-awakening',
    note: 'Climate stories from young people in Nigeria.',
  },
  {
    title: 'Tariq Lawal wins the #BeWildForNature campaign and competition',
    source: 'UNODC',
    url: 'https://www.unodc.org/conig/en/stories/18-years-old-tariq-lawal-emerges-winner-of-unodcs-bewildfornature-wildlife-sensitisation-campaign-and-competition.html',
    note: 'The competition whose idea became this app.',
  },
  {
    title: 'Global Teen Leader, class of 2026',
    source: 'We Are Family Foundation',
    url: 'https://www.wearefamilyfoundation.org/2026-gtls/tariq-lawal',
    note: 'A profile among young leaders from around the world.',
  },
]

export default function Founder({ go }) {
  return (
    <div className="route-view">
      <section className="shell pt-4 md:pt-6">
        <div className="overflow-hidden rounded-[22px] border-[1.5px] border-line">
          <div className="h-44 w-full sm:h-52 md:h-64">
            <CosmicBand />
          </div>
        </div>
      </section>

      <section className="shell mt-4">
        <Chapter>Meet our founder</Chapter>
        <h1 className="display mt-2 max-w-2xl text-[2rem] leading-tight md:text-[2.7rem]">
          The Earth-loving human behind Let&rsquo;s Conserve.
        </h1>
      </section>

      <section className="shell mt-5 pb-7">
        <div className="grid gap-5 md:grid-cols-[0.85fr_1.15fr] md:items-start">
          <div className="mx-auto w-full max-w-[300px] md:max-w-none">
            <div className="aspect-square w-full">
              <Portrait />
            </div>
            <p className="mt-2 text-[0.75rem] font-semibold text-slate">Tariq Lawal, Lagos Island</p>
          </div>

          <div className="min-w-0">
            <div className="rounded-[18px] border-[2px] border-[#2f7da6] bg-white p-4 md:p-5">
              <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
                Tariq Lawal is the Earth-loving human behind Let&rsquo;s Conserve. He grew up on Lagos
                Island, a coastal area of Nigeria&rsquo;s commercial capital. At 17, he organized the
                first-ever public demonstration for climate change in his community, bringing together
                kids and teens. Ever since, he has been committed to mobilizing people to take action to
                protect our natural world.
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                However, he soon realized that taking action wasn&rsquo;t accessible to everyone. Efforts
                to engage people were often focused on educated audiences, while recommended strategies
                sometimes overlooked the realities of those in the Global Majority. He wasn&rsquo;t okay
                with that, and it left him feeling restless.
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                Over the past two years, he has been relentlessly committed to addressing this gap. This
                led him to start Let&rsquo;s Conserve, an effort to make taking eco-action accessible to
                everyday people through technology, culture, and public engagement. He strongly believes
                that conserving our only home will require the participation of all its inhabitants.
              </p>
            </div>

            <figure className="mt-3 rounded-[18px] border-[2px] border-[#17603c] bg-[#eef9dc] p-4">
              <blockquote className="text-[0.9375rem] leading-relaxed text-green-deep">
                He lives by this quote from Mary Oliver&rsquo;s <em>Wild Geese</em>: &ldquo;Whoever you
                are, no matter how lonely, the world offers itself to your imagination, calls to you like
                the wild geese, harsh &amp; exciting, over &amp; over announcing your place in the family
                of things.&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-[0.75rem] font-bold uppercase tracking-wide text-slate">
                Mary Oliver, Wild Geese
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="shell pb-7">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>Read more about him</Chapter>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {ARTICLES.map((a) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-[18px] border-[2px] border-[#1d5fa8] bg-white p-4 transition-colors hover:bg-[#f2f8ff]"
            >
              <span className="text-[0.625rem] font-bold uppercase tracking-[0.08em] text-[#1d5fa8]">{a.source}</span>
              <h2 className="mt-1 text-[1rem] leading-snug">{a.title}</h2>
              <p className="mt-1 text-[0.8125rem] text-slate">{a.note}</p>
              <span className="mt-auto pt-2 inline-flex items-center gap-1.5 text-[0.75rem] font-bold text-green-deep">
                Learn more
                <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="shell pb-10">
        <div className="card-chalk flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="min-w-0">
            <Chapter tone="dark">Keep it going</Chapter>
            <p className="mt-1 max-w-md text-[0.9375rem] text-leaf-3">
              Let&rsquo;s Conserve is built by one person and a growing circle of supporters.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn variant="leaf" onClick={() => go('support')}>
              Support us
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.4} />
            </Btn>
            <Btn variant="ghostLight" onClick={() => go('home')}>
              Back home
            </Btn>
          </div>
        </div>
      </section>
    </div>
  )
}
