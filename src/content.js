export const github = 'https://github.com/JelaniB0'
export const linkedin = 'https://www.linkedin.com/in/jelanibeaugris/'
export const email = 'j.e.beaugris@gmail.com'
export const files = [
  {
    name: 'Jelani Beaugris',
    type: 'Résumé',
    file: 'jelani-beaugris-resume',
    description: 'Education, technical skills, research and industry experience.',
  },
  {
    name: 'Difficulty-Aware LLM Backbone Selection with Contextual Bandits',
    type: 'Research report',
    file: 'difficulty-aware-routing',
    description: 'How question difficulty affects model selection and inference cost.',
  },
  {
    name: 'Challenge-Aware Chess',
    type: 'Project report',
    file: 'challenge-aware-chess',
    description: 'Translating natural language into constraints on a chess engine.',
  },
].map((doc) => ({ ...doc, url: './documents/' + doc.file + '.pdf', date: 'Dec 2026' }))

export const paper = {
  title:
    'Using Stance Detection Models to Improve Our Understanding of the Firearm Policy Debate on Social Media',
  venue: '2025 IEEE International Conference on Data Mining Workshops (ICDMW)',
  authors: [
    'Camden Baucom',
    'Imani Allah',
    'Jelani Beaugris',
    'Chloe Bogen',
    'Rylee Brown',
    'John Cheek',
    'Kathleen Higgins',
    'Erin Kendall',
    'Charles Prince',
    'Unzila Sakina',
    'Riley Stacy',
    'Sultana Yeasmin',
    'Mohamed Ahmed',
    'Rebecca Ansell',
    'Lisa Singh',
  ],
  doi: '10.1109/ICDMW69685.2025.00365',
  link: 'https://ieeexplore.ieee.org/document/11415756/',
  description:
    'We compared classical classifiers and fine-tuned language models on posts about four firearm policies. With limited labels, we tested generated training examples and found that patterns of support and opposition varied across Reddit, Bluesky and Truth Social.',
}

