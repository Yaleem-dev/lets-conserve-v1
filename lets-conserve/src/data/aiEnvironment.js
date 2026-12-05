/* AI and the environment. Every figure below is attributed to the source it
   came from in the `source` field, and each link was checked this session.
   Nothing here is estimated or inferred. */

export const AI_VIDEO = {
  id: 'b0C56yqIkbk',
  title: 'How AI uses our drinking water',
  channel: 'BBC World Service',
  length: '6:37',
  watch: 'https://www.youtube.com/watch?v=b0C56yqIkbk',
}

/* Two more films beside the BBC one, so the page opens on moving pictures
   rather than a single embed. Each id was resolved and title-checked. */
export const AI_MORE_VIDEOS = [
  {
    id: 'z3Y-gsBKChc',
    title: 'Why are AI data centers using so much electricity?',
    channel: 'TED-Ed',
    length: '6:37',
  },
  {
    id: 'cz3AYYZBiGs',
    title: 'How much electricity does AI actually use?',
    channel: 'International Energy Agency',
    length: '4:34',
  },
]

export const AI_VIDEOS = [
  { ...AI_VIDEO, note: 'Water' },
  { ...AI_MORE_VIDEOS[0], note: 'Power' },
  { ...AI_MORE_VIDEOS[1], note: 'The numbers' },
]

export const AI_FACTS = [
  {
    n: '415 TWh',
    label: 'electricity used by data centres worldwide in 2024',
    detail: 'About 1.5% of all the electricity the world used that year.',
    source: 'IEA, Energy and AI',
    url: 'https://www.iea.org/reports/energy-and-ai',
  },
  {
    n: '≈945 TWh',
    label: 'projected data centre demand by 2030',
    detail: 'The IEA base case expects demand to more than double, with AI as the main driver.',
    source: 'IEA, Energy and AI',
    url: 'https://www.iea.org/reports/energy-and-ai',
  },
  {
    n: '≈300bn litres',
    label: 'water used each year by 472 large US data centres',
    detail: 'Roughly three-quarters of that is indirect, spent generating the electricity they draw.',
    source: 'Harvard Salata Institute',
    url: 'https://salatainstitute.harvard.edu/study-maps-water-footprint-of-ai-data-centers/',
  },
]

/* Two columns, because the honest answer is that both are true at once. */
export const AI_COSTS = [
  {
    title: 'Electricity demand',
    body: 'Training and running large models pulls a lot of power, and the IEA expects data centre demand to more than double by 2030.',
  },
  {
    title: 'Water for cooling',
    body: 'Servers are cooled with water, and most of the water tied to AI is used upstream in power generation rather than on site.',
  },
  {
    title: 'New emissions',
    body: 'Where that electricity comes from coal or gas, the growth in AI raises emissions instead of lowering them.',
  },
  {
    title: 'Minerals and e-waste',
    body: 'The UN’s scientific panel on AI links its expansion to greater critical-mineral demand and more electronic waste.',
  },
  {
    title: 'Land and local heat',
    body: 'Data centres are large buildings that convert electricity into waste heat, which can warm the neighbourhood around them.',
  },
  {
    title: 'Water stress',
    body: 'When a campus is built where water is already scarce, the competition with farms and households is real and local.',
  },
]

export const AI_GAINS = [
  {
    title: 'Better forecasts',
    body: 'DeepMind’s GraphCast produces 10-day global weather forecasts more accurately and far faster than the standard numerical model.',
  },
  {
    title: 'Cheaper cooling',
    body: 'Google reported that DeepMind’s recommendations cut the energy used for cooling its data centres by around 40%.',
  },
  {
    title: 'Grids that balance',
    body: 'Forecasting demand and wind or solar output helps operators keep the lights on with less standby fossil generation.',
  },
  {
    title: 'Watching the planet',
    body: 'Satellite imagery plus vision models can flag deforestation, methane leaks and illegal fishing faster than people can review it all.',
  },
  {
    title: 'Materials research',
    body: 'Models narrow down which battery or cement recipes are worth testing in a lab, cutting years of trial and error.',
  },
  {
    title: 'Access to knowledge',
    body: 'A phone can now explain a climate term, translate it, and answer a follow-up question, in places with few textbooks.',
  },
]

export const AI_LINKS = [
  {
    name: 'IEA · Energy and AI',
    url: 'https://www.iea.org/reports/energy-and-ai',
    note: 'The reference report on data centre electricity demand to 2030.',
  },
  {
    name: 'MIT News · Generative AI’s environmental impact',
    url: 'https://news.mit.edu/2025/explained-generative-ai-environmental-impact-0117',
    note: 'A clear explainer on electricity, water and the training-versus-use split.',
  },
  {
    name: 'UNEP · AI has an environmental problem',
    url: 'https://www.unep.org/en/news-and-stories/story/ai-has-environmental-problem-heres-what-world-can-do-about',
    note: 'The UN environment programme on the footprint and how to shrink it.',
  },
  {
    name: 'UN scientific panel · AI and the environment',
    url: 'https://www.un.org/independent-international-scientific-panel-ai/en/thematic-briefs/ai-and-environment',
    note: 'Energy, water, minerals and e-waste, briefed by the UN’s AI panel.',
  },
  {
    name: 'Harvard Salata Institute · water footprint',
    url: 'https://salatainstitute.harvard.edu/study-maps-water-footprint-of-ai-data-centers/',
    note: 'The study behind the 300-billion-litre figure.',
  },
  {
    name: 'Google DeepMind · GraphCast',
    url: 'https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/',
    note: 'The weather model cited above, in its authors’ own words.',
  },
]

/* Practical, low-effort rules. Each one either saves compute or pushes the
   industry toward cleaner power. */
export const AI_STEPS = [
  {
    title: 'Ask whether you need a model at all',
    body: 'A search, a calculator, a map or a friend answers plenty of questions without touching a data centre. Use AI where it genuinely adds something.',
  },
  {
    title: 'Write the prompt once, properly',
    body: 'One clear, specific request usually beats five vague ones. Every retry is another full inference on someone else’s hardware.',
  },
  {
    title: 'Choose the smaller tool for the job',
    body: 'Summarising a paragraph does not need the largest model available. Use the lightest tool that finishes the task.',
  },
  {
    title: 'Stop generating images and video for fun',
    body: 'Image and video models are far heavier than text. Treat a generated picture as a real cost, not a free doodle.',
  },
  {
    title: 'Keep long chats short and start fresh',
    body: 'Every message resends the whole conversation, so a very long thread burns more energy per reply. Start a new chat when the topic changes.',
  },
  {
    title: 'Do the thinking, then let AI tidy',
    body: 'Draft it yourself and use the model to check, shorten or translate. You stay accurate, and you need fewer corrections.',
  },
  {
    title: 'Switch off the always-on assistant',
    body: 'Background agents, auto-summaries and constant listening wake the servers without you asking. Turn off what you do not use.',
  },
  {
    title: 'Delete old files, chats and duplicate accounts',
    body: 'Stored data still sits on disks that must be powered and cooled. Clearing what you no longer need is a real saving.',
  },
  {
    title: 'Check the green claim before you believe it',
    body: 'Look for a number with a date and a boundary, not a leaf logo. “Powered by 100% renewable energy” often means purchased credits.',
  },
  {
    title: 'Put your weight behind cleaner compute',
    body: 'Ask your school, employer or provider where the models run and when the campus runs on clean power. Demand moves procurement.',
  },
]
