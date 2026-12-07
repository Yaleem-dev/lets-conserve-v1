import { Btn, Chapter, Ext } from '../components/ui.jsx'
import { Icon } from '../components/StickmanArt.jsx'
import VideoPlayer from '../components/VideoPlayer.jsx'
import { DONATE_URL } from '../data/content.js'

/* "Meet Our Founder". The palette is deliberately blue with green growing out of
   it: stars, a moon, a ringed planet and a small ship above, living trees below.
   The founder photograph lives at public/founder/tariq-lawal.{webp,jpg} and is
   shown at its native 1024x572 ratio so nothing in the collage is cropped. */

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
    note: 'Recognized as one of the thirty teens leading impactful change globally.',
  },
  {
    title: 'Tariq Lawal, Young Planet Leader',
    source: 'Young Planet Leaders',
    url: 'https://youngplanetleaders.org/leaders/tariq-lawal',
    note: 'His profile in a global network of young conservation leaders.',
  },
]

/* One tint per article card, dark ink on pastel so every line stays legible. */
const ARTICLE_TONES = [
  { bg: '#dbeafa', edge: '#2f7da6', ink: '#14405f' },  /* UNICEF, sky */
  { bg: '#fdf1c6', edge: '#b8862f', ink: '#5a4409' },  /* UNODC, gold */
  { bg: '#eae4fb', edge: '#5b3fa8', ink: '#3b2870' },  /* We Are Family, lilac */
  { bg: '#eef9dc', edge: '#5f9c33', ink: '#1c4a2b' },  /* Young Planet Leaders, green */
]

