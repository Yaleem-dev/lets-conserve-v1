/* General-knowledge explainer banks.
   Deliberately free of El Nino material: pressing "Explore new content" must
   hand over useful, wide-ranging knowledge, not the same ENSO story again.
   Every number below traces to the source attached to its card.
*/

const NASA_OCEAN = 'https://science.nasa.gov/earth/explore/the-ocean-and-climate-change/'
const UN_OCEAN = 'https://www.un.org/en/climatechange/science/climate-issues/ocean'
const NOAA_CORAL = 'https://coast.noaa.gov/states/fast-facts/coral-reefs.html'
const NOAA_ACID = 'https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification'
const NASA_LEVEL = 'https://sealevel.nasa.gov/news/282/nasa-analysis-shows-unexpected-amount-of-sea-level-rise-in-2024/'
const READY_FLOOD = 'https://www.ready.gov/floods'
const FAO_WASTE = 'https://www.fao.org/4/mb060e/mb060e00.htm'
const EPA_ALUMINIUM = 'https://archive.epa.gov/wastes/conserve/tools/localgov/web/html/index-2.html'
const IPBES_POLLEN = 'https://www.ipbes.net/article/press-release-pollinators-vital-our-food-supply-under-threat'
const WHO_HEAT = 'https://www.who.int/news-room/questions-and-answers/item/heatwaves-how-to-stay-cool'
const CLIMATE_CO2 = 'https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide'

const imageFor = { Climate: 'climate', Nature: 'pollution', Ocean: 'ocean', Geography: 'geography', Waste: 'circular', Forests: 'forests' }
function topic(id, category, title, lede, points, fact, source) {
  return { id, category, title, lede, points, fact, source, imageKey: imageFor[category] }
}

