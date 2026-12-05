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
const WMO_2024 = 'https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level'
const EPA_HEAT = 'https://www.epa.gov/heatislands'

const UNEP_FOOD = 'https://www.unep.org/resources/publication/food-waste-index-report-2024'
const EWASTE = 'https://ewastemonitor.info/the-global-e-waste-monitor-2024/'
const NASA_SEA = 'https://sealevel.nasa.gov/'

const imageFor = { Climate: 'climate', Nature: 'pollution', Ocean: 'ocean', Geography: 'geography', Waste: 'circular', Forests: 'forests' }
function topic(id, category, title, lede, points, fact, source) {
  return { id, category, title, lede, points, fact, source, imageKey: imageFor[category] }
}

export const knowledgeRounds = [
  [
    topic('pollinator-gap', 'Nature', 'Flowers all season', 'Pollinators need the gaps filled.', [
      'Pollinators need nectar across the whole season, not one flowering week.',
      'A few late flowering plants bridge the hungry weeks.',
      'Roughly three quarters of leading food crops depend at least partly on animal pollination.',
    ], 'The hungry gap decides which pollinators return next year.', IPBES_POLLEN),
    topic('coral-sliver', 'Ocean', 'A sliver holding a quarter', 'Small area, enormous reach.', [
      'Coral reefs cover less than 1 percent of the sea floor.',
      'About 25 percent of marine species live in, on or around them.',
      'Hot water makes corals expel the algae that feed them, which is what bleaching means.',
    ], 'A reef takes centuries to build and a single hot season to strip bare.', NOAA_CORAL),
    topic('half-degree', 'Climate', 'Half a degree, twice the heat', 'Extremes move faster than averages.', [
      'Global average temperature in 2024 was about 1.55 degrees Celsius above the 1850 to 1900 baseline.',
      'Heatwaves lengthen and intensify faster than the annual average moves.',
      'Small shifts in an average turn rare events into regular ones.',
    ], 'The tail of the range, not its middle, causes most of the harm.', WMO_2024),
    topic('street-canopy', 'Forests', 'Counting the canopy', 'Shade is not shared evenly.', [
      'Canopy cover is measured block by block, not city by city.',
      'Lower income districts often have fewer trees and hotter afternoons.',
      'Planting programmes only work when someone waters for the first years.',
    ], 'A city can meet its tree target and still leave whole neighbourhoods bare.', EPA_HEAT),
    topic('methane-fast-bank', 'Climate', 'The gas that clears fast', 'Methane is a short lever.', [
      'Methane traps far more heat per molecule than carbon dioxide does.',
      'It breaks down in about a decade, while carbon dioxide lingers for centuries.',
      'Plugging leaks from pipes, landfills and livestock slows warming soonest.',
    ], 'Short lived gases work like a brake; carbon dioxide sets the direction.', CLIMATE_CO2),
    topic('six-inches', 'Geography', 'Six inches is enough', 'Depth is not the only danger.', [
      'Six inches of fast-moving water can knock an adult off their feet.',
      'A foot of moving water can float most cars.',
      'Speed and debris matter as much as depth, so never walk or drive through a flood.',
    ], 'Floodwater also carries sewage and hidden hazards under the surface.', READY_FLOOD),
    topic('water-store', 'Geography', 'Mountains store the water', 'The tap starts uphill.', [
      'Mountain snow and ice release water through the dry season.',
      'Cities downstream drink that storage across the year.',
      'Less snow means less buffer when the rain is late.',
    ], 'A reservoir in ice needs no dam and no pump.', CLIMATE_CO2),
    topic('reef-fish', 'Ocean', 'A quarter of the catch', 'Reefs feed people directly.', [
      'Reefs cover under 1 percent of the sea floor but host about a quarter of marine species.',
      'Coastal communities draw protein and income from reef fish.',
      'Bleaching strips the structure that young fish use as shelter.',
    ], 'A reef is habitat first and scenery second.', NOAA_CORAL),
  ],
  [
    topic('heat-health', 'Climate', 'Heat is a health event', 'The body carries the risk.', [
      'Heat exhaustion and heat stroke are medical emergencies, not discomfort.',
      'Older adults, infants and outdoor workers carry the highest risk.',
      'Cooling centres and drinking water turn warnings into protection.',
    ], 'Every heat warning is aimed at a body, not at a thermometer.', WHO_HEAT),
    topic('half-a-degree', 'Climate', 'Why half a degree matters', 'Small averages, large extremes.', [
      '2024 averaged about 1.55 degrees Celsius above the 1850 to 1900 baseline.',
      'Impacts grow faster than the average suggests, because extremes move further than the mean.',
      'The gap between 1.5 and 2 degrees shows up as longer heatwaves and more reef loss.',
    ], 'A decimal place in an average can mean weeks of extra heat in a summer.', WMO_2024),
    topic('tide-line', 'Ocean', 'Where the water meets land', 'The shoreline is a moving edge.', [
      'Wetlands, dunes and mangroves absorb wave energy before it reaches houses.',
      'Soft shorelines often cost less to repair than concrete walls.',
      'Knowing your local flood map is practical preparation, not pessimism.',
    ], 'A living shoreline repairs itself after a storm; a wall has to be rebuilt.', READY_FLOOD),
    topic('deep-current', 'Ocean', 'The slow conveyor', 'Cold water sinks and travels.', [
      'Cold, salty water sinks near the poles and creeps along the sea floor.',
      'The loop carries heat around the planet over centuries, not days.',
      'Melting ice adds fresh water, which can weaken that sinking.',
    ], 'The ocean moves heat the way the atmosphere moves weather, only slower.', UN_OCEAN),
    topic('delta-cities', 'Geography', 'Cities built on deltas', 'Land sinks while water rises.', [
      'Many large cities sit on river deltas that subside as groundwater is pumped out.',
      'Sinking ground and rising seas add up in the same flood risk.',
      'Wetlands at the edge of a delta break storm waves before they reach streets.',
    ], 'A delta city can flood from both directions, river behind and sea in front.', READY_FLOOD),
    topic('green-roof', 'Nature', 'Roofs that grow', 'A meadow with a drainage plan.', [
      'Planted roofs shade the building and cool it by evaporating water.',
      'They hold back rain, so drains receive it more slowly.',
      'They need structural support and plants that survive drought.',
    ], 'A green roof is a small meadow with an engineering budget.', IPBES_POLLEN),
    topic('compost-heat', 'Waste', 'The bin that gets warm', 'Rotting food is a gas source.', [
      'Food rotting without air in a landfill releases methane.',
      'Composting with air turns the same scraps into soil instead.',
      'Separating scraps at the kitchen is the step that makes either possible.',
    ], 'The same apple core is a problem or a resource depending on air.', UNEP_FOOD),
    topic('bottle-second-life', 'Waste', 'A bottle is a resource', 'Metal and glass loop back.', [
      'Recycling aluminium takes far less energy than smelting it from ore.',
      'Clean, dry and sorted material is what actually gets processed.',
      'Reuse beats recycling wherever a container can go back intact.',
    ], 'Sorting does the work the recycling plant cannot do for you.', EPA_ALUMINIUM),
  ],
  [
    topic('mangrove-edge', 'Ocean', 'Mangroves at the edge', 'Trees that drink salt water.', [
      'Mangroves grow in salt water along tropical coastlines.',
      'Their roots slow waves and trap mud, building land instead of losing it.',
      'Waterlogged soil holds carbon for a very long time.',
    ], 'A mangrove belt is coastal defence that repairs itself.', UN_OCEAN),
    topic('ewaste-bank', 'Waste', 'The drawer of old phones', 'Old devices are still materials.', [
      'The world generated a record 62 million tonnes of electronic waste in 2022.',
      'Only about 22.3 percent was documented as formally collected and recycled.',
      'Keeping a phone two extra years avoids most of the carbon spent making a new one.',
    ], 'Electronic waste is growing about five times faster than the systems that recycle it.', EWASTE),
    topic('harder-rain', 'Climate', 'Why rain arrives harder', 'Warmer air carries more water.', [
      'Warmer air holds more moisture, so a storm can release more of it at once.',
      'Short intense downpours overwhelm drains designed for gentler rain.',
      'Permeable surfaces and planted strips give that water somewhere to go.',
    ], 'The same monthly rainfall floods more when it lands in an hour instead of a week.', READY_FLOOD),
    topic('can-returns', 'Waste', 'The can that comes back', 'Recycling buys back electricity.', [
      'Recycling aluminium saves about 95 percent of the energy needed to make new metal.',
      'That saving is why scrap metal has real value almost everywhere.',
      'Keeping material in use beats both making it again and burying it.',
    ], 'The energy saving is paid once, not twice.', EPA_ALUMINIUM),
    topic('acid-sea-bank', 'Ocean', 'The sea turns sour, slowly', 'Carbon changes the water itself.', [
      'The ocean absorbs carbon dioxide, which forms a weak acid in seawater.',
      'Surface pH has fallen about 0.1 units since the industrial era.',
      'Corals, oysters and plankton build shells from that same shifting chemistry.',
    ], 'Acidification arrives alongside warming, so marine life absorbs both at once.', NOAA_ACID),
    topic('old-growth', 'Forests', 'Age beats area', 'An old wood is not a new one.', [
      'Older forests hold more carbon and more species than young plantations.',
      'Dead wood and deep litter are part of that value.',
      'Protecting a standing forest avoids emissions that replanting cannot quickly undo.',
    ], 'A plantation replaces the trees, not the centuries.', CLIMATE_CO2),
    topic('warmest-year-bank', 'Climate', 'The warmest year on record', 'One hot year, one long trend.', [
      '2024 was the warmest year in the global record, about 1.55 degrees Celsius above the 1850 to 1900 average.',
      'A single hot year does not settle a long run average, which is what targets track.',
      'What people feel is the pattern: hotter spells, heavier rain, longer dry stretches.',
    ], 'Records keep breaking because the baseline rises, not because one summer was unlucky.', WMO_2024),
    topic('night-release', 'Geography', 'The city after dark', 'The ground is still warm.', [
      'Pavement releases stored heat through the night, so cities cool less than the countryside.',
      'A night that never drops below a threshold is what makes heat dangerous.',
      'Ventilation corridors and water move that heat out faster.',
    ], 'The overnight low, not the midday high, decides who sleeps and who does not.', EPA_HEAT),
  ],
  [
    topic('food-waste-bank', 'Waste', 'Food that is grown and binned', 'Waste starts long before the bin.', [
      'About 1.05 billion tonnes of food were wasted in 2022.',
      'Food never eaten accounts for roughly 8 to 10 percent of greenhouse gas emissions.',
      'Planning meals beats composting, which comes after the loss.',
    ], 'Binning food also bins the water, fuel and land that grew it.', UNEP_FOOD),
    topic('sour-sea', 'Ocean', 'The sea turned sour', 'Acidity is a chemistry change, not a taste.', [
      'Seawater acidity has risen about 30 percent since the industrial revolution.',
      'Carbon dioxide dissolving into water drives that shift.',
      'More acidic water makes it harder for shells, corals and plankton to build themselves.',
    ], 'A shift of a tenth of a pH unit sounds tiny and is chemically large.', NOAA_ACID),
    topic('one-third-food', 'Waste', 'One third never eaten', 'Wasted food is wasted everything.', [
      'Roughly one third of food produced for people is lost or wasted, about 1.3 billion tonnes a year.',
      'Losses happen at the farm, in transit, in shops and in kitchens.',
      'Food left to rot in landfill releases methane, a strong greenhouse gas.',
    ], 'Throwing out food also throws away the water, fuel and land that made it.', FAO_WASTE),
    topic('plan-for-heat', 'Climate', 'Plan for heat', 'Heat is predictable; harm is not inevitable.', [
      'Avoid strenuous work during the hottest part of the day.',
      'Spend two to three hours a day somewhere genuinely cool.',
      'Check on older neighbours and anyone living alone.',
    ], 'WHO advises keeping living rooms below about 32 degrees by day and 24 at night.', WHO_HEAT),
    topic('soil-alive-bank', 'Nature', 'Soil is alive', 'A handful is an ecosystem.', [
      'A teaspoon of healthy soil can hold billions of microorganisms.',
      'Roots and fungi trade sugar and water underground all season.',
      'Mulch and compost feed that community; bare soil bakes and washes off.',
    ], 'Covered soil keeps water; bare soil sheds it.', IPBES_POLLEN),
    topic('carbon-stays', 'Climate', 'Carbon does not clock out', 'Emissions outlast their authors.', [
      'A share of the carbon dioxide released today stays in the air for centuries.',
      'Warming therefore tracks the running total emitted, not the current yearly rate.',
      'Cutting methane and other short-lived gases slows the rate sooner.',
    ], 'The total is the thermostat; the rate is how fast the dial turns.', CLIMATE_CO2),
    topic('reef-catch', 'Ocean', 'A quarter of the catch', 'Reefs feed people directly.', [
      'Reefs cover under 1 percent of the sea floor but host about a quarter of marine species.',
      'Coastal communities draw protein and income from reef fish.',
      'Bleaching strips the structure young fish use as shelter.',
    ], 'A reef is habitat first and scenery second.', NOAA_CORAL),
    topic('three-quarters-crops', 'Nature', 'Three quarters of crop types', 'A percentage can hide its own units.', [
      'About three quarters of food-crop types depend at least partly on animal pollination.',
      'That counts crop types, not the weight of the harvest.',
      'Pollinators lose ground to habitat loss, pesticides and heat.',
    ], 'Cereals, the bulk of calories, mostly do not need pollinators, which is why the two numbers differ.', IPBES_POLLEN),
  ],
  [
    topic('number-in-air', 'Climate', 'The number in the air', 'One measurement, read worldwide.', [
      'Global average carbon dioxide reached 422.8 parts per million in 2024.',
      'That is the highest in the modern record kept by NOAA.',
      'The rise comes from burning coal, oil and gas, plus land clearing.',
    ], 'Parts per million sounds small because the atmosphere is very large, not because the number is.', CLIMATE_CO2),
    topic('repair-first', 'Waste', 'Repair beats replace', 'Most emissions happen before you switch it on.', [
      'Making a new device costs far more emissions than using it does.',
      'A spare part, a battery swap or a repair cafe keeps materials in service.',
      'Buying used keeps the metal and plastic already mined in use.',
    ], 'The greenest device is usually the one already in your hand.', EPA_ALUMINIUM),
    topic('four-inches', 'Geography', 'Four inches, measured', 'Averages hide the local story.', [
      'Global mean sea level has risen about 10 centimetres, roughly four inches, since 1993.',
      'Satellites and tide gauges independently agree on the trend.',
      'Melting land ice and expanding warm water each contribute a share.',
    ], 'The average is small; the difference in how often a coast floods is not.', NASA_LEVEL),
    topic('forest-sponge-bank', 'Forests', 'Forests are sponges', 'Trees slow the rain down.', [
      'A canopy breaks rainfall so water soaks in instead of running off.',
      'Roots hold soil, so slopes lose less ground in heavy rain.',
      'Forest shade keeps streams cooler for fish and insects.',
    ], 'A standing tree usually shelters and cools more than a newly planted one.', CLIMATE_CO2),
    topic('downhill-system', 'Geography', 'Downhill is a system', 'Where water lands decides where it goes.', [
      'Rain on bare soil soaks in; rain on paving runs off.',
      'Gutters and drains move that runoff fast, straight toward the nearest river.',
      'Short heavy storms therefore flood paved ground far sooner than fields.',
    ], 'Green space is drainage infrastructure, not decoration.', READY_FLOOD),
    topic('heat-emergency', 'Climate', 'Heat stroke is an emergency', 'Confusion is the warning sign.', [
      'Heat stroke means a body temperature above 40 degrees with confusion or collapse.',
      'It is fatal if cooling is delayed, so call for help first.',
      'Cool the person fast with water, fanning and shade; do not give aspirin or paracetamol.',
    ], 'Thirst arrives late; drinking regularly beats drinking when thirsty.', WHO_HEAT),
    topic('shade-route', 'Forests', 'Shade on the walk', 'The route matters as much as the park.', [
      'Tree lined streets are measurably cooler than bare pavement.',
      'Shade along a daily walking route protects the people who use it.',
      'Young trees need watering through their first two dry seasons.',
    ], 'A planted tree is a promise that somebody keeps watering it.', EPA_HEAT),
    topic('flowers-all-season', 'Nature', 'Flowers all season', 'Pollinators need the gaps filled.', [
      'Pollinators need nectar through the whole season, not one flowering week.',
      'A few late flowering plants bridge the hungry weeks.',
      'Different flower shapes suit different pollinators.',
    ], 'The hungry gap decides which pollinators return next year.', IPBES_POLLEN),
  ],
  [
    topic('city-heat', 'Climate', 'Why your street runs hotter', 'Paving holds the day.', [
      'Roads and roofs soak up heat and hand it back slowly after sunset.',
      'Tree shade and pale surfaces measurably cool the air beside them.',
      'Heat maps show which blocks need shade first.',
    ], 'Two streets a block apart can differ by several degrees at night.', EPA_HEAT),
    topic('bottle-loop', 'Waste', 'A bottle is a resource', 'Metal and glass loop back.', [
      'Recycling aluminium takes far less energy than smelting it from ore.',
      'Clean, dry and sorted material is what actually gets processed.',
      'Reuse beats recycling wherever a container can go back intact.',
    ], 'Sorting does the work the recycling plant cannot do for you.', EPA_ALUMINIUM),
    topic('urban-water', 'Geography', 'Where the rain goes', 'A city is a drainage decision.', [
      'Concrete sends rain straight to drains, so the ground never refills.',
      'Planting strips, ponds and permeable paving slow that journey.',
      'Slow water also cools a street on a hot day.',
    ], 'Every paved surface is a small decision about the next flood.', READY_FLOOD),
    topic('half-the-air', 'Ocean', 'Half the air starts at sea', 'Breathing is a marine service.', [
      'The ocean generates about 50 percent of the oxygen we need.',
      'Most of it comes from plankton drifting in the sunlit surface layer.',
      'The same water takes up roughly 30 percent of the carbon dioxide released by burning fuel.',
    ], 'Oxygen and carbon move through the same water, so warming and acidifying the ocean touches both.', UN_OCEAN),
    topic('sea-rise', 'Ocean', 'Water that will not go back', 'Sea level is a one way number.', [
      'Global mean sea level has risen about 21 to 24 centimetres since 1880.',
      'Warming water expands, and melting land ice adds more.',
      'Low lying deltas feel each centimetre first.',
    ], 'Sea level does not retreat between storms; it only steps up.', NASA_SEA),
    topic('shade-on-the-way', 'Forests', 'Shade on the walk', 'The route matters as much as the park.', [
      'Tree lined streets are measurably cooler than bare pavement.',
      'Shade along a walking route protects the people who use it daily.',
      'Young trees need watering through their first two dry seasons.',
    ], 'A planted tree is a promise that someone keeps watering it.', EPA_HEAT),
    topic('cool-roof', 'Nature', 'White walls, cooler rooms', 'Surface colour is a thermostat.', [
      'Pale roofs and walls absorb less sunlight and pass less heat inside.',
      'Shade over a window often beats a fan in the same room.',
      'Insulation holds the difference through the hottest hours.',
    ], 'Reflecting sunlight is cheaper than removing the heat it becomes.', EPA_HEAT),
    topic('where-heat-goes', 'Ocean', 'Where the heat goes', 'The sea keeps the score.', [
      'More than 90 percent of the heat trapped since 1970 has been absorbed by the ocean.',
      'Water expands as it warms, so stored heat lifts the sea surface too.',
      'That heat comes back out as stronger storms and longer heatwaves.',
    ], 'The atmosphere holds a small share of the extra energy, which is why the air warms more slowly than the sea.', NASA_OCEAN),
  ],
]

export default knowledgeRounds
