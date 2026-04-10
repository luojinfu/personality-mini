const QUESTIONS = [
  {
    id: 1,
    prompt: 'A free evening suddenly opens up. What sounds better?',
    options: [
      { text: 'Text friends and turn it into a plan.', scores: { E: 2, P: 1 } },
      { text: 'Keep it quiet and enjoy solo time.', scores: { I: 2, J: 1 } }
    ]
  },
  {
    id: 2,
    prompt: 'When a new problem appears, what do you trust first?',
    options: [
      { text: 'Past experience and concrete facts.', scores: { S: 2, T: 1 } },
      { text: 'Patterns, ideas, and possibilities.', scores: { N: 2, F: 1 } }
    ]
  },
  {
    id: 3,
    prompt: 'In team discussions, which role feels natural?',
    options: [
      { text: 'Speak early and shape the direction live.', scores: { E: 2, T: 1 } },
      { text: 'Listen first, then respond with structure.', scores: { I: 2, J: 1 } }
    ]
  },
  {
    id: 4,
    prompt: 'What matters more when making a decision?',
    options: [
      { text: 'Logic, efficiency, and fairness.', scores: { T: 2, J: 1 } },
      { text: 'Harmony, feeling, and human impact.', scores: { F: 2, P: 1 } }
    ]
  },
  {
    id: 5,
    prompt: 'Before a trip, you are more likely to...',
    options: [
      { text: 'Build an itinerary and check the details.', scores: { J: 2, S: 1 } },
      { text: 'Keep it flexible and improvise on the way.', scores: { P: 2, N: 1 } }
    ]
  },
  {
    id: 6,
    prompt: 'A friend vents to you. Your first instinct is to...',
    options: [
      { text: 'Break down the issue and suggest fixes.', scores: { T: 2, S: 1 } },
      { text: 'Sit with their feelings and support them.', scores: { F: 2, I: 1 } }
    ]
  },
  {
    id: 7,
    prompt: 'In a brand-new environment, you usually...',
    options: [
      { text: 'Start talking and settle in fast.', scores: { E: 2, N: 1 } },
      { text: 'Observe quietly before joining in.', scores: { I: 2, S: 1 } }
    ]
  },
  {
    id: 8,
    prompt: 'Which kind of work do you enjoy more?',
    options: [
      { text: 'Clear goals with a visible path.', scores: { J: 2, S: 1 } },
      { text: 'Open-ended work with room to explore.', scores: { P: 2, N: 1 } }
    ]
  },
  {
    id: 9,
    prompt: 'Which kind of signal feels more trustworthy?',
    options: [
      { text: 'Data, evidence, and measurable proof.', scores: { T: 2, S: 1 } },
      { text: 'Context, instinct, and overall vibe.', scores: { F: 2, N: 1 } }
    ]
  },
  {
    id: 10,
    prompt: 'When learning a new skill, you prefer to...',
    options: [
      { text: 'Follow a guide and master the basics first.', scores: { S: 2, J: 1 } },
      { text: 'Experiment quickly and learn by doing.', scores: { N: 2, P: 1 } }
    ]
  },
  {
    id: 11,
    prompt: 'After several busy days, how do you recharge?',
    options: [
      { text: 'See people and get energy from activity.', scores: { E: 2, F: 1 } },
      { text: 'Retreat, reset, and recover quietly.', scores: { I: 2, T: 1 } }
    ]
  },
  {
    id: 12,
    prompt: 'How do you usually treat deadlines?',
    options: [
      { text: 'Finish early so the mind stays clear.', scores: { J: 2, T: 1 } },
      { text: 'Use pressure well and land it near the end.', scores: { P: 2, F: 1 } }
    ]
  }
]

const RESULT_MAP = {
  INTJ: {
    code: 'INTJ',
    title: 'Strategic Architect',
    summary: 'You naturally think in systems, plan long arcs, and prefer clarity before motion.',
    strengths: ['Strong long-range thinking', 'High standards', 'Independent judgment'],
    risks: ['Can feel distant', 'May over-design before shipping'],
    advice: 'Share your reasoning earlier so others can follow your direction.',
    vibe: 'Quiet precision with strong internal direction.'
  },
  INFP: {
    code: 'INFP',
    title: 'Meaning Seeker',
    summary: 'You are guided by values, inner alignment, and work that feels emotionally true.',
    strengths: ['Deep empathy', 'Rich imagination', 'Strong personal conviction'],
    risks: ['May overthink choices', 'Can avoid direct conflict'],
    advice: 'Convert ideals into one small next action and momentum gets easier.',
    vibe: 'Soft presence, strong inner compass.'
  },
  ENTP: {
    code: 'ENTP',
    title: 'Idea Catalyst',
    summary: 'You light up around novelty, challenge assumptions, and move quickly through possibilities.',
    strengths: ['Fast pattern recognition', 'Creative reframing', 'Bold communication'],
    risks: ['Too many open loops', 'May lose interest in routine execution'],
    advice: 'Pick one bet worth finishing and your edge becomes very visible.',
    vibe: 'High-energy curiosity with disruptive charm.'
  },
  ESFJ: {
    code: 'ESFJ',
    title: 'Community Anchor',
    summary: 'You notice people, keep teams steady, and often turn loose plans into dependable action.',
    strengths: ['Reliable execution', 'Strong social awareness', 'High responsibility'],
    risks: ['Can overextend for others', 'May absorb external pressure too easily'],
    advice: 'Protect your own limits so your support stays generous and sustainable.',
    vibe: 'Warm structure with people-first momentum.'
  },
  ISFP: {
    code: 'ISFP',
    title: 'Sensitive Creator',
    summary: 'You respond to atmosphere, experience, and personal freedom, moving best when things feel alive.',
    strengths: ['Adaptable style', 'Fine emotional sensitivity', 'Natural taste and feel'],
    risks: ['Plans can stay loose', 'Long horizons may feel heavy'],
    advice: 'A simple deadline plus one clear target helps your ideas land in the real world.',
    vibe: 'Gentle instinct with flexible expression.'
  },
  DEFAULT: {
    code: 'ENFP',
    title: 'Possibility Explorer',
    summary: 'You are energized by people, meaning, and new angles, usually seeing more than one path forward.',
    strengths: ['High enthusiasm', 'Inventive thinking', 'Human connection'],
    risks: ['Focus may scatter', 'Follow-through can vary with interest'],
    advice: 'Narrow the field before you sprint and your energy becomes a real advantage.',
    vibe: 'Bright curiosity with emotional range.'
  }
}

const PRODUCT_META = {
  brand: 'Persona Lab',
  heroTitle: 'A polished personality test mini program built for launch practice',
  heroSubtitle: 'This version is designed to feel like a real lightweight consumer product: branded, coherent, and ready for demo, review, and launch workflow drills.',
  legalNote: 'This assessment is for self-reflection and entertainment. It is not a medical or psychological diagnosis.',
  highlights: ['12 quick questions', 'Local scoring engine', 'Saved history', 'Share-ready result style']
}

module.exports = {
  QUESTIONS,
  RESULT_MAP,
  PRODUCT_META
}
