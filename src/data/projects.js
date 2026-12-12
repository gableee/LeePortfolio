// Projects shown on the home page. Story pages (VoteX, LIWANAG) live in src/pages.

export const votex = {
  label: 'Undergraduate thesis · Jan–Sept 2026',
  url: 'https://vote-x.app',
  line: 'As project lead and sole developer on a three-person team, I built a student election platform. Voters can confirm their ballots were recorded. Organisers can track results and analyse feedback.',
  dashboard: {
    img: '/frames/VX_Dashboard.jpg',
    title: 'VoteX election dashboard showing candidate rankings, vote totals and turnout over time',
    figure: true,
  },
  // the clickable system diagram: boxes, which edges light up, and the clip each one plays
  nodes: [
    { x: 40, y: 142, title: 'VoteX app', sub: 'React · CSS', edges: [0], video: 'VX_BrowseCandidates', head: 'Voters compare candidates, then vote', text: 'Students sign in, compare candidates side by side, cast a ballot and leave feedback.', chapter: 'journey' },
    { x: 290, y: 142, title: 'Election API', sub: 'Node.js · REST', edges: [0, 1, 2], video: 'VX_FileCandidacy', head: 'One service for the whole election', text: 'Setup, candidacy filing, voting and results all go through one Node.js API, with separate access for admins, voters and candidates.', chapter: 'architecture' },
    { x: 560, y: 47, title: 'Election data', sub: 'Supabase · Postgres', edges: [1, 3, 5], video: 'VX_VoterPulse', head: 'Data built for audits', text: 'Elections, candidates, ballots and feedback live in PostgreSQL, with an audit log on every admin action.', chapter: 'architecture' },
    { x: 560, y: 237, title: 'Sentiment model', sub: 'GPT-OSS 20B · DeepSeek fallback', short: 'GPT-OSS 20B', edges: [2, 4], video: 'VX_SentimentAn', head: 'An AI model reads every comment', text: 'Each voter comment is scored from -1 to 1, placed in one of five tiers, and tagged with what voters care about, like honesty or keeping promises.', chapter: 'sentiment' },
    { x: 810, y: 47, title: 'Public ledger', sub: 'Solidity · Sepolia', edges: [3], video: 'VX_BchainExplo', head: 'Ballots anyone can audit', text: 'Each ballot gets a fingerprint published on the Ethereum Sepolia testnet. Change one vote and its fingerprint stops matching.', chapter: 'ledger' },
    { x: 810, y: 237, title: 'Admin dashboard', sub: 'Results · forecast', edges: [4, 5], video: 'VX_Dashboard', head: 'Live results for organisers', text: 'Turnout by hour, rankings per position and what voters are saying, refreshed every 20 seconds.', chapter: 'organisers' },
  ],
  edges: [
    'M200 175 L288 175',
    'M450 175 C505 175 505 80 558 80',
    'M450 175 C505 175 505 270 558 270',
    'M720 80 L808 80',
    'M720 270 L808 270',
    'M720 80 C765 80 765 270 808 270',
  ],
};

export const fraud = {
  repo: 'https://github.com/gableee/fraud-detection-mlops',
  label: 'Machine learning pipeline · Nov 2026',
  line: 'An end-to-end pipeline that flags fraudulent card transactions: from exploring the data, to a tuned and tracked model, to an API packaged in Docker.',
  // test set: 98 frauds among 56,962 transactions
  models: [
    { key: 'b', name: 'Baseline @ 0.50', caught: 86, alarms: 168 },
    { key: 't', name: 'Tuned @ 0.50', caught: 82, alarms: 15 },
    { key: 'c', name: 'Tuned @ 0.037', caught: 86, alarms: 153, chosen: true },
  ],
  auprc: { baseline: 0.822, tuned: 0.870 },
  prCurve: {
    img: '/fraud/pr_curve_operating_points.png',
    title: 'Precision-recall on the test set',
    meta: '98 frauds among 56,962 transactions · each dot is an operating point',
  },
  pipeline: [
    { step: 'Explore', how: 'EDA in Jupyter', icon: 'jupyter' },
    { step: 'Prepare', how: 'pandas, stratified split', icon: 'pandas' },
    { step: 'Train', how: 'XGBoost', icon: null },
    { step: 'Tune', how: 'Grid search, 5-fold CV', icon: 'scikitlearn' },
    { step: 'Track', how: 'MLflow runs', icon: 'mlflow' },
    { step: 'Serve', how: 'FastAPI endpoint', icon: 'fastapi' },
    { step: 'Ship', how: 'Docker image', icon: 'docker' },
  ],
};

