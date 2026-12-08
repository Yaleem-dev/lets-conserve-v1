/* ------------------------------------------------------------------
   Let's Conserve v3 content layer.
   Every entry carries an `art` key mapped to a topic-matched doodle
   scene (water, waste, forest, energy, transport, climate, garden,
   community, learn, explore).
------------------------------------------------------------------ */

export const APP_DESCRIPTION = 'Your personal guide for eco-action'

/* One place for the links the buttons, the journal and the founder page share. */
export const DONATE_URL =
  'https://www.oncrowdr.com/explore/c/make-taking-action-to-conserve-the-earth-more-accesible'
export const MATTIE_URL = 'https://mattiespeacefoundation.org/about-mattie-stepanek'
export const CONTACT_EMAIL = 'team-tariqlawal@proton.me'

/* -------------------------------- LEARN ---------------------------- */

export const learnCategories = ['All', 'Climate', 'Nature', 'Ocean', 'Geography', 'Waste', 'Forests']

export const learnTopics = [
  {
    id: 'climate',
    title: 'Climate, simply',
    category: 'Climate',
    art: 'climate',
    lede: 'Burning fuel traps heat.',
    points: [
      'The air held 422.8 parts per million of carbon dioxide in 2024, the highest in the modern record.',
      'The ocean has taken up more than 90 percent of the extra heat trapped so far.',
      'Carbon dioxide stays in the air for centuries, so today\u2019s emissions outlive the people who release them.',
    ],
    fact: 'Methane traps far more heat per molecule but clears in decades, so cutting it slows warming fastest.',
    source: 'https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide',
  },
  {
    id: 'biodiversity',
    title: 'Why variety matters',
    category: 'Nature',
    art: 'garden',
    lede: 'More threads, stronger web.',
    points: [
      'Around one million species are threatened worldwide.',
      'Habitat loss leads, then hunting and pollution.',
      'Native plants help fastest, anywhere you live.',
    ],
    fact: 'Three quarters of the land surface has been visibly altered by people.',
  },
  {
    id: 'pollution',
    title: 'Air, water, plastic',
    category: 'Waste',
    art: 'water',
    lede: 'The worst of it is unseen.',
    points: [
      '99 percent of people breathe air above WHO limits.',
      'Roughly 11 million tonnes of plastic reach the sea yearly.',
      'Sorting waste is the cheapest fix there is.',
    ],
    fact: 'One plastic bottle becomes thousands of pieces, never a bottle again.',
  },
  {
    id: 'circular',
    title: 'Nothing is rubbish',
    category: 'Waste',
    art: 'waste',
    lede: 'Keep it in use, then again.',
    points: [
      'Only a small share of what we make is truly circular.',
      'Repair beats replace, in Lagos or Lisbon.',
      'Waste pickers keep cities running everywhere.',
    ],
    fact: 'Two more years of phone life saves the minerals inside it.',
  },
  {
    id: 'forests',
    title: 'Forests and loss',
    category: 'Forests',
    art: 'forest',
    lede: 'A forest holds four things at once.',
    points: [
      'Tropical primary forest keeps vanishing at around 11 football fields a minute.',
      'Fuelwood and farmland drive most of it.',
      'Mangroves shelter coastlines on every continent.',
    ],
    fact: 'A forest holds carbon, water, soil and species in one place.',
  },
  {
    id: 'ocean',
    title: 'One shared ocean',
    category: 'Ocean',
    art: 'water',
    lede: 'Every river ends up here.',
    points: [
      'The ocean covers about 71 percent of the planet and has absorbed more than 90 percent of the heat trapped since 1970.',
      'At least half of the oxygen in the air is made in the sea, mostly by drifting plankton.',
      'Coral reefs cover under 1 percent of the sea floor yet shelter about a quarter of all marine species.',
    ],
    fact: 'Seawater is about 30 percent more acidic than before the industrial revolution, which eats into the shells small sea animals build.',
    source: 'https://science.nasa.gov/earth/explore/the-ocean-and-climate-change/',
  },
  {
    id: 'geography',
    title: 'Place shapes the choice',
    category: 'Geography',
    art: 'place',
    lede: 'Where you live decides what helps.',
    points: [
      'Coasts take the first hit from storms.',
      'Mountains store water for the cities below.',
      'Dry regions feel a small shift first.',
    ],
    fact: 'A river running through five nations is only as clean as its furthest source.',
  },
  {
    id: 'warmest-year',
    title: 'The warmest year on record',
    category: 'Climate',
    art: 'climate',
    imageKey: 'climate',
    lede: 'One hot year, one long trend.',
    points: [
      '2024 was the warmest year in the global record, about 1.55 degrees Celsius above the 1850 to 1900 average.',
      'A single hot year does not settle a long run average, which is what climate targets track.',
      'What people notice is the pattern across years: hotter spells, heavier rain, longer dry stretches.',
    ],
    fact: 'Records keep breaking because the baseline keeps rising, not because one summer was unlucky.',
    source: 'https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level',
  },
  {
    id: 'methane-fast',
    title: 'The gas that clears fast',
    category: 'Climate',
    art: 'energy',
    imageKey: 'climate',
    lede: 'Methane is a short, sharp lever.',
    points: [
      'Methane traps far more heat per molecule than carbon dioxide does.',
      'It breaks down in about a decade, while carbon dioxide lingers for centuries.',
      'Plugging leaks from gas pipes, landfills and livestock slows warming soonest.',
    ],
    fact: 'Short lived gases work like a brake; carbon dioxide sets the direction of travel.',
    source: 'https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide',
  },
  {
    id: 'pollinators',
    title: 'Who feeds the harvest',
    category: 'Nature',
    art: 'pollinator',
    imageKey: 'biodiversity',
    lede: 'Pollinators are unpaid farm staff.',
    points: [
      'About three quarters of the world leading food crops depend at least partly on animal pollination.',
      'Pollinators need flowers across the whole season, not one burst in spring.',
      'A pot of local flowers and fewer sprays help wherever you live.',
    ],
    fact: 'Some crops set far more fruit with pollinators present than without them.',
    source: 'https://www.ipbes.net/article/press-release-pollinators-vital-our-food-supply-under-threat',
  },
  {
    id: 'hot-street',
    title: 'Why your street runs hotter',
    category: 'Geography',
    art: 'place',
    imageKey: 'geography',
    lede: 'Paving holds the day.',
    points: [
      'Roads and roofs soak up heat and release it slowly, so cities stay warm after sunset.',
      'Tree shade and pale surfaces cool a street measurably.',
      'Local heat maps and planting plans show where shade helps most.',
    ],
    fact: 'One city can hold several different microclimates, block by block.',
    source: 'https://www.epa.gov/heatislands',
  },
  {
    id: 'acid-sea',
    title: 'The sea turns sour, slowly',
    category: 'Ocean',
    art: 'water',
    imageKey: 'ocean',
    lede: 'Carbon changes the water itself.',
    points: [
      'The ocean absorbs carbon dioxide, which forms a weak acid in seawater.',
      'Surface pH has fallen about 0.1 units since the industrial era, roughly a 30 percent rise in acidity.',
      'Corals, oysters and plankton build shells from the same chemistry that is shifting.',
    ],
    fact: 'Acidification arrives alongside warming, so marine life absorbs both at once.',
    source: 'https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification',
  },
  {
    id: 'ewaste',
    title: 'The drawer of old phones',
    category: 'Waste',
    art: 'waste',
    imageKey: 'circular',
    lede: 'Old devices are still materials.',
    points: [
      'The world generated a record 62 million tonnes of electronic waste in 2022.',
      'Only about 22.3 percent was documented as formally collected and recycled.',
      'Keeping a phone two extra years avoids most of the carbon spent making a new one.',
    ],
    fact: 'Electronic waste is growing about five times faster than the systems that recycle it.',
    source: 'https://ewastemonitor.info/the-global-e-waste-monitor-2024/',
  },
  {
    id: 'food-waste',
    title: 'Food that is grown and binned',
    category: 'Waste',
    art: 'harvest',
    imageKey: 'pollution',
    lede: 'Waste starts long before the bin.',
    points: [
      'About 1.05 billion tonnes of food were wasted in 2022, close to a fifth of what reached consumers.',
      'Food that is never eaten accounts for roughly 8 to 10 percent of global greenhouse gas emissions.',
      'Planning meals and eating leftovers beats composting, which comes after.',
    ],
    fact: 'Throwing food away throws away the water, fuel and land used to grow it.',
    source: 'https://www.unep.org/resources/publication/food-waste-index-report-2024',
  },
  {
    id: 'forest-sponge',
    title: 'Forests are sponges',
    category: 'Forests',
    art: 'forest',
    imageKey: 'forests',
    lede: 'Trees slow the rain down.',
    points: [
      'A canopy breaks rainfall so water soaks in instead of running off.',
      'Roots hold soil, so slopes lose less ground in heavy rain.',
      'Keeping a standing tree usually shelters and cools more than planting a new one.',
    ],
    fact: 'Forests shade streams, keeping the water cooler for fish and insects.',
  },
  {
    id: 'coasts-first',
    title: 'Coasts take it first',
    category: 'Geography',
    art: 'water',
    imageKey: 'geography',
    lede: 'The shoreline is the front door.',
    points: [
      'Storms push water inland hardest where land is low and close to sea level.',
      'Wetlands, dunes and mangroves absorb wave energy before it reaches houses.',
      'Knowing your local flood map and evacuation route is practical preparation.',
    ],
    fact: 'Soft shorelines often cost less to repair than concrete walls.',
    source: 'https://www.ready.gov/floods',
  },
  {
    id: 'air-and-climate',
    title: 'Air quality and climate',
    category: 'Climate',
    art: 'transport',
    imageKey: 'pollution',
    lede: 'Two problems, shared causes.',
    points: [
      'Burning fuel releases the gases that warm the climate and the particles that harm lungs.',
      'Cleaning up one usually improves the other.',
      'Live air quality readings tell you when to move exercise indoors.',
    ],
    fact: 'The particles small enough to reach the bloodstream come mostly from combustion.',
    source: 'https://www.iqair.com/world-air-quality',
  },
  {
    id: 'soil-alive',
    title: 'Soil is alive',
    category: 'Nature',
    art: 'garden',
    imageKey: 'biodiversity',
    lede: 'A handful is an ecosystem.',
    points: [
      'A teaspoon of healthy soil can hold billions of microorganisms.',
      'Fungi and roots trade sugar and water underground all season.',
      'Mulch and compost feed that community; bare soil bakes and washes away.',
    ],
    fact: 'Covered soil keeps water; bare soil sheds it.',
  },
  {
    id: 'shade',
    title: 'Shade is infrastructure',
    category: 'Forests',
    art: 'outdoors',
    imageKey: 'forests',
    lede: 'Trees are cooling equipment.',
    points: [
      'Shade lowers surface temperature far more than an awning in the same spot.',
      'Street trees cut the heat a pavement stores during the day.',
      'Watering and protecting young trees is what makes them survive.',
    ],
    fact: 'The biggest gains come from keeping the trees already standing.',
  },
]

