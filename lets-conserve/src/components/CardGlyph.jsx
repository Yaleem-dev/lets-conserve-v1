/* Hand-drawn line glyphs for the flashcards. One glyph per idea, thin single
   stroke, no fill, so it sits on any of the sixteen card tints without a
   coloured box behind it. Every path is drawn on a 24 x 24 grid. */

export const GLYPH_FOR_TERM = {
  'Climate change': 'globe',
  'Global warming': 'thermometer',
  'Greenhouse effect': 'layers',
  'Greenhouse gas': 'cloud',
  'Carbon dioxide': 'molecule',
  Methane: 'flame',
  Emissions: 'factory',
  'Carbon footprint': 'footprint',
  'Carbon sink': 'sink',
  'Net zero': 'target',
  'Carbon neutral': 'balance',
  'Carbon offset': 'exchange',
  'Carbon credit': 'coin',
  'Carbon tax': 'tag',
  'Tipping point': 'cliff',
  'Feedback loop': 'loop',
  'Climate model': 'chart',
  'Pre-industrial': 'hourglass',
  Baseline: 'baseline',
  'Climate anxiety': 'heart',
  'Fossil fuel': 'oil',
  'Renewable energy': 'refresh',
  'Solar power': 'sun',
  'Wind power': 'wind',
  Hydropower: 'wave',
  'Geothermal energy': 'spring',
  Biomass: 'sprout',
  'Energy efficiency': 'bulb',
  'Energy poverty': 'plug',
  'The grid': 'grid',
  'Standby power': 'power',
  'Peak demand': 'mountain',
  Biodiversity: 'butterfly',
  Ecosystem: 'web',
  Habitat: 'nest',
  Deforestation: 'stump',
  Reforestation: 'sapling',
  Afforestation: 'forest',
  Desertification: 'dune',
  Wetland: 'reeds',
  Mangrove: 'mangrove',
  Peatland: 'soil',
  Endangered: 'alert',
  Extinction: 'xcircle',
  'Invasive species': 'beetle',
  Pollinator: 'bee',
  'Keystone species': 'arch',
  'Food web': 'chain',
  'Blue carbon': 'seagrass',
  Rewilding: 'deer',
  'Water scarcity': 'tap',
  Groundwater: 'well',
  Watershed: 'valley',
  Greywater: 'filter',
  Eutrophication: 'algae',
  Microplastic: 'beads',
  Runoff: 'flow',
  'Water table': 'level',
  Drought: 'drought',
  'Circular economy': 'circular',
  Recycling: 'recycle',
  Upcycling: 'upbox',
  Compost: 'compostbin',
  'Single-use plastic': 'bottle',
  Biodegradable: 'leafcycle',
  'Electronic waste': 'laptop',
  'Air quality': 'air',
  'Particulate matter': 'particles',
  'Ozone layer': 'shield',
  'Acid rain': 'rain',
  Greenwashing: 'brush',
  Landfill: 'mound',
  Sustainability: 'sproutcircle',
  Adaptation: 'umbrella',
  Mitigation: 'dam',
  Resilience: 'springtree',
  'Climate justice': 'scales',
  Vulnerability: 'crackshield',
  'Green jobs': 'briefcase',
  'Life cycle assessment': 'cycleloop',
  'Embodied carbon': 'cube',
  'Supply chain emissions': 'truck',
  'Urban heat island': 'city',
  Heatwave: 'heatsun',
  'Just transition': 'bridge',
}

const FALLBACK = {
  climate: 'globe',
  energy: 'bulb',
  nature: 'sprout',
  water: 'drop',
  waste: 'recycle',
  people: 'people',
}

export function glyphFor(card) {
  return GLYPH_FOR_TERM[card.t] || FALLBACK[card.c] || 'globe'
}

const P = (d, k) => <path key={k} d={d} />