export const eryysyn = {
  repo: 'https://github.com/gableee/eryysyn',
  // live progress comes from the roadmap table in this file (see src/lib/useEryysyn.js)
  roadmap: 'https://github.com/gableee/eryysyn/blob/main/docs/CONTEXT.md',
  roadmapRaw: 'https://raw.githubusercontent.com/gableee/eryysyn/main/docs/CONTEXT.md',
  label: 'AI engineering project · since Nov 2026',
  line: "An AI-powered knowledge and research platform that answers questions grounded in your own documents, with citations. I'm building it in nine phases, implementing each layer myself instead of leaning only on high-level frameworks.",
  // fallback while the live roadmap loads (or if it can't be read)
  note: 'Extraction, chunking, embeddings, chunks table, retrieval, and generation with citations all work end to end through the API.',
  phases: [
    { n: 0, name: 'Product and architecture', status: 'Done', state: 'done' },
    { n: 1, name: 'Full-stack foundation', status: 'Done enough for MVP', state: 'done' },
    { n: 2, name: 'LLM integration', status: 'Skipped on purpose, learned inside RAG flow', state: 'skipped' },
    { n: 3, name: 'RAG from scratch', status: 'In progress', state: 'now' },
    { n: 4, name: 'Evaluation, reliability, trust', status: 'Not started', state: 'planned' },
    { n: 5, name: 'LangChain', status: 'Not started', state: 'planned' },
    { n: 6, name: 'External web research', status: 'Not started', state: 'planned' },
    { n: 7, name: 'LangGraph and agents', status: 'Not started', state: 'planned' },
    { n: 8, name: 'Production and MLOps', status: 'Not started', state: 'planned' },
  ],
};

export const smaller = [
  { name: 'Studystreak', url: 'https://github.com/gableee/Studystreak', text: 'A study app I built for Software Engineering 1. Upload a PDF, slide deck or document, and an AI service turns it into summaries, quizzes and flashcards. Also has a Pomodoro timer that saves each session. I stopped building it after the course', meta: 'React · Python · Sept–Nov 2025 · course prototype' },
];

export const voteXTour = {
  name: 'VoteX',
  directory: '/votex/tour',
  note: 'Simulated election · Fictional data',
  chapters: [
    ['01-platform', 'Discover VoteX', 'Follow the voter path from the homepage to the school sign-in screen.'],
    ['02-candidates', 'Compare candidates', 'Browse both offices, then compare the presidential candidates’ proposals for library hours and budget transparency.'],
    ['03-cast-ballot', 'Cast a ballot', 'Choose a president and vice president, review both selections and submit a simulated ballot.'],
    ['04-receipt-verification', 'Verify a receipt', 'Follow one sample receipt from pending to confirmed on a local Hardhat test network. The public record keeps ballot choices private.'],
    ['05-results', 'Review results', 'Filter the rankings by office. Turnout still covers the entire election, with 280 of 400 eligible voters participating.'],
    ['06-sentiment', 'Analyse feedback', 'Explore 120 fictional responses, then filter for negative feedback about the voting experience.'],
    ['07-forecast', 'Compare forecasts', 'Compare candidate momentum across four practice rounds. Forecast scores are separate from official vote counts.'],
  ],
};

export const liwanagTour = {
  name: 'LIWANAG',
  directory: '/liwanag/tour',
  note: 'Hackathon prototype · Citywide demo data',
  chapters: [
    ['barangay-selection', 'Choose a barangay', 'Start with Balanga City and select a barangay to see the streets covered by the lighting survey.'],
    ['street-illumination', 'Map street lighting', 'Switch between street and satellite views. The coloured markers show how light levels vary along each road.'],
    ['street-selection', 'Inspect a light pole', 'Zoom in and point to a pole to read the light level in lux. Compare neighbouring poles to see how far a dark stretch extends.'],
    ['dashboard-and-analytics', 'Review coverage', 'Check lighting trends across the city, then compare barangays to decide where to inspect first.'],
    ['luxor', 'Ask Luxor', 'Ask about street lighting across Balanga City. Luxor summarises average brightness and peak readings in plain language.'],
  ],
};