export const facts = [
  {
    text: 'The world generated 62 million tonnes of electronic waste in 2022, and only about a fifth of it was formally recycled.',
  },
  {
    text: 'About 1.05 billion tonnes of food were wasted in 2022, close to a fifth of the food that reached consumers.',
  },
  {
    text: 'Surface ocean water has become roughly 30 percent more acidic since the industrial era.',
  },
  {
    text: '2024 was the warmest year in the global record, about 1.55 degrees Celsius above the 1850 to 1900 average.',
  },
  {
    text: 'Roughly three quarters of the world leading food crops depend at least partly on animal pollination.',
  },
  {
    text: 'Paved streets and roofs release stored heat overnight, so cities often stay warmer than nearby countryside after dark.',
  },
  {
    text: 'Half of the world\u2019s mangrove ecosystems are at risk of collapse, and they shelter coastlines on every continent.',
    art: 'forest',
    img: '/art/fact-mangrove.webp',
    alt: 'Mangrove roots standing in calm turquoise water at low tide',
  },
  {
    text: 'The coco de mer palm grows wild on two Seychelles islands and makes the biggest seed of any plant. It is Endangered.',
    art: 'garden',
    img: '/art/fact-coco.webp',
    alt: 'Giant fan palms over mossy granite on a Seychelles island',
  },
  {
    text: 'Almost everyone on Earth, 99 percent of us, breathes air that breaks WHO limits.',
    art: 'climate',
    img: '/art/fact-air.webp',
    alt: 'City skyline fading into dawn haze and smog',
  },
  {
    text: 'Tropical primary forest is still lost at about 11 football fields every minute, mostly for farmland.',
    art: 'water',
    img: '/art/fact-forest.webp',
    alt: 'Dense rainforest meeting cleared farmland at the forest edge',
  },
]