const G = {
  globe: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M3.6 12h16.8" />
      <path d="M12 3.6c3.4 3.6 3.4 13.2 0 16.8" />
      <path d="M12 3.6c-3.4 3.6-3.4 13.2 0 16.8" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
    </>
  ),
  wind: (
    <>
      <path d="M3 8h9.5a3 3 0 1 0-3-3" />
      <path d="M3 12h13a3 3 0 1 1-3 3" />
      <path d="M3 16h6.5" />
    </>
  ),
  drop: <path d="M12 3.4c3.8 4.8 5.8 7.4 5.8 10.2a5.8 5.8 0 0 1-11.6 0c0-2.8 2-5.4 5.8-10.2z" />,
  wave: (
    <>
      <path d="M2.5 14.5c2.3-3 4.6-3 6.9 0s4.6 3 6.9 0 3.2-2.6 5.2-1.2" />
      <path d="M2.5 19c2.3-2.6 4.6-2.6 6.9 0s4.6 2.6 6.9 0" />
    </>
  ),
  thermometer: (
    <>
      <path d="M12 4.2a2 2 0 0 1 2 2v8.2a4 4 0 1 1-4 0V6.2a2 2 0 0 1 2-2z" />
      <path d="M12 9.5v7" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.4l8.4 4.2-8.4 4.2L3.6 7.6 12 3.4z" />
      <path d="M3.6 12L12 16.2 20.4 12" />
      <path d="M3.6 16.4L12 20.6l8.4-4.2" />
    </>
  ),
  cloud: <path d="M7.4 18.2h9.4a3.9 3.9 0 0 0 .4-7.8A5.4 5.4 0 0 0 7 9.2a4.6 4.6 0 0 0 .4 9z" />,
  molecule: (
    <>
      <circle cx="7" cy="8" r="2.1" />
      <circle cx="16.8" cy="6.8" r="2.1" />
      <circle cx="12" cy="16.4" r="2.1" />
      <path d="M8.7 9.1l1.9 5.6M15.4 8.2l-2.1 6.3M9.1 7.7l5.6-.6" />
    </>
  ),
  flame: (
    <>
      <path d="M12 3.6c3.4 3 5 5.6 5 8.6a5 5 0 0 1-10 0c0-1.8.8-3.2 2-4.6.4 1.4 1.2 2.2 2.2 2.4-.2-2.2.2-4 .8-6.4z" />
    </>
  ),
  factory: (
    <>
      <path d="M3.4 20.4h17.2" />
      <path d="M4 20.4V12l4.4 2.6V12l4.4 2.6V8h3.2l1.2 3.6h3.4v8.8" />
      <path d="M8.4 6.4c0-1.4 1-1.4 1-2.8M12.4 5.4c0-1.2 1-1.2 1-2.4" />
    </>
  ),
  footprint: (
    <>
      <path d="M10.4 20.2c-2.2 0-3.4-1.8-3.4-3.8 0-3 1.8-8 4.4-8 2 0 2.6 2.4 2.6 4.4 0 3.2-1.4 7.4-3.6 7.4z" />
      <circle cx="16.4" cy="6.6" r="1.1" />
      <circle cx="18.6" cy="9.4" r="1.1" />
    </>
  ),
  sink: (
    <>
      <path d="M12 3.4v8.8" />
      <path d="M8.4 8.6L12 12.2l3.6-3.6" />
      <path d="M4 15v2.8a2.4 2.4 0 0 0 2.4 2.4h11.2A2.4 2.4 0 0 0 20 17.8V15" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="3.4" />
    </>
  ),
  balance: (
    <>
      <path d="M12 4v16M7 20h10" />
      <path d="M4.6 8h14.8" />
      <path d="M4.6 8L2 14h5.2L4.6 8zM19.4 8L16.8 14H22L19.4 8z" />
    </>
  ),
  exchange: (
    <>
      <path d="M4 8.4h12.6" />
      <path d="M13.4 5.2l3.2 3.2-3.2 3.2" />
      <path d="M20 15.6H7.4" />
      <path d="M10.6 12.4L7.4 15.6l3.2 3.2" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.6v8.8" />
      <path d="M14.4 9.6H10.4a1.8 1.8 0 0 0 0 3.6h3.2a1.8 1.8 0 0 1 0 3.6H9.6" />
    </>
  ),
  tag: (
    <>
      <path d="M3.8 11.4V4.6h6.8l9.6 9.6-6.8 6.8L3.8 11.4z" />
      <circle cx="7.4" cy="8.2" r="1.2" />
    </>
  ),
  cliff: (
    <>
      <path d="M3 20.2h5.6l2.2-6.4 3 4.2 2.2-3.2 5 5.4" />
      <path d="M17.6 5.4l2.8 2.8-2.8 2.8" />
      <path d="M20 8.2h-6.6" />
    </>
  ),
  loop: (
    <>
      <path d="M5.2 12a6.8 6.8 0 0 1 11.6-4.8" />
      <path d="M17 4.4v3.4h-3.4" />
      <path d="M18.8 12a6.8 6.8 0 0 1-11.6 4.8" />
      <path d="M7 19.6v-3.4h3.4" />
    </>
  ),
  chart: (
    <>
      <path d="M3.6 20.2h16.8" />
      <path d="M3.6 20.2V4.2" />
      <path d="M6 16.4l4.2-5.2 3 2.8 5.4-7" />
    </>
  ),
  hourglass: (
    <>
      <path d="M7 3.4h10M7 20.6h10" />
      <path d="M7 3.4c0 4.2 5 5.2 5 8.6s-5 4.4-5 8.6" />
      <path d="M17 3.4c0 4.2-5 5.2-5 8.6s5 4.4 5 8.6" />
    </>
  ),
  baseline: (
    <>
      <path d="M3.4 17.6h17.2" />
      <path d="M6.4 17.6v-4.2M11.6 17.6v-7.4M16.8 17.6V6.8" />
    </>
  ),
  heart: <path d="M12 20.2s-7.4-4.6-7.4-9.4A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.4 2.8c0 4.8-7.4 9.4-7.4 9.4z" />,
  oil: (
    <>
      <path d="M12 3.4c3.6 4.6 5.6 7.2 5.6 10a5.6 5.6 0 0 1-11.2 0c0-2.8 2-5.4 5.6-10z" />
      <path d="M8.6 13.4h6.8" />
    </>
  ),
  refresh: (
    <>
      <path d="M19.8 12a7.8 7.8 0 1 1-2.6-5.8" />
      <path d="M20.2 4.4v4h-4" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 20.8v-8" />
      <path d="M12 12.8c0-3.8 2.8-5.8 6.8-5.8 0 3.8-3 5.8-6.8 5.8z" />
      <path d="M12 15c0-3-2.6-5-6-5 0 3 2.6 5 6 5z" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 17.8h6M10 20.4h4" />
      <path d="M12 3.4a5.8 5.8 0 0 1 3.4 10.5v1.9H8.6v-1.9A5.8 5.8 0 0 1 12 3.4z" />
    </>
  ),
  plug: (
    <>
      <path d="M9.2 3.4v4.4M14.8 3.4v4.4" />
      <path d="M6.4 7.8h11.2v3.4a5.6 5.6 0 0 1-11.2 0V7.8z" />
      <path d="M12 16.8v3.8" />
    </>
  ),
  grid: (
    <>
      <rect x="3.8" y="3.8" width="7" height="7" rx="1" />
      <rect x="13.2" y="3.8" width="7" height="7" rx="1" />
      <rect x="3.8" y="13.2" width="7" height="7" rx="1" />
      <rect x="13.2" y="13.2" width="7" height="7" rx="1" />
    </>
  ),
  power: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 6.8v5.4" />
    </>
  ),
  mountain: <path d="M2.8 19.4l6.2-10.4 4 6 3-4 5.2 8.4z" />,
  butterfly: (
    <>
      <path d="M12 7.6v9.6" />
      <path d="M12 9.4C9.2 4.2 3.4 4.4 3.4 9.2c0 4 5.6 6 8.6 3.2" />
      <path d="M12 9.4c2.8-5.2 8.6-5 8.6-.2 0 4-5.6 6-8.6 3.2" />
      <path d="M10.4 6.6L9 4.4M13.6 6.6L15 4.4" />
    </>
  ),
  web: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3.6v16.8M3.6 12h16.8" />
    </>
  ),
  nest: (
    <>
      <path d="M4.2 13.6c0 3.6 3.5 6.2 7.8 6.2s7.8-2.6 7.8-6.2" />
      <path d="M6 13.6c0-3 2.7-5 6-5s6 2 6 5" />
      <path d="M9.4 8.8c.6-1.6 1.6-2.4 2.6-2.4s2 .8 2.6 2.4" />
    </>
  ),
  stump: (
    <>
      <path d="M6.4 20.6v-6.2h11.2v6.2" />
      <path d="M6.4 14.4a5.6 3.4 0 0 1 11.2 0" />
      <path d="M9.6 17.4h4.8" />
    </>
  ),
  sapling: (
    <>
      <path d="M12 20.8V9.4" />
      <path d="M12 12.6c-3.2 0-5.4-2.2-5.4-5.4 3.2 0 5.4 2.2 5.4 5.4z" />
      <path d="M12 15.4c3.2 0 5.4-2.2 5.4-5.4-3.2 0-5.4 2.2-5.4 5.4z" />
    </>
  ),
  forest: (
    <>
      <path d="M7 20.6V16M17 20.6V17.4M12 20.6v-4.4" />
      <path d="M7 16l-3.6-5.8h7.2L7 16z" />
      <path d="M7 10.8L4.2 6h5.6L7 10.8z" />
      <path d="M17 17.4l-3.4-5.4h6.8L17 17.4z" />
    </>
  ),
  dune: (
    <>
      <path d="M2.8 19.4h18.4" />
      <path d="M3.4 15.2c3.4-4.6 6.4-4.6 9.2-.8" />
      <path d="M11.6 19.4c2.6-5 5.4-5.6 9-1.6" />
    </>
  ),
  reeds: (
    <>
      <path d="M7.4 20.6V9" />
      <path d="M7.4 9c-1.8 0-2.8-1.8-2.8-3.8 2 0 2.8 1.8 2.8 3.8z" />
      <path d="M12.2 20.6V6.8" />
      <path d="M12.2 6.8c1.8 0 2.8-1.6 2.8-3.4-2 0-2.8 1.6-2.8 3.4z" />
      <path d="M16.8 20.6v-8" />
      <path d="M3.4 20.6h17.2" />
    </>
  ),
  mangrove: (
    <>
      <path d="M12 21V12.4" />
      <path d="M12 12.4c-3.6 0-5.8 2.8-7.6 8.6" />
      <path d="M12 12.4c3.6 0 5.8 2.8 7.6 8.6" />
      <path d="M12 12.4L5.6 8M12 12.4L18.4 8" />
      <path d="M12 8.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z" />
    </>
  ),
  soil: (
    <>
      <path d="M3.4 8.4h17.2M3.4 13.4h17.2M3.4 18.4h17.2" />
      <path d="M8 4.4v4M16 15.4v3" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.6l8.4 16.2H3.6L12 3.6z" />
      <path d="M12 9.4v4.4" />
      <path d="M12 16.4v.6" />
    </>
  ),
  xcircle: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M8.6 8.6l6.8 6.8M15.4 8.6l-6.8 6.8" />
    </>
  ),
  beetle: (
    <>
      <ellipse cx="12" cy="14" rx="4.8" ry="5.8" />
      <path d="M12 8.2V4.4" />
      <path d="M7.6 5.4l2 2M16.4 5.4l-2 2" />
      <path d="M7.2 12.4h2M14.8 12.4h2M7.6 16h2M14.4 16h2" />
      <path d="M12 9.4v9" />
    </>
  ),
  bee: (
    <>
      <ellipse cx="12" cy="13.6" rx="4.4" ry="5.6" />
      <ellipse cx="6.6" cy="9.4" rx="2.2" ry="1.6" />
      <ellipse cx="17.4" cy="9.4" rx="2.2" ry="1.6" />
      <path d="M8 11.6h8M8.4 15h7.2" />
      <path d="M12 8V5.4" />
    </>
  ),
  arch: (
    <>
      <path d="M3.6 20.4V11a8.4 8.4 0 0 1 16.8 0v9.4" />
      <path d="M3.6 20.4h16.8" />
      <path d="M9.6 7.6h4.8l1 3.4H8.6l1-3.4z" />
    </>
  ),
  chain: (
    <>
      <path d="M10 12a2.6 2.6 0 0 1 2.6-2.6h1.8a2.6 2.6 0 0 1 0 5.2h-.9" />
      <path d="M14 12a2.6 2.6 0 0 1-2.6 2.6H9.6a2.6 2.6 0 0 1 0-5.2h.9" />
    </>
  ),
  seagrass: (
    <>
      <path d="M8 20.6c0-6.4 1.8-9.8 2.2-13.6" />
      <path d="M12 20.6c0-7 .4-11 2.8-15.2" />
      <path d="M16.2 20.6c0-5.2-1-8.6-3-11.6" />
      <path d="M3.4 20.6h17.2" />
    </>
  ),
  deer: (
    <>
      <path d="M12 20.6v-5.2" />
      <path d="M8.6 20.6v-4.4M15.4 20.6v-4.4" />
      <path d="M9.2 9.4c0-2 1.2-3.4 2.8-3.4s2.8 1.4 2.8 3.4c0 3-1.2 5.6-2.8 5.6s-2.8-2.6-2.8-5.6z" />
      <path d="M9.6 6.4L7 3.6M14.4 6.4L17 3.6" />
      <path d="M7 4.8l1.4 1.6M17 4.8l-1.4 1.6" />
    </>
  ),
  tap: (
    <>
      <path d="M6.4 10.4h3.8V6.2h3.6v4.2h3.8v9.2a2 2 0 0 1-2 2H8.4a2 2 0 0 1-2-2v-9.2z" />
      <path d="M10.2 15.4v1.4" />
    </>
  ),
  well: (
    <>
      <path d="M5 20.6V8.4h14v12.2" />
      <path d="M5 8.4L12 4.2l7 4.2" />
      <path d="M9.4 20.6v-4.8h5.2v4.8" />
      <path d="M12 8.4v3.8" />
    </>
  ),
  valley: (
    <>
      <path d="M2.8 17.6l6-8.8 4 5.4 3-3.2 5.4 6.6" />
      <path d="M12 8.8v8.8" />
    </>
  ),
  filter: (
    <>
      <path d="M3.6 5h16.8l-6.4 7.4v7l-4 2v-9L3.6 5z" />
    </>
  ),
  algae: (
    <>
      <circle cx="8.4" cy="9.4" r="2.4" />
      <circle cx="15.4" cy="8.2" r="2" />
      <circle cx="12.4" cy="14.2" r="2.2" />
      <path d="M3.6 19.6c2.4-1.6 4.4-1.6 6.8 0s4.4 1.6 6.8 0" />
    </>
  ),
  beads: (
    <>
      <circle cx="7.6" cy="8.4" r="2.2" />
      <circle cx="14.4" cy="7.4" r="1.6" />
      <circle cx="10.4" cy="13.6" r="2.6" />
      <circle cx="17" cy="13.4" r="1.8" />
      <circle cx="13.4" cy="18.6" r="2" />
    </>
  ),
  flow: (
    <>
      <path d="M3.6 6.4c4 0 4 5.6 8 5.6s4 5.6 8 5.6" />
      <path d="M17 14.4l3 3.2-3 3.2" />
      <path d="M6 12.4l3-1.6" />
    </>
  ),
  level: (
    <>
      <path d="M3.4 8.6h17.2" strokeDasharray="2 2.4" />
      <path d="M3.4 13.2h17.2" />
      <path d="M3.4 17.8h17.2" />
      <path d="M8 4.4v6.2" />
    </>
  ),
  drought: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M9 2.8v1.4M9 11.8v1.4M3.8 8h1.4M12.8 8h1.4M5.2 4.2l1 1M12.8 11.8l1 1M12.8 4.2l-1 1M5.2 11.8l1-1" />
      <path d="M13.6 15.4l3 3-2 1.6" />
      <path d="M16.4 13.6v7.4" />
    </>
  ),
  circular: (
    <>
      <path d="M5 9.4a7.4 7.4 0 0 1 12.6-2" />
      <path d="M19.4 4.2v4.2h-4.2" />
      <path d="M19 14.6a7.4 7.4 0 0 1-12.6 2" />
      <path d="M4.6 19.8v-4.2h4.2" />
    </>
  ),
  recycle: (
    <>
      <path d="M12 4.2l3.6 6.2H8.4L12 4.2z" />
      <path d="M4.4 16.4l1.4-6.2 3.4 4-4.8 2.2z" />
      <path d="M19.6 16.4l-4.8-2.2 3.4-4 1.4 6.2z" />
      <path d="M8 20.4h8" />
    </>
  ),
  upbox: (
    <>
      <rect x="4" y="4.4" width="16" height="15.6" rx="2.2" />
      <path d="M12 16.4V8.8" />
      <path d="M8.8 12L12 8.8l3.2 3.2" />
    </>
  ),
  compostbin: (
    <>
      <path d="M6 8.2h12l-1.4 12.2H7.4L6 8.2z" />
      <path d="M9 8.2V5h6v3.2" />
      <path d="M10.4 11.8v5M13.6 11.8v5" />
    </>
  ),
  bottle: (
    <>
      <path d="M10.2 3.4h3.6v2.6l1.6 2.2v12.2H8.6V8.2l1.6-2.2V3.4z" />
      <path d="M8.6 12.2h6.8" />
    </>
  ),
  leafcycle: (
    <>
      <path d="M5.4 18.6c-1.4-4.6.8-9.4 5.6-11.4 2.2-.9 4.4-.8 6.4-.2" />
      <path d="M13.4 17.2c-3.8.8-7.2-1-8-4.4 3.2-1.4 6.6.4 8 4.4z" />
      <path d="M17.4 7l1 4-4-1" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="10.4" rx="1.6" />
      <path d="M2.4 18.4h19.2" />
      <path d="M10 8.4h4" />
    </>
  ),
  air: (
    <>
      <path d="M3.6 7.4h8.8a2.8 2.8 0 1 0-2.8-2.8" />
      <path d="M3.6 12.6h12a2.8 2.8 0 1 1-2.8 2.8" />
      <path d="M3.6 17.6h5.6" />
    </>
  ),
  particles: (
    <>
      <circle cx="6.6" cy="7.4" r="1.3" />
      <circle cx="12.4" cy="5.8" r="1" />
      <circle cx="17.6" cy="8.6" r="1.4" />
      <circle cx="9" cy="13" r="1.6" />
      <circle cx="15.4" cy="14.4" r="1.2" />
      <circle cx="6.2" cy="18.2" r="1.2" />
      <circle cx="12.6" cy="19" r="1.5" />
      <circle cx="18.4" cy="17.6" r="1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.4l7 2.8v6c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9v-6l7-2.8z" />
    </>
  ),
  rain: (
    <>
      <path d="M7.6 14.4h9a3.6 3.6 0 0 0 .4-7.2A5 5 0 0 0 7.2 6a4.2 4.2 0 0 0 .4 8.4z" />
      <path d="M8.6 17.4l-1 3M12.4 17.4l-1 3M16.2 17.4l-1 3" />
    </>
  ),
  brush: (
    <>
      <path d="M14.4 3.8l5.8 5.8-7.8 7.8H8l-2.4 2.8 2.8-4.4v-4l6-7.4z" />
      <path d="M13.4 6.6l4 4" />
    </>
  ),
  mound: (
    <>
      <path d="M2.8 20.2h18.4" />
      <path d="M4.4 20.2c2.8-6.4 5.4-8.4 7.6-8.4s4.8 2 7.6 8.4" />
      <path d="M10.4 15.6l1.6 2 1.6-2" />
    </>
  ),
  sproutcircle: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 16.8v-5" />
      <path d="M12 11.8c0-2.6 1.8-4.2 4.4-4.2 0 2.6-1.8 4.2-4.4 4.2z" />
      <path d="M12 13.4c0-2-1.6-3.4-3.8-3.4 0 2 1.6 3.4 3.8 3.4z" />
    </>
  ),
  umbrella: (
    <>
      <path d="M3 12.4a9 9 0 0 1 18 0H3z" />
      <path d="M12 12.4v5.8a2.6 2.6 0 0 0 5.2 0" />
      <path d="M12 3.4v1" />
    </>
  ),
  dam: (
    <>
      <path d="M4 20.6V8.4h16v12.2" />
      <path d="M4 13.2h16" />
      <path d="M8.6 8.4v4.8M15.4 8.4v4.8" />
      <path d="M8 2.8c1.4 1.4 1.4 2.8 0 4.2M12 2.8c1.4 1.4 1.4 2.8 0 4.2M16 2.8c1.4 1.4 1.4 2.8 0 4.2" />
    </>
  ),
  springtree: (
    <>
      <path d="M12 20.6V9.4" />
      <path d="M12 13.4c-2.6-2.4-5.4-2.4-7.4.4" />
      <path d="M12 16.4c2.6-2.4 5.4-2.4 7.4.4" />
      <path d="M12 9.4a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z" />
    </>
  ),
  scales: (
    <>
      <path d="M12 4v15.4M7.4 19.4h9.2" />
      <path d="M4.4 7.6h15.2" />
      <path d="M4.4 7.6L2 13.4h4.8L4.4 7.6zM19.6 7.6l-2.4 5.8H22l-2.4-5.8z" />
      <path d="M6.4 13.4a2.4 2.4 0 0 0 4.8 0M17.2 13.4a2.4 2.4 0 0 0 4.8 0" />
    </>
  ),
  crackshield: (
    <>
      <path d="M12 3.4l7 2.8v6c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9v-6l7-2.8z" />
      <path d="M12 4.4l-1.6 5.2 3 1.8-2 3.4 1.4 2.4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.4" y="7.6" width="17.2" height="11.8" rx="2" />
      <path d="M9 7.6V5.4h6v2.2" />
      <path d="M3.4 12.4h17.2" />
      <path d="M12 11.4v2" />
    </>
  ),
  cycleloop: (
    <>
      <path d="M5.6 10.4a7.4 7.4 0 0 1 12-3.4" />
      <path d="M17.6 3.6v3.8h-3.8" />
      <path d="M18.4 13.6a7.4 7.4 0 0 1-12 3.4" />
      <path d="M6.4 20.4v-3.8h3.8" />
      <circle cx="12" cy="12" r="1.4" />
    </>
  ),
  cube: (
    <>
      <path d="M12 3.4l8 4.4v9L12 20.6l-8-4.4v-9l8-4.4z" />
      <path d="M12 12l8-4.2M12 12v8.6M12 12L4 7.8" />
    </>
  ),
  truck: (
    <>
      <path d="M2.6 7.4h10.8v9H2.6z" />
      <path d="M13.4 10.4h3.8l3.2 3.4v2.6h-7" />
      <circle cx="6.6" cy="18.4" r="1.8" />
      <circle cx="16.6" cy="18.4" r="1.8" />
    </>
  ),
  city: (
    <>
      <path d="M2.6 20.6h18.8" />
      <path d="M4.6 20.6V9.4h4.2v11.2" />
      <path d="M10.6 20.6V5h4.6v15.6" />
      <path d="M17 20.6v-7.6h3v7.6" />
      <path d="M12 8.4v1M12 11.6v1M6.6 12.4v1M6.6 15.4v1" />
    </>
  ),
  heatsun: (
    <>
      <circle cx="10" cy="9.4" r="3.4" />
      <path d="M10 3.4v1.4M10 13.8v1.4M4 9.4h1.4M14.6 9.4h1.4M5.6 5l1 1M13.4 12.8l1 1M14.4 5l-1 1M5.6 13.8l1-1" />
      <path d="M16.6 12.4v6.4a2.6 2.6 0 0 0 5.2 0V9.4" />
      <path d="M21.4 6.6v3.4h-3" />
    </>
  ),
  bridge: (
    <>
      <path d="M2.8 18.4c0-8.4 18.4-8.4 18.4 0" />
      <path d="M2.8 18.4h18.4" />
      <path d="M6.6 18.4v-4.6M12 18.4v-6.8M17.4 18.4v-4.6" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.4" r="2.8" />
      <path d="M3.6 19.4a5.4 5.4 0 0 1 10.8 0" />
      <circle cx="16.6" cy="9.6" r="2.2" />
      <path d="M14 19.4a4.6 4.6 0 0 1 6.6-4.2" />
    </>
  ),
}

export default function CardGlyph({ name, color = 'currentColor', className = 'h-5 w-5', strokeWidth = 1.5 }) {
  const shape = G[name] || G.globe
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shape}
    </svg>
  )
}
