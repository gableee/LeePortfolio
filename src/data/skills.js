// icon = file name in /public/icons (simple-icons), or null for no logo.
export const skillGroups = [
  {
    tag: 'Interface', name: 'Frontend', sub: 'Maps, dashboards and voting flows',
    items: [
      { name: 'React', icon: 'react', where: 'VoteX, LIWANAG' },
      { name: 'JavaScript and TypeScript', icon: 'typescript', where: 'VoteX, LIWANAG' },
      { name: 'HTML and CSS', icon: 'css3', where: 'VoteX · Certiport certified' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', where: 'Portfolio and side projects' },
      { name: 'Git and GitHub', icon: 'git', where: 'Version control across projects' },
    ],
  },
  {
    tag: 'Systems', name: 'Backend & data', sub: 'APIs, storage and deployment',
    items: [
      { name: 'Node.js and REST APIs', icon: 'nodedotjs', where: 'VoteX API and background sentiment jobs' },
      { name: 'PostgreSQL and Supabase', icon: 'postgresql', where: 'VoteX schema and migrations' },
      { name: 'FastAPI', icon: 'fastapi', where: 'Fraud detection API' },
      { name: 'Docker and Linux', icon: 'docker', where: 'VoteX, fraud detection API' },
      { name: 'Solidity', icon: 'solidity', where: 'VoteX vote ledger' },
    ],
  },
  {
    tag: 'Models', name: 'Machine learning & AI', sub: 'Training, evaluation and integration',
    items: [
      { name: 'Python', icon: 'python', where: 'Fraud detection, Eryysyn' },
      { name: 'NumPy and pandas', icon: 'pandas', where: 'Fraud detection EDA' },
      { name: 'scikit-learn and XGBoost', icon: 'scikitlearn', where: 'Fraud detection model' },
      { name: 'MLflow', icon: 'mlflow', where: 'Fraud detection experiment tracking' },
      { name: 'LLM APIs', icon: 'openai', where: 'VoteX · Groq and DeepSeek' },
      { name: 'Neural networks', icon: null, where: 'Deep learning · 2 of 5 courses' },
    ],
  },
];

export const tools = [
  { name: 'Claude', icon: 'claude' },
  { name: 'GitHub Copilot', icon: 'githubcopilot' },
  { name: 'OpenAI', icon: 'openai' },
  { name: 'DeepSeek', icon: 'deepseek' },
];