export const quizQuestions = [
  {
    q: 'The triple planetary crisis is?',
    options: ['Climate, nature loss, pollution', 'Water, debt, migration', 'Noise, light, heat'],
    answer: 0,
    why: 'Climate change, biodiversity loss, pollution and waste.',
  },
  {
    q: 'Recent warming comes mostly from?',
    options: ['The sun', 'Burning fossil fuel', 'Volcanoes'],
    answer: 1,
    why: 'Coal, oil and gas release carbon dioxide.',
  },
  {
    q: 'Circular economy means?',
    options: ['Recycle later', 'Keep materials in use', 'Buy local only'],
    answer: 1,
    why: 'Design for repair and reuse, recycle last.',
  },
  {
    q: 'Best garden move for pollinators?',
    options: ['Native flowers', 'Shorter grass', 'More insecticide'],
    answer: 0,
    why: 'Native plants feed local insects.',
  },
  {
    q: 'Main long lived gas from fossil fuel?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen'],
    answer: 1,
    why: 'That is why net zero targets focus on it.',
  },
  {
    q: 'Which gas warms the most per molecule?',
    options: ['Carbon dioxide', 'Methane', 'Nitrogen'],
    answer: 1,
    why: 'Methane traps far more heat, though it leaves the air faster.',
  },
  {
    q: 'Best use for food scraps?',
    options: ['Bin them', 'Compost or feed animals', 'Flush them'],
    answer: 1,
    why: 'Compost returns nutrients instead of making landfill gas.',
  },
  {
    q: 'What keeps a coastline calm in a storm?',
    options: ['Seawalls', 'Mangroves and reefs', 'Dredging'],
    answer: 1,
    why: 'Living barriers absorb wave energy and rebuild themselves.',
  },
  {
    q: 'Which choice cuts a flight footprint most?',
    options: ['A train for the same trip', 'A bigger plane', 'An extra bag'],
    answer: 0,
    why: 'Rail is far lighter per passenger kilometre than flying.',
  },
  {
    q: 'A rewilded patch of city grass usually brings?',
    options: ['Fewer insects', 'More pollinators', 'More heat'],
    answer: 1,
    why: 'Longer grass and native flowers feed insects and cool the ground.',
  },
  {
    q: 'The biggest share of a phone carbon footprint sits in?',
    options: ['Charging it', 'Making it', 'Sending texts'],
    answer: 1,
    why: 'Manufacture and mining dominate, so repair beats replacing.',
  },
  {
    q: 'Fast fashion is hard on the planet mainly because of?',
    options: ['Water and dye', 'Price', 'Packaging'],
    answer: 0,
    why: 'Growing cotton and dyeing cloth take enormous water and chemicals.',
  },
  {
    q: 'Which light fitting is most efficient?',
    options: ['Halogen', 'LED', 'Incandescent'],
    answer: 1,
    why: 'LEDs turn most of the electricity into light, not heat.',
  },
  {
    q: 'Refill shops mostly help by cutting?',
    options: ['Transport', 'Single use packaging', 'Tax'],
    answer: 1,
    why: 'The same container goes round and round.',
  },
  {
    q: 'A green roof on a city block mainly helps with?',
    options: ['Heating and runoff', 'Parking', 'Noise from planes'],
    answer: 0,
    why: 'Soil and plants cool the roof and slow rainwater down.',
  },
  {
    q: 'Which share of the trapped extra heat has the ocean absorbed?',
    options: ['About 30 percent', 'About 60 percent', 'More than 90 percent'],
    answer: 2,
    why: 'NASA and NOAA both put ocean heat uptake above 90 percent since 1970.',
  },
  {
    q: 'Where is at least half of the oxygen in the air made?',
    options: ['Tropical rainforests', 'Plankton in the ocean', 'Grasslands'],
    answer: 1,
    why: 'Marine plankton photosynthesise on a vast scale.',
  },
  {
    q: 'How much of the sea floor do coral reefs cover?',
    options: ['Under 1 percent', 'About 10 percent', 'About 25 percent'],
    answer: 0,
    why: 'They shelter about a quarter of marine species on a sliver of the sea floor.',
  },
  {
    q: 'How much more acidic is seawater than before the industrial revolution?',
    options: ['About 5 percent', 'About 30 percent', 'About 300 percent'],
    answer: 1,
    why: 'The ocean absorbs carbon dioxide, which pushes its pH down.',
  },
  {
    q: 'Recycling aluminium saves roughly how much of the energy used to make new metal?',
    options: ['25 percent', '50 percent', '95 percent'],
    answer: 2,
    why: 'Remelting scrap takes a fraction of the electricity smelting ore needs.',
  },
  {
    q: 'How deep must fast-moving floodwater be to knock an adult down?',
    options: ['Six inches', 'Three feet', 'Six feet'],
    answer: 0,
    why: 'Six inches of fast water can move a person; a foot can float most cars.',
  },
  {
    q: 'How much of the food grown worldwide is lost or wasted?',
    options: ['One tenth', 'One third', 'Half'],
    answer: 1,
    why: 'The FAO estimates roughly 1.3 billion tonnes a year.',
  },
  {
    q: 'Global atmospheric carbon dioxide reached about what level by 2024?',
    options: ['350 ppm', '423 ppm', '600 ppm'],
    answer: 1,
    why: 'NOAA\u2019s global average for 2024 was 422.8 ppm.',
  },
]

/* ------------------------------ DISCOVER --------------------------- */