const COLLAB = {
  eyebrow: 'In collaboration with',
  name: 'Abdulhaleem Saheed-Yusuf',
  role: 'Full-stack developer',
  body: [
    "Abdulhaleem Saheed-Yusuf is a Lagos-based full-stack web and mobile developer and an Artificial Intelligence and Robotics student at the University of Lagos (UNILAG). Growing up in Nigeria, he saw firsthand how digital tools are often built without everyday people in mind, sparking his drive to create clean, accessible technology that solves real community challenges.",
    "Teaming up with Tariq Lawal on Let's Conserve, Abdulhaleem co-designed and built the platform from the ground up. He believes technology works best when it removes friction, turning climate education, weekly quests, and daily reflection into an experience anyone can pick up and use.",
  ],
  links: [
    { label: 'Portfolio', url: 'https://yaleem-dev.vercel.app' },
    { label: 'GitHub', url: 'https://github.com/Yaleem-dev' },
  ],
}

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
        <h1
          className="display mt-2 max-w-2xl text-[2rem] leading-tight md:text-[2.7rem]"
          style={{ color: '#12406e' }}
        >
          The Earth-loving human behind Let&rsquo;s Conserve.
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#12406e] bg-[#1d5fa8] px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-white">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" />
            Founder &middot; Tariq Lawal
          </span>
          <button
            type="button"
            onClick={() =>
              document.getElementById('collaboration')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#2f7da6] bg-white px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-[#1d5fa8]"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2f7da6]" />
            Built with Abdulhaleem Saheed-Yusuf
          </button>
        </div>
      </section>

      <section className="shell mt-5">
        <figure className="overflow-hidden rounded-[22px] border-[1.5px] border-line bg-white">
          <div className="aspect-[1024/572] w-full">
            <picture>
              <source srcSet="/founder/tariq-lawal.webp" type="image/webp" />
              <img
                src="/founder/tariq-lawal.jpg"
                alt="Tariq Lawal laughing outdoors with a friend under tall trees, with a drawn picture of him taking a selfie beside him"
                width="1024"
                height="572"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>
        </figure>

      </section>

      <section className="shell mt-4 pb-7">
        <div className="grid gap-4 md:grid-cols-2 md:items-start">
          <div className="rounded-[18px] border-[2px] border-[#12406e] bg-[#1d5fa8] p-4 md:p-5">
            <p className="text-[0.9375rem] leading-relaxed text-white">
              Tariq Lawal is the Earth-loving human behind Let&rsquo;s Conserve. He grew up on Lagos
              Island, a coastal area of Nigeria&rsquo;s commercial capital. At 17, he organized the
              first-ever public demonstration for climate change in his community, bringing together
              kids and teens. Ever since, he has been committed to mobilizing people to take action to
              protect our natural world.
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-white">
              However, he soon realized that taking action wasn&rsquo;t accessible to everyone. Efforts
              to engage people were often focused on educated audiences, while recommended strategies
              sometimes overlooked the realities of those in the Global Majority. He wasn&rsquo;t okay
              with that, and it left him feeling restless.
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-white">
              Over the past two years, he has been relentlessly committed to addressing this gap. This
              led him to start Let&rsquo;s Conserve, an effort to make taking eco-action accessible to
              everyday people through technology, culture, and public engagement. He strongly believes
              that conserving our only home will require the participation of all its inhabitants.
            </p>
          </div>

          <figure className="rounded-[18px] border-[2px] border-[#17603c] bg-[#eef9dc] p-4 md:p-5">
            <blockquote className="text-[0.9375rem] leading-relaxed text-green-deep">
              He lives by this quote from Mary Oliver&rsquo;s <em>Wild Geese</em>: &ldquo;Whoever you
              are, no matter how lonely, the world offers itself to your imagination, calls to you like
              the wild geese, harsh &amp; exciting, over &amp; over announcing your place in the family
              of things.&rdquo;
            </blockquote>
          </figure>
        </div>
      </section>

      {/* The film sits below the bio: read who he is first, then watch. */}
      <section className="shell mt-5">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>Something he keeps coming back to</Chapter>
        </div>
        <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[16px] border-[1.5px] border-line bg-chalk p-1.5">
          <VideoPlayer videoId="FW91v-Y7AEM" start={5} title="Welcome to Zootopia" />
        </div>
        <p className="mx-auto mt-3 max-w-[520px] text-[0.8125rem] leading-[1.7] text-slate md:mt-2 md:text-[0.75rem] md:leading-relaxed">
          A whole city built on the idea that every kind of creature belongs in it. That is the
          picture Let&rsquo;s Conserve keeps in mind.
        </p>
      </section>

      <section className="shell mt-9 pb-7 md:mt-0">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>Read more about him</Chapter>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {ARTICLES.map((a, i) => {
            const tone = ARTICLE_TONES[i % ARTICLE_TONES.length]
            return (
              <a
                key={a.url}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col rounded-[18px] border-[2px] p-4 transition-transform hover:-translate-y-0.5"
                style={{ background: tone.bg, borderColor: tone.edge }}
              >
                <span
                  className="text-[0.625rem] font-bold uppercase tracking-[0.08em]"
                  style={{ color: tone.edge }}
                >
                  {a.source}
                </span>
                <h2 className="mt-1 text-[1rem] leading-snug" style={{ color: tone.ink }}>
                  {a.title}
                </h2>
                <p className="mt-1 text-[0.8125rem]" style={{ color: tone.ink, opacity: 0.85 }}>
                  {a.note}
                </p>
                <span
                  className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[0.75rem] font-bold"
                  style={{ color: tone.edge }}
                >
                  Learn more
                  <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
                </span>
              </a>
            )
          })}
        </div>
      </section>

      <section id="collaboration" className="shell scroll-mt-24 pb-4">
        <article
          className="collab-card relative overflow-hidden rounded-[20px] border-[2px] p-4 md:p-5"
          style={{
            background:
              'linear-gradient(135deg, #e8f0ff 0%, #eae4fb 28%, #ffe9f3 55%, #fff0db 78%, #e6f7ec 100%)',
            borderColor: '#3a63b8',
          }}
        >
          {/* two faint drawn bands so the card reads as art, not a flat fill */}
          <span aria-hidden="true" className="collab-ribbon" />
          <span aria-hidden="true" className="collab-dots" />

          <div className="relative flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3a63b8] px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.08em] text-white">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#fdf1c6]" />
              {COLLAB.eyebrow}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#8a3fb0] bg-[#f7e9ff] px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.08em] text-[#4d1c69]">
              Co-designer and builder
            </span>
          </div>

          <h2 className="relative mt-2 text-[1.125rem] leading-snug md:text-[1.25rem]" style={{ color: '#22303c' }}>
            {COLLAB.name}
          </h2>
          <p className="relative mt-0.5 text-[0.75rem] font-bold" style={{ color: '#3b2870' }}>
            {COLLAB.role}
          </p>

          <div className="relative mt-2 grid gap-2 md:grid-cols-2">
            {COLLAB.body.map((para, i) => (
              <p key={i} className="text-[0.875rem] leading-relaxed" style={{ color: '#22303c' }}>
                {para}
              </p>
            ))}
          </div>

          <div className="relative mt-3 flex flex-wrap items-center gap-2 border-t-[1.5px] pt-3" style={{ borderColor: 'rgba(58, 99, 184, 0.28)' }}>
            {COLLAB.links.map((l, i) => {
              const chip = i === 0
                ? { bg: '#ddf5f0', edge: '#2c8b7d', ink: '#14453c' }
                : { bg: '#fde8f7', edge: '#a63b96', ink: '#5e1a54' }
              return (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 text-[0.75rem] font-bold transition-transform hover:-translate-y-0.5"
                  style={{ background: chip.bg, borderColor: chip.edge, color: chip.ink }}
                >
                  {l.label}
                  <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
                </a>
              )
            })}
          </div>
        </article>
      </section>

      <section className="shell pb-10">
        <div className="card-chalk flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="min-w-0">
            <Chapter tone="dark">Keep it going</Chapter>
            <p className="mt-1 max-w-md text-[0.9375rem] text-leaf-3">
              Let&rsquo;s Conserve is led by Tariq Lawal in collaboration with Abdulhaleem
              Saheed-Yusuf and a growing circle of supporters.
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