export const research = [
  {
    id: 'routing',
    type: 'Research report',
    title: files[1].name,
    by: 'Jelani Beaugris and Pradipthi Bammidi',
    summary:
      'Can we tell when a question is hard enough to justify a more expensive language model?',
    repo: github + '/MAS-Proof-Of-Concept/tree/linucb',
    doc: files[1],
    details: [
      [
        'Approach',
        'We used 36,497 RouterBench questions with outcomes from 11 models. A frozen MPNet encoder and an ensemble of neural networks estimated difficulty for three groups of models. We blended those estimates with results from similar questions.',
      ],
      [
        'Routing',
        'A LinUCB contextual bandit used these estimates to choose GPT-5 Nano, GPT-4.1 Mini or GPT-5.1. Each answer gave the router feedback on correctness and cost.',
      ],
      [
        'What changed',
        'The neural predictor lowered held-out mean squared error by 14.1% against a benchmark-family mean. That improvement didn’t consistently lead to better routing. Fixed GPT-4.1 Mini had the highest mean reward under our cost penalty.',
      ],
    ],
  },
  {
    id: 'advising',
    type: 'Research prototype',
    title: 'Multi-Agent Academic Advising System',
    by: 'Rutgers University–New Brunswick',
    summary:
      'A course advisor that checks prerequisites against a graph before recommending what to take next.',
    repo: github + '/Rutgers-Multi-Agent-System-Research',
    details: [
      [
        'The problem',
        'A course can fit a student’s interests perfectly and still be out of reach next semester. I built an advising prototype that pairs language models with rules a student can trace.',
      ],
      [
        'Architecture',
        'The Microsoft Agent SDK orchestrates Azure-hosted models. Specialists retrieve catalog information from ChromaDB, read academic history and plan courses. Breadth-first and depth-first search check prerequisite paths deterministically. The current version also has a fallback response writer.',
      ],
      [
        'Research evaluation',
        'In our original six-agent evaluation against a single GPT-4.1 agent, reported hallucinations fell from 76% to 42% and satisfaction rose from 30% to 82%. These figures describe that experiment. We also tracked latency and model costs.',
      ],
    ],
  },
  {
    id: 'stance',
    type: 'IEEE publication',
    title: paper.title,
    summary: paper.description,
    by: paper.venue,
  },
]
export const results = [
  ['Trained predictor', 79.63, 0.651, 0.503],
  ['LLM scorer', 79.34, 0.96, 0.36],
  ['No predictor', 80.81, 0.668, 0.506],
  ['GPT-5 Nano', 54.92, 0.349, 0.392],
  ['GPT-4.1 Mini', 80.73, 0.658, 0.51],
  ['GPT-5.1', 88.67, 2.939, -0.44],
]
export const projects = [
  {
    id: 'discharge',
    title: 'DischargeAI',
    type: '1st place · Rutgers Health Hack 2026',
    summary:
      'A multilingual going-home plan for patients and caregivers, built from clinical discharge notes.',
    by: 'Ops Unleashed track · October 2026',
    repo: 'https://github.com/sameerj05/DischargeAI',
    details: [
      [
        'My role',
        'I led the agent architecture on a multidisciplinary team that included a physician. We wanted patients to leave the hospital with clear steps they could follow at home. Our prototype won first place in the Ops Unleashed track.',
      ],
      [
        'From notes to a plan',
        'Three LangGraph agents extract context, draft a checklist and review it. Claude Sonnet 4.6 runs on AWS Bedrock alongside parallel extraction with Comprehend Medical. AgentCore executes the workflow, DynamoDB stores plans, and a React and TypeScript interface presents them in multiple languages.',
      ],
      [
        'Handling omissions',
        'A missed detail can trigger a targeted edit, a section rewrite or a full retry. Unresolved issues go to a clinician. This hackathon prototype has not been clinically validated or deployed for patient care. A next step would be testing translated instructions with clinicians and caregivers.',
      ],
    ],
  },
  {
    id: 'chess',
    title: 'Challenge-Aware Chess',
    type: 'Neuro-symbolic AI',
    summary:
      'A chess engine that can follow a challenge written in ordinary language across multiple turns.',
    by: 'Matthew Imhoff and Jelani Beaugris · Project report',
    repo: 'https://github.com/BlobfishRepo/chess-challenge-agent',
    doc: files[2],
    demo: 'https://drive.google.com/file/d/1-JxTxAsavOuzvhpWoGEUkGUHvSvlz5g0/view?usp=sharing',
    details: [
      [
        'Remembering a rule',
        'A fine-tuned language model translates each challenge into a formal grammar. A reward machine tracks obligations across turns. Monte Carlo Tree Search combines that state with a policy trained through supervised and reinforcement learning and a frozen Stockfish NNUE evaluator.',
      ],
      [
        'Across 7,000 held-out games',
        'When only our agent was constrained, it satisfied the challenge in 90.9% of resolved games. Against Stockfish set to UCI_Elo 1800, its match score was 32.0% with only our agent constrained and 81.5% with both players constrained. Translating ambiguous language remains a limitation.',
      ],
    ],
  },
  {
    id: 'trending',
    title: 'RUTrending',
    type: 'Data engineering · Full stack',
    by: 'Independent project · Rutgers Residence Life',
    summary:
      'An analytics tool inspired by the questions I had as a resident assistant about patterns across campus.',
    repo: github + '/RUTrending',
    details: [
      [
        'A campus-wide view',
        'I built a Next.js, React and TypeScript application to study trends across 1,150+ structured incident records from four campuses and roughly 45 buildings.',
      ],
      [
        'Dividing the work',
        'In the Python experiments, a LangGraph workflow runs independent analyses in parallel after intake. A final synthesis step brings the eight-agent pipeline together. PostgreSQL grounds the analysis in counts, and I compared alternative architectures to study response quality and latency.',
      ],
    ],
  },
  {
    id: 'simulation',
    title: 'Agent Routing Simulator',
    type: 'Early experiment · Python',
    by: 'SNN-RL-Experimenting',
    summary: 'An offline testbed for deciding which agents should communicate on a limited budget.',
    repo: github + '/SNN-RL-Experimenting',
    details: [
      [
        'Current milestone',
        'The deterministic simulator compares a rule-based controller with seeded random routing across tasks of varying difficulty. It records the sequence and cost of each decision. These baselines are the starting point for future experiments with learned controllers.',
      ],
    ],
  },
]
export const roles = [
  [
    'ADP',
    'Software Engineer Intern',
    'Jun – Aug 2026',
    'Roseland, NJ',
    'I automated daily data ingestion and built PySpark pipelines that processed 27.6 million KYC records for financial crime risk analysts. The new sampling workflow cut manual tuning and sampling from about two months to one. A Databricks dashboard let analysts recalculate risk across 2.2 million KYC records in about 10 seconds.',
    'PySpark, SQL, Databricks, Delta Lake, Unity Catalog, Jenkins, Bitbucket',
  ],
  [
    'Rutgers University',
    'Undergraduate Agentic AI Researcher',
    'Nov 2025 – Dec 2026',
    'New Brunswick, NJ',
    'I studied how agents choose collaborators and language models. In academic advising and math reasoning experiments, I measured what those choices cost in accuracy, time and money.',
    'Python, Azure OpenAI, Microsoft Agent SDK, ChromaDB, LinUCB',
  ],
  [
    'Georgetown University',
    'Undergraduate ML Research Intern',
    'Jun – Aug 2025',
    'Washington, DC',
    'I fine-tuned BERT and LLaMA and compared them with classical models for stance detection. My experiments reached about 75% test accuracy and 0.74 macro-F1. I presented our findings in a poster and a talk, and co-authored the IEEE workshop paper.',
    'PyTorch, Hugging Face Transformers, scikit-learn',
  ],
]
export const coursework = {
  'AI & machine learning': [
    ['530', 'Principles of Artificial Intelligence', 'Graduate · Fall 2026'],
    ['425', 'Brain-Inspired Computing', 'Fall 2026'],
    ['462', 'Deep Learning', 'Spring 2026'],
    ['461', 'Machine Learning Principles', 'Spring 2026'],
    ['440', 'Introduction to Artificial Intelligence', 'Fall 2025'],
    ['493', 'Independent Study in Computer Science', 'Fall 2026'],
  ],
  'CS foundations': [
    ['344', 'Design and Analysis of Computer Algorithms'],
    ['211', 'Computer Architecture'],
    ['205 / 206', 'Discrete Structures I & II'],
    ['112', 'Data Structures'],
  ],
  'Math & data': [
    ['439', 'Introduction to Data Science'],
    ['250', 'Introduction to Linear Algebra'],
    ['151 / 152', 'Calculus I & II'],
  ],
}
export const skills = [
  ['Languages', 'Python, Java, TypeScript, JavaScript, SQL'],
  [
    'AI & ML',
    'PyTorch, Transformers, scikit-learn, LangGraph, Microsoft Agent SDK, reinforcement learning, retrieval-augmented generation',
  ],
  [
    'Cloud & data',
    'AWS Bedrock, AgentCore, DynamoDB, Azure OpenAI, Spark, PySpark, Databricks, Delta Lake, Unity Catalog, PostgreSQL, ChromaDB',
  ],
  ['Web', 'React, Next.js, Tailwind CSS'],
  ['Developer tools', 'Git, Linux, Jenkins, Bitbucket, Jira, Confluence, Claude Code, Codex, Kiro'],
]