export const regions = [
  { id: 'US', label: 'United States' },
  { id: 'UK', label: 'United Kingdom' },
  { id: 'CA', label: 'Canada' },
  { id: 'ZA', label: 'South Africa' },
  { id: 'NG', label: 'Nigeria' },
  { id: 'KE', label: 'Kenya' },
  { id: 'IN', label: 'India' },
  { id: 'AU', label: 'Australia' },
  { id: 'MX', label: 'Mexico' },
  { id: 'BR', label: 'Brazil' },
  { id: 'Global', label: 'Global' },
]

/* Full country name for a region id, used wherever a card shows a place. */
export const regionLabel = (id) => regions.find((r) => r.id === id)?.label || id

/* kind: 'org' or 'vol'. art maps to a topic-matched doodle scene. */
export const organizations = [
  /* United States */
  { id: 'sierra', name: 'Sierra Club', region: 'US', kind: 'vol', art: 'nature', url: 'https://www.sierraclub.org/volunteer', note: 'Outings and service trips.' },
  { id: 'ocean', name: 'Ocean Conservancy', region: 'US', kind: 'vol', art: 'water', url: 'https://oceanconservancy.org/work/plastics/cleanups-icc/', note: 'Coastal cleanups since 1986.' },
  { id: 'volgov', name: 'Volunteer.gov', region: 'US', kind: 'vol', art: 'place', url: 'https://www.volunteer.gov/s/', note: 'Federal parks and public land.' },
  { id: 'idealist', name: 'Idealist', region: 'US', kind: 'vol', art: 'community', url: 'https://www.idealist.org/volunteermatch', note: 'Search by postcode.' },
  { id: 'noaa', name: 'National Oceanic and Atmospheric Administration (NOAA) Sanctuaries', region: 'US', kind: 'vol', art: 'water', url: 'https://sanctuaries.noaa.gov/involved/volunteer_future.html', note: 'Reefs, beaches and surveys.' },

    { id: 'tnc', name: 'The Nature Conservancy', region: 'US', kind: 'vol', art: 'forest', url: 'https://www.nature.org/en-us/', note: 'Land and water stewardship.' },
  { id: 'surfrider', name: 'Surfrider Foundation', region: 'US', kind: 'vol', art: 'water', url: 'https://www.surfrider.org/', note: 'Beach cleanups and water testing.' },
  { id: 'nrdc', name: 'Natural Resources Defense Council (NRDC)', region: 'US', kind: 'org', art: 'climate', url: 'https://www.nrdc.org/', note: 'Policy and legal action.' },
  { id: 'sca', name: 'Student Conservation Association', region: 'US', kind: 'vol', art: 'plant', url: 'https://thesca.org/', note: 'Crews for young adults.' },
  { id: 'amforests', name: 'American Forests', region: 'US', kind: 'org', art: 'forest', url: 'https://www.americanforests.org/', note: 'Tree equity in cities.' },
  { id: 'climatereality', name: 'The Climate Reality Project', region: 'US', kind: 'vol', art: 'climate', url: 'https://www.climaterealityproject.org/', note: 'Leadership Corps training.' },

  /* United Kingdom */
  { id: 'wt', name: 'The Wildlife Trusts', region: 'UK', kind: 'vol', art: 'garden', url: 'https://www.wildlifetrusts.org/volunteer', note: '47 local trusts.' },
  { id: 'rspb', name: 'Royal Society for the Protection of Birds (RSPB)', region: 'UK', kind: 'vol', art: 'garden', url: 'https://volunteer.rspb.org.uk/', note: 'Reserve and residential roles.' },
  { id: 'woodland', name: 'Woodland Trust', region: 'UK', kind: 'vol', art: 'forest', url: 'https://www.woodlandtrust.org.uk/support-us/act/volunteer-with-us/', note: 'Planting and woodland care.' },

    { id: 'nt', name: 'National Trust', region: 'UK', kind: 'vol', art: 'place', url: 'https://www.nationaltrust.org.uk/support-us/volunteer', note: 'Gardens, coast and countryside.' },
  { id: 'foeuk', name: 'Friends of the Earth UK', region: 'UK', kind: 'vol', art: 'community', url: 'https://friendsoftheearth.uk/', note: '200 local action groups.' },
  { id: 'tcv', name: 'The Conservation Volunteers', region: 'UK', kind: 'vol', art: 'cleanup', url: 'https://www.tcv.org.uk/', note: 'Green gyms and practical days.' },
  { id: 'tfc', name: 'Trees for Cities', region: 'UK', kind: 'vol', art: 'plant', url: 'https://www.treesforcities.org/', note: 'Urban planting days.' },
  { id: 'bto', name: 'British Trust for Ornithology (BTO)', region: 'UK', kind: 'vol', art: 'garden', url: 'https://www.bto.org/', note: 'Bird surveys you can join.' },
  { id: 'crt', name: 'Canal & River Trust (CRT)', region: 'UK', kind: 'vol', art: 'water', url: 'https://canalrivertrust.org.uk/volunteer', note: 'Towpaths, locks and litter.' },
  { id: 'mcs', name: 'Marine Conservation Society (MCS)', region: 'UK', kind: 'vol', art: 'water', url: 'https://www.mcsuk.org/', note: 'Beachwatch and seaweed surveys.' },

  /* South Africa */
  { id: 'wessa', name: 'Wildlife and Environment Society of South Africa (WESSA)', region: 'ZA', kind: 'org', art: 'learn', url: 'https://www.wessa.org.za/', note: 'Education and advocacy since 1926.' },
  { id: 'ewt', name: 'Endangered Wildlife Trust (EWT)', region: 'ZA', kind: 'org', art: 'nature', url: 'https://ewt.org/', note: 'Threatened species work.' },
  { id: 'wwfsa', name: 'World Wide Fund for Nature South Africa (WWF South Africa)', region: 'ZA', kind: 'org', art: 'harvest', url: 'https://www.wwf.org.za/', note: 'Landscapes and freshwater.' },
  { id: 'gpafrica', name: 'Greenpeace Africa', region: 'ZA', kind: 'vol', art: 'climate', url: 'https://www.greenpeace.org/africa/en/', note: 'Volunteer teams in three cities.' },

    { id: 'capenature', name: 'CapeNature', region: 'ZA', kind: 'org', art: 'nature', url: 'https://www.capenature.co.za/', note: 'Western Cape reserves.' },
  { id: 'sanbi', name: 'South African National Biodiversity Institute (SANBI)', region: 'ZA', kind: 'org', art: 'garden', url: 'https://www.sanbi.org/', note: 'National botanical gardens.' },
  { id: 'sharkspotters', name: 'Shark Spotters', region: 'ZA', kind: 'vol', art: 'water', url: 'https://sharkspotters.org.za/', note: 'Cape Town shoreline shifts.' },
  { id: 'wildlifeact', name: 'Wildlife ACT', region: 'ZA', kind: 'vol', art: 'explore', url: 'https://wildlifeact.com/', note: 'Field monitoring in Zululand.' },
  { id: 'sanparks', name: 'South African National Parks (SANParks)', region: 'ZA', kind: 'org', art: 'forest', url: 'https://www.sanparks.org/', note: 'Kruger and 19 other parks.' },

  /* Nigeria */
  { id: 'ncf', name: 'Nigerian Conservation Foundation (NCF)', region: 'NG', kind: 'org', art: 'forest', url: 'https://ncfnigeria.org/', note: 'Forests and wetlands since 1980.' },
  { id: 'era', name: 'Environmental Rights Action (ERA)', region: 'NG', kind: 'org', art: 'water', url: 'https://erafoen.org/', note: 'Friends of the Earth Nigeria.' },
  { id: 'wecyclers', name: 'Wecyclers', region: 'NG', kind: 'org', art: 'waste', url: 'https://www.wecyclers.com/', note: 'Cargo bikes collect in Lagos.' },
  { id: 'recyclepoints', name: 'RecyclePoints', region: 'NG', kind: 'org', art: 'waste', url: 'https://recyclepoints.com/', note: 'Waste traded for rewards.' },
  { id: 'sradev', name: 'Sustainable Research and Action for Environmental Development (SRADev Nigeria)', region: 'NG', kind: 'org', art: 'climate', url: 'https://sradev.org/', note: 'Waste, chemicals, air quality.' },

    { id: 'aci', name: 'Africa Cleanup Initiative', region: 'NG', kind: 'vol', art: 'cleanup', url: 'https://africancleanupinitiative.org/', note: 'Cleanup Naija volunteer days.' },
  { id: 'lawma', name: 'Lagos Waste Management Authority (LAWMA)', region: 'NG', kind: 'org', art: 'waste', url: 'https://www.lawma.gov.ng/', note: 'Lagos waste authority.' },
  { id: 'ecopals', name: 'Ecopals Nigeria', region: 'NG', kind: 'org', art: 'community', url: 'https://www.ecopals.org/', note: 'Youth climate education.' },
  { id: 'sustyvibes', name: 'SustyVibes', region: 'NG', kind: 'vol', art: 'community', url: 'https://sustyvibes.org/', note: 'Youth-led projects since 2016.' },
  { id: 'preserveroots', name: 'Preserve Our Roots', region: 'NG', kind: 'vol', art: 'plant', url: 'https://preserveourroots.org.ng/', note: 'By youth, for youth climate action.' },
  { id: 'illuminate', name: 'Team Illuminate', region: 'NG', kind: 'vol', art: 'learn', url: 'https://teamilluminate.org.ng/', note: 'Climate education in schools.' },

  /* Canada */
  { id: 'ncc', name: 'Nature Conservancy of Canada (NCC)', region: 'CA', kind: 'vol', art: 'forest', url: 'https://www.natureconservancy.ca/', note: 'Habitat stewardship across provinces.' },
  { id: 'dsf', name: 'David Suzuki Foundation', region: 'CA', kind: 'org', art: 'climate', url: 'https://davidsuzuki.org/', note: 'Climate policy and citizen science.' },
  { id: 'evergreen', name: 'Evergreen', region: 'CA', kind: 'vol', art: 'community', url: 'https://www.evergreen.ca/', note: 'School grounds and city green space.' },

  /* Kenya */
  { id: 'lewa', name: 'Lewa Wildlife Conservancy', region: 'KE', kind: 'vol', art: 'nature', url: 'https://www.lewa.org/', note: 'Rhino and rangeland protection.' },
  { id: 'sheldrick', name: 'Sheldrick Wildlife Trust', region: 'KE', kind: 'vol', art: 'nature', url: 'https://www.sheldrickwildlifetrust.org/', note: 'Orphan elephants and anti poaching.' },

  /* India */
  { id: 'wti', name: 'Wildlife Trust of India (WTI)', region: 'IN', kind: 'org', art: 'nature', url: 'https://www.wti.org.in/', note: 'Rescue, rehab and corridors.' },
  { id: 'cse', name: 'Centre for Science and Environment (CSE)', region: 'IN', kind: 'org', art: 'climate', url: 'https://www.cseindia.org/', note: 'Air, water and climate research.' },
  { id: 'chintan', name: 'Chintan Environmental Research and Action Group (Chintan)', region: 'IN', kind: 'vol', art: 'waste', url: 'https://chintan-india.org/', note: 'Waste pickers and circular cities.' },

  /* Australia */
  { id: 'acf', name: 'Australian Conservation Foundation (ACF)', region: 'AU', kind: 'vol', art: 'climate', url: 'https://www.acf.org.au/', note: 'Climate and nature campaigns.' },
  { id: 'bushheritage', name: 'Bush Heritage Australia', region: 'AU', kind: 'vol', art: 'place', url: 'https://www.bushheritage.org.au/', note: 'Reserves and field days.' },
  { id: 'landcare', name: 'Landcare Australia', region: 'AU', kind: 'vol', art: 'plant', url: 'https://landcareaustralia.org.au/', note: 'Local planting and river care groups.' },

  /* Mexico */
  { id: 'pronatura', name: 'Pronatura Mexico', region: 'MX', kind: 'org', art: 'forest', url: 'https://www.pronatura.org.mx/', note: 'Forests, coasts and migratory birds.' },
  { id: 'conanp', name: 'National Commission of Protected Natural Areas (CONANP)', region: 'MX', kind: 'vol', art: 'place', url: 'https://www.gob.mx/conanp', note: 'Runs Mexico\u2019s protected areas.' },

  /* Brazil */
  { id: 'sosma', name: 'SOS Atlantic Forest (SOS Mata Atlântica)', region: 'BR', kind: 'vol', art: 'forest', url: 'https://www.sosma.org.br/', note: 'Atlantic forest restoration.' },
  { id: 'imazon', name: 'Imazon', region: 'BR', kind: 'org', art: 'climate', url: 'https://imazon.org.br/', note: 'Amazon deforestation monitoring.' },

  /* Global */
  { id: 'unep', name: 'United Nations Environment Programme (UNEP)', region: 'Global', kind: 'org', art: 'climate', url: 'https://www.unep.org/', note: 'Global assessments.' },
  { id: 'foei', name: 'Friends of the Earth', region: 'Global', kind: 'org', art: 'community', url: 'https://www.foei.org/', note: 'Grassroots justice groups.' },
  { id: 'wwf', name: 'World Wide Fund for Nature (WWF)', region: 'Global', kind: 'org', art: 'nature', url: 'https://www.worldwildlife.org/', note: 'Species and habitat programmes.' },
  { id: 'zooniverse', name: 'Zooniverse', region: 'Global', kind: 'vol', art: 'explore', url: 'https://www.zooniverse.org/', note: 'Citizen science from home.' },
  { id: 'unccelearn', name: 'United Nations Climate Change Learning Partnership (UN CC:Learn)', region: 'Global', kind: 'org', art: 'learn', url: 'https://unccelearn.org/', note: 'Free UN climate courses.' },
  { id: 'cardinals', name: 'Climate Cardinals', region: 'Global', kind: 'vol', art: 'learn', url: 'https://www.climatecardinals.org/', note: 'Translating climate info.' },
  /* Global, added this pass */
  { id: 'iucn', name: 'International Union for Conservation of Nature (IUCN)', category: 'Data', region: 'Global', kind: 'org', art: 'nature', url: 'https://iucn.org/', note: 'Keeper of the Red List.' },
  { id: 'ci', name: 'Conservation International', category: 'News', region: 'Global', kind: 'org', art: 'forest', url: 'https://www.conservation.org/', note: 'Science led protection.' },
  { id: 'birdlife', name: 'BirdLife International', category: 'Learning', region: 'Global', kind: 'org', art: 'garden', url: 'https://www.birdlife.org/', note: 'Birds and key habitats.' },
  { id: 'faunaflora', name: 'Fauna & Flora', region: 'Global', kind: 'org', art: 'explore', url: 'https://www.fauna-flora.org/', note: 'Partners in 50 countries.' },
  { id: 'rainforest', name: 'Rainforest Alliance', category: 'Learning', region: 'Global', kind: 'org', art: 'harvest', url: 'https://www.rainforest-alliance.org/', note: 'Certification and farming.' },
  { id: 'earthday', name: 'EARTHDAY.ORG', category: 'News', region: 'Global', kind: 'vol', art: 'celebrate', url: 'https://www.earthday.org/', note: 'The Great Global Cleanup.' },
  { id: 'gpintl', name: 'Greenpeace International', category: 'News', region: 'Global', kind: 'vol', art: 'climate', url: 'https://www.greenpeace.org/international/', note: 'Campaigns and organising.' },
  { id: 'ebird', name: 'eBird', category: 'Learning', region: 'Global', kind: 'vol', art: 'explore', url: 'https://ebird.org/home', note: 'Share your bird lists.' },


  /* Added in the directory expansion pass. Every URL was crawled and answered
     in this session before it was written here. */
  { id: 'kab', name: 'Keep America Beautiful', region: 'US', kind: 'vol', art: 'cleanup', url: 'https://kab.org/', note: 'Local cleanups, plantings and recycling drives.' },
  { id: 'earthwatch', name: 'Earthwatch Institute', region: 'US', kind: 'vol', art: 'explore', url: 'https://earthwatch.org/', note: 'Field research fellowships for teachers and students.' },
  { id: 'buglife', name: 'Buglife', region: 'UK', kind: 'vol', art: 'pollinator', url: 'https://buglife.org.uk/', note: 'Invertebrate surveys and B-Lines habitat work.' },
  { id: 'naturecanada', name: 'Nature Canada', region: 'CA', kind: 'org', art: 'nature', url: 'https://naturecanada.ca/', note: 'Wildlife protection and youth nature jobs.' },
  { id: 'cva', name: 'Conservation Volunteers Australia', region: 'AU', kind: 'vol', art: 'outdoors', url: 'https://conservationvolunteers.com.au/', note: 'Practical conservation days since 1982.' },
  { id: 'gbm', name: 'Green Belt Movement', region: 'KE', kind: 'vol', art: 'plant', url: 'https://greenbeltmovement.org/', note: 'Wangari Maathai tree planting with communities.' },
]