export const knowledgeRounds = [
  [
    topic('where-heat-goes', 'Ocean', 'Where the heat goes', 'The sea keeps the score.', [
      'More than 90 percent of the heat trapped since 1970 has been absorbed by the ocean.',
      'Water expands as it warms, so stored heat lifts the sea surface too.',
      'That heat comes back out as stronger storms and longer heatwaves.',
    ], 'The atmosphere holds a small share of the extra energy, which is why the air warms more slowly than the sea.', NASA_OCEAN),
    topic('half-the-air', 'Ocean', 'Half the air starts at sea', 'Breathing is a marine service.', [
      'The ocean generates about 50 percent of the oxygen we need.',
      'Most of it comes from plankton drifting in the sunlit surface layer.',
      'The same water takes up roughly 30 percent of the carbon dioxide released by burning fuel.',
    ], 'Oxygen and carbon move through the same water, so warming and acidifying the ocean touches both.', UN_OCEAN),
    topic('coral-sliver', 'Ocean', 'A sliver holding a quarter', 'Small area, enormous reach.', [
      'Coral reefs cover less than 1 percent of the sea floor.',
      'About 25 percent of marine species live in, on or around them.',
      'Hot water makes corals expel the algae that feed them, which is what bleaching means.',
    ], 'A reef takes centuries to build and a single hot season to strip bare.', NOAA_CORAL),
    topic('sour-sea', 'Ocean', 'The sea turned sour', 'Acidity is a chemistry change, not a taste.', [
      'Seawater acidity has risen about 30 percent since the industrial revolution.',
      'Carbon dioxide dissolving into water drives that shift.',
      'More acidic water makes it harder for shells, corals and plankton to build themselves.',
    ], 'A shift of a tenth of a pH unit sounds tiny and is chemically large.', NOAA_ACID),
    topic('four-inches', 'Geography', 'Four inches, measured', 'Averages hide the local story.', [
      'Global mean sea level has risen about 10 centimetres, roughly four inches, since 1993.',
      'Satellites and tide gauges independently agree on the trend.',
      'Melting land ice and expanding warm water each contribute a share.',
    ], 'The average is small; the difference in how often a coast floods is not.', NASA_LEVEL),
    topic('six-inches', 'Geography', 'Six inches is enough', 'Depth is not the only danger.', [
      'Six inches of fast-moving water can knock an adult off their feet.',
      'A foot of moving water can float most cars.',
      'Speed and debris matter as much as depth, so never walk or drive through a flood.',
    ], 'Floodwater also carries sewage and hidden hazards under the surface.', READY_FLOOD),
    topic('downhill-system', 'Geography', 'Downhill is a system', 'Where water lands decides where it goes.', [
      'Rain on bare soil soaks in; rain on paving runs off.',
      'Gutters and drains move that runoff fast, straight toward the nearest river.',
      'Short heavy storms therefore flood paved ground far sooner than fields.',
    ], 'Green space is drainage infrastructure, not decoration.', READY_FLOOD),
  ],
  [
    topic('one-third-food', 'Waste', 'One third never eaten', 'Wasted food is wasted everything.', [
      'Roughly one third of food produced for people is lost or wasted, about 1.3 billion tonnes a year.',
      'Losses happen at the farm, in transit, in shops and in kitchens.',
      'Food left to rot in landfill releases methane, a strong greenhouse gas.',
    ], 'Throwing out food also throws away the water, fuel and land that made it.', FAO_WASTE),
    topic('can-returns', 'Waste', 'The can that comes back', 'Recycling buys back electricity.', [
      'Recycling aluminium saves about 95 percent of the energy needed to make new metal.',
      'That saving is why scrap metal has real value almost everywhere.',
      'Keeping material in use beats both making it again and burying it.',
    ], 'The energy saving is paid once, not twice.', EPA_ALUMINIUM),
    topic('three-quarters-crops', 'Nature', 'Three quarters of crop types', 'A percentage can hide its own units.', [
      'About three quarters of food-crop types depend at least partly on animal pollination.',
      'That counts crop types, not the weight of the harvest.',
      'Pollinators lose ground to habitat loss, pesticides and heat.',
    ], 'Cereals, the bulk of calories, mostly do not need pollinators, which is why the two numbers differ.', IPBES_POLLEN),
    topic('plan-for-heat', 'Climate', 'Plan for heat', 'Heat is predictable; harm is not inevitable.', [
      'Avoid strenuous work during the hottest part of the day.',
      'Spend two to three hours a day somewhere genuinely cool.',
      'Check on older neighbours and anyone living alone.',
    ], 'WHO advises keeping living rooms below about 32 degrees by day and 24 at night.', WHO_HEAT),
    topic('heat-emergency', 'Climate', 'Heat stroke is an emergency', 'Confusion is the warning sign.', [
      'Heat stroke means a body temperature above 40 degrees with confusion or collapse.',
      'It is fatal if cooling is delayed, so call for help first.',
      'Cool the person fast with water, fanning and shade; do not give aspirin or paracetamol.',
    ], 'Thirst arrives late; drinking regularly beats drinking when thirsty.', WHO_HEAT),
    topic('number-in-air', 'Climate', 'The number in the air', 'One measurement, read worldwide.', [
      'Global average carbon dioxide reached 422.8 parts per million in 2024.',
      'That is the highest in the modern record kept by NOAA.',
      'The rise comes from burning coal, oil and gas, plus land clearing.',
    ], 'Parts per million sounds small because the atmosphere is very large, not because the number is.', CLIMATE_CO2),
    topic('carbon-stays', 'Climate', 'Carbon does not clock out', 'Emissions outlast their authors.', [
      'A share of the carbon dioxide released today stays in the air for centuries.',
      'Warming therefore tracks the running total emitted, not the current yearly rate.',
      'Cutting methane and other short-lived gases slows the rate sooner.',
    ], 'The total is the thermostat; the rate is how fast the dial turns.', CLIMATE_CO2),
  ],
]

export default knowledgeRounds