// Sleeve artwork and canonical album links from the Apple Music catalog.
export const artists = [
  [
    'Men I Trust',
    'Oncle Jazz',
    'oncle-jazz',
    'https://music.apple.com/us/album/oncle-jazz/1473993015',
  ],
  [
    'Vansire',
    'Angel Youth',
    'angel-youth',
    'https://music.apple.com/us/album/angel-youth/1624142275',
  ],
  ['Playboi Carti', 'Die Lit', 'die-lit', 'https://music.apple.com/us/album/die-lit/1381553184'],
  [
    'Destroy Lonely',
    'If Looks Could Kill',
    'if-looks-could-kill',
    'https://music.apple.com/us/album/if-looks-could-kill/1685923963',
  ],
  [
    'Lil Uzi Vert',
    'Luv Is Rage 2',
    'luv-is-rage-2',
    'https://music.apple.com/us/album/luv-is-rage-2/1274598012',
  ],
  [
    'Coldplay',
    'Parachutes',
    'parachutes',
    'https://music.apple.com/us/album/parachutes/1122782080',
  ],
  ['Gorillaz', 'Demon Days', 'demon-days', 'https://music.apple.com/us/album/demon-days/850571319'],
  [
    'Frank Sinatra',
    'Come Fly With Me',
    'come-fly-with-me',
    'https://music.apple.com/us/album/come-fly-with-me-remastered/725832249',
  ],
  [
    'Beethoven',
    'Beethoven: Symphony No. 9',
    'symphony-9',
    'https://music.apple.com/us/album/beethoven-symphony-no-9/1440743071',
  ],
].map(([name, title, slug, url]) => ({ name, title, cover: './sleeves/' + slug + '.jpg', url }))

export const workTitles = {
  routing: 'Difficulty-aware LLM routing',
  advising: 'Rutgers CS course advisor',
  stance: 'Stance detection in firearm policy debates',
  discharge: 'DischargeAI',
  chess: 'Challenge-Aware Chess',
  trending: 'RUTrending',
  simulation: 'Agent Routing Simulator',
}