export const guideGroups = [
  {
    id: 'home',
    label: 'Home',
    guides: [
      { title: 'Weigh your waste', art: 'waste', img: '/art/guide-waste.webp', points: 10 },
      { title: 'Kill standby power', art: 'energy', img: '/art/guide-energy.webp', points: 10 },
      { title: 'Water twice', art: 'water', img: '/art/guide-water.webp', points: 10 },
    ],
  },
  {
    id: 'school',
    label: 'School',
    guides: [
      { title: 'Start a green club', art: 'learn', img: '/art/guide-club.webp', points: 15 },
      { title: 'Go bottle free', art: 'waste', img: '/art/guide-bottle.webp', points: 15 },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    guides: [
      { title: 'Run a street cleanup', art: 'community', img: '/art/guide-cleanup.webp', points: 25 },
      { title: 'Adopt a tree', art: 'forest', img: '/art/guide-tree.webp', points: 20 },
    ],
  },
]

/* -------------------------------- QUEST ---------------------------- */

export const questCategories = ['All', 'Nature', 'Community', 'Living', 'Wildlife']

export const quests = [
  { id: 'plant', title: 'Plant something', category: 'Nature', points: 20, art: 'plant', img: '/art/guide-tree.webp', text: 'A tree or a tin of herbs.' },
  { id: 'outdoors', title: 'Get outside', category: 'Nature', points: 15, art: 'outdoors', img: '/art/quest-outdoors.webp', text: 'Twenty minutes in green space.' },
  { id: 'waste', title: 'Sort your waste', category: 'Living', points: 20, art: 'waste', img: '/art/guide-waste.webp', text: 'Three separate streams.' },
  { id: 'cleanup', title: 'Clean a spot', category: 'Community', points: 25, art: 'cleanup', img: '/art/guide-cleanup.webp', text: 'One street, one hour.' },
  { id: 'walk', title: 'Walk a short trip', category: 'Living', points: 15, art: 'walk', img: '/art/quest-walk.webp', text: 'Leave the car once.' },
  { id: 'learn', title: 'Learn one thing', category: 'Nature', points: 10, art: 'learn', img: '/art/quest-learn.webp', text: 'Read one explainer.' },
  { id: 'pollinator', title: 'Plant for bees', category: 'Wildlife', points: 20, art: 'pollinator', img: '/art/quest-pollinator.webp', text: 'A pot of native flowers.' },
  { id: 'share', title: 'Teach someone', category: 'Community', points: 15, art: 'teach', img: '/art/quest-teach.webp', text: 'Pass on one skill.' },
]

export const badges = [
  { id: 'seed', label: 'Seed', at: 25 },
  { id: 'sprout', label: 'Sprout', at: 60 },
  { id: 'grove', label: 'Grove', at: 120 },
  { id: 'canopy', label: 'Canopy', at: 200 },
]

/* ------------------------------- EXPLORE --------------------------- */

export const exploreCategories = ['All', 'Data', 'Calculators', 'Learning', 'News', 'Documentaries', 'Other']

export const resources = [
  { id: 'global-temperature', name: 'Zoom Earth Temperature Map', category: 'Data', art: 'climate', region: 'Global', url: 'https://zoom.earth/maps/temperature/', why: 'Global forecast air temperatures by location and time. Not an official heat-warning map.' },
  { id: 'nws-heatrisk', name: 'National Weather Service (NWS) HeatRisk', category: 'Data', art: 'climate', region: 'US', url: 'https://www.wpc.ncep.noaa.gov/heatrisk/', why: 'United States heat-impact forecasts for seven days. Supplements official local alerts.' },
  { id: 'nasa', name: 'National Aeronautics and Space Administration (NASA) Climate', category: 'Data', art: 'climate', url: 'https://science.nasa.gov/climate-change/', why: 'Satellite data, clean visuals.' },
  { id: 'gnw', name: 'Global Nature Watch', category: 'Data', art: 'forest', url: 'https://globalnaturewatch.org/', why: 'Near real time forest alerts.' },
  { id: 'iqair', name: 'IQAir', category: 'Data', art: 'climate', url: 'https://www.iqair.com/world-air-quality', why: 'Live air quality by city.' },
  { id: 'footprint', name: 'Footprint Calculator', category: 'Calculators', art: 'transport', url: 'https://www.footprintcalculator.org/', why: 'Planets your life would need.' },
  { id: 'wwffoot', name: 'World Wide Fund for Nature (WWF) Footprint', category: 'Calculators', art: 'home', url: 'https://footprint.wwf.org.uk/', why: 'Your impact in four parts.' },
  { id: 'epa', name: 'Environmental Protection Agency (EPA) Calculator', category: 'Calculators', art: 'energy', url: 'https://www.epa.gov/ghgemissions/carbon-footprint-calculator', why: 'Household detail from bills.' },
  { id: 'unccelearn', name: 'United Nations Climate Change Learning Partnership (UN CC:Learn)', category: 'Learning', art: 'learn', url: 'https://unccelearn.org/', why: 'Free courses, with certificates.' },
  { id: 'unep', name: 'United Nations Environment Programme (UNEP)', category: 'News', art: 'climate', url: 'https://www.unep.org/', why: 'Authoritative global reporting.' },
  { id: 'foei', name: 'Friends of the Earth', category: 'News', art: 'community', url: 'https://www.foei.org/', why: 'Grassroots justice reporting.' },
  { id: 'grist', name: 'Grist', category: 'News', art: 'climate', url: 'https://grist.org/', why: 'Independent climate reporting.' },
  { id: 'ycc', name: 'Yale Climate Connections', category: 'News', art: 'learn', url: 'https://yaleclimateconnections.org/', why: 'Daily climate news and solutions.' },
  { id: 'inaturalist', name: 'iNaturalist', category: 'Other', art: 'garden', url: 'https://www.inaturalist.org/', why: 'Identify and document local plants and wildlife' },
  { id: 'climatescience', name: 'ClimateScience', category: 'Learning', art: 'climate', url: 'https://climatescience.org/', why: 'Free courses, plus a youth olympiad.' },
  { id: 'khanacademy', name: 'Khan Academy', category: 'Learning', art: 'learn', url: 'https://www.khanacademy.org/science/ap-college-environmental-science', why: 'Free lessons and practice, AP environmental science.' },
  { id: 'coursera', name: 'Coursera', category: 'Learning', art: 'learn', url: 'https://www.coursera.org/learn/climate-change-mitigation', why: 'University courses on cutting emissions.' },
  { id: 'edx', name: 'edX', category: 'Learning', art: 'learn', url: 'https://www.edx.org/learn/climate-change', why: 'Climate courses from many universities.' },
  { id: 'owid', name: 'Our World in Data', category: 'Data', art: 'climate', url: 'https://ourworldindata.org/climate-change', why: 'Long, sourced charts on every climate topic.' },
  { id: 'iucn', name: 'International Union for Conservation of Nature (IUCN)', region: 'Global', kind: 'org', art: 'nature', url: 'https://iucn.org/', note: 'The species Red List.' },
  { id: 'ci', name: 'Conservation International', region: 'Global', kind: 'org', art: 'forest', url: 'https://www.conservation.org/', note: 'Science led protection.' },
  { id: 'birdlife', name: 'BirdLife International', region: 'Global', kind: 'org', art: 'garden', url: 'https://www.birdlife.org/', note: 'Birds and key habitats.' },
  { id: 'faunaflora', name: 'Fauna & Flora', category: 'News', region: 'Global', kind: 'org', art: 'explore', url: 'https://www.fauna-flora.org/', note: 'Partners in 50 countries.' },
  { id: 'rainforest', name: 'Rainforest Alliance', region: 'Global', kind: 'org', art: 'harvest', url: 'https://www.rainforest-alliance.org/', note: 'Certification and farming.' },
  { id: 'earthday', name: 'EARTHDAY.ORG', region: 'Global', kind: 'vol', art: 'celebrate', url: 'https://www.earthday.org/', note: 'The Great Global Cleanup.' },
  { id: 'gpintl', name: 'Greenpeace International', region: 'Global', kind: 'vol', art: 'climate', url: 'https://www.greenpeace.org/international/', note: 'Campaigns and organising.' },
  { id: 'ebird', name: 'eBird', region: 'Global', kind: 'vol', art: 'explore', url: 'https://ebird.org/home', note: 'Share your bird lists.' },

  { id: 'drawdown', name: 'Project Drawdown', category: 'Learning', art: 'climate', region: 'Global', url: 'https://drawdown.org/', why: 'Ranked climate solutions, with the maths behind each one.' },
  { id: 'ecosia', name: 'Ecosia', category: 'Other', art: 'forest', region: 'Global', url: 'https://www.ecosia.org/', why: 'Search the web while supporting environmental projects' },
  { id: 'earthhero', name: 'Earth Hero', category: 'Calculators', art: 'climate', region: 'Global', url: 'https://earthhero.org/', why: 'Set personal climate goals and track progress' },
  { id: 'olio', name: 'Olio', category: 'Other', art: 'harvest', region: 'Global', url: 'https://olioapp.com/', why: 'Share surplus food and household items' },
  { id: 'openfoodfacts', name: 'Open Food Facts', category: 'Data', art: 'harvest', region: 'Global', url: 'https://world.openfoodfacts.org/', why: 'Research food ingredients and environmental information' },
  { id: 'earth5r', name: 'Earth5R', category: 'Other', art: 'community', region: 'India', url: 'https://earth5r.org/', why: 'Record community environmental activities' },
  { id: 'chasing-coral', name: 'Chasing Coral', category: 'Documentaries', art: 'ocean', region: 'Global', url: 'https://chasingcoral.com/the-film/', why: 'Divers and scientists film a reef bleaching in real time.' , poster: '/art/docs/chasing-coral.jpg', video: 'b6fHA9R2cKI' },
  { id: 'our-planet', name: 'Our Planet', category: 'Documentaries', art: 'nature', region: 'Global', url: 'https://www.ourplanet.com/en/', why: 'WWF and Netflix series on habitats and the species in them.' , poster: '/art/docs/our-planet.jpg', video: 'aETNYyrqNYE' },
  { id: 'kiss-the-ground', name: 'Kiss the Ground', category: 'Documentaries', art: 'harvest', region: 'Global', url: 'https://kissthegroundmovie.com/', why: 'How soil and farming can hold carbon.' , poster: '/art/docs/kiss-the-ground.jpg', video: 'K3-V1j-zMZw' },
  { id: 'before-the-flood', name: 'Before the Flood', category: 'Documentaries', art: 'climate', region: 'Global', url: 'https://www.natgeotv.com/uk/shows/natgeo/before-the-flood', why: 'Leonardo DiCaprio traces climate impacts across five continents.' , poster: '/art/docs/before-the-flood.jpg', video: 'D9xFFyUOpXo' },

  /* Added in the resources expansion pass, all URL-checked this session. */
  { id: 'climatetrace', name: 'Climate TRACE', category: 'Data', art: 'climate', region: 'Global', url: 'https://climatetrace.org/', why: 'Independent emissions traced to individual plants, cities and countries.' },
  { id: 'electricitymaps', name: 'Electricity Maps', category: 'Data', art: 'energy', region: 'Global', url: 'https://www.electricitymaps.com/', why: 'Live carbon intensity of the grid where you are.' },
  { id: 'coolclimate', name: 'CoolClimate Calculator', category: 'Calculators', art: 'home', region: 'US', url: 'https://coolclimate.berkeley.edu/calculator', why: 'Household footprint from UC Berkeley, down to travel and diet.' },
  { id: 'carbonbrief', name: 'Carbon Brief', category: 'News', art: 'learn', region: 'Global', url: 'https://www.carbonbrief.org/', why: 'Science and policy explainers with the data behind each story.' },
  { id: 'emf', name: 'Ellen MacArthur Foundation', category: 'Learning', art: 'waste', region: 'Global', url: 'https://www.ellenmacarthurfoundation.org/', why: 'The circular economy explained from first principles.' },
  { id: 'toogoodtogo', name: 'Too Good To Go', category: 'Other', art: 'harvest', region: 'Global', url: 'https://www.toogoodtogo.com/', why: 'Rescue surplus food and goods from shops near you.' },
]
/* Khan Academy lessons. Every id below was checked against the @khanacademy
   channel before it was added, so none of them point at a re-upload. */
export const videos = [
  {
    id: 'z9xKxciHgo8',
    title: "Earth's changing climate",
    topic: 'Climate',
    length: '4 min',
  },
  {
    id: 'K10qnzCYH54',
    title: 'Human impacts on ecosystems',
    topic: 'Nature',
    length: '5 min',
  },
  {
    id: 'XynPVsE1fd4',
    title: 'The carbon cycle',
    topic: 'Climate',
    length: '4 min',
  },
  {
    id: '6N-W1guncoo',
    title: 'Freshwater use and conservation',
    topic: 'Water',
    length: '4 min',
  },
  {
    id: 'ZplA8A-bbWo',
    title: 'The world ocean',
    topic: 'Ocean',
    length: '5 min',
  },
  {
    id: 'P05gJ_KbPBs',
    title: 'Deforestation',
    topic: 'Forests',
    length: '3 min',
  },
  {
    id: 'YpfxiDktSoI',
    title: 'Greenhouse effect and greenhouse gases',
    topic: 'Climate',
    length: '7 min',
  },
]
