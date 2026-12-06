import { PROJECTS_DATA, FEATURED_PROJECTS, MORE_WORK_PROJECTS } from "./projects";

export const PERSONAL_INFO = {
  name: "Arjun M Babu",
  brandMark: "Arjun.",
  footerWordmark: "arjun",
  role: "Computer Science Engineer | Data Scientist | Machine Learning & Deep Learning | Python · SQL · Power BI",
  shortRole: "Data Scientist | Machine Learning & Analytics",
  statusChip: "Data Science Intern, Luminar Technolab · 2026",
  headlineLead: "A little",
  headlineEmphasis: "about me",
  supportingSentence:
    "B.Tech CSE graduate (Toc H Institute, 2022–2026) and Data Science Intern at Luminar Technolab turning raw datasets into clear, explainable ML decisions.",
  aboutParagraphs: [
    "I am a Computer Science and Engineering graduate (Toc H Institute, 2022–2026) and Data Science Intern at Luminar Technolab focused on exploratory data analysis, SQL modeling, Power BI reporting, and supervised machine learning.",
    "Across academic and applied builds, I design reproducible feature pipelines, evaluate tree ensembles with SHAP attribution, and wrap predictive models behind lightweight Python APIs for practical inspection.",
  ],
  supportingStackNote: "Also used in projects: Flask, HTML/CSS/JavaScript, MySQL (model serving & schemas).",
  facts: [
    { label: "Education", value: "B.Tech CSE, Toc H Institute (2022–2026)" },
    { label: "Focus areas", value: "EDA, SQL, Power BI & Explainable ML" },
    { label: "Location", value: "Kochi, Kerala, India" },
    { label: "Current role", value: "Data Science Intern, Luminar Technolab" },
  ],
  whatIDo: [
    "Data Analysis & Visualization",
    "Machine Learning & Explainability",
    "Model Deployment",
  ],
  siteUrl: "https://arjun-m-babu.vercel.app",
  github: "https://github.com/AMB-007",
  githubUsername: "AMB-007",
  linkedin: "https://www.linkedin.com/in/arjun-m-babu",
  email: "arjunmbabu.ds@gmail.com",
  phone: "+91 6235689805",
  location: "Kochi, Kerala",
  availableFor: "Open to Data Scientist, Machine Learning & Analytics roles, collaborations and interesting problems.",
  resumePath: "/resume.html",
};

// Hero colored-dot tech pills matching the video's pill strip using Arjun's actual primary stack
export const HERO_PILLS = [
  { name: "Python", color: "#3776AB" },
  { name: "SQL", color: "#DF1B24" },
  { name: "Power BI", color: "#EAB308" },
  { name: "Scikit-learn", color: "#F97316" },
  { name: "XGBoost & SHAP", color: "#10B981" },
  { name: "TensorFlow", color: "#8B5CF6" },
];

// 4 connected Expertise cards (02 highlighted in signature crimson red, matching the video)
export const EXPERTISE_CARDS = [
  {
    number: "01",
    title: "Machine Learning & SHAP",
    description:
      "90.6% accuracy career guidance ensemble (XGBoost, CatBoost, LightGBM, RF) with local SHAP TreeExplainer attributions.",
    highlighted: false,
    iconType: "none",
  },
  {
    number: "02",
    title: "Python & Deep Learning",
    description:
      "End-to-end pipelines spanning Pandas, NumPy, TensorFlow CNNs (94.8% specimen confidence), and Flask model serving.",
    highlighted: true,
    iconType: "none",
  },
  {
    number: "03",
    title: "SQL & Relational Systems",
    description:
      "19-table normalized MySQL schemas, assessment engines, and sub-50ms server-side aggregate reporting queries.",
    highlighted: false,
    iconType: "none",
  },
  {
    number: "04",
    title: "Power BI & Analytics",
    description:
      "Interactive BI dashboards, DAX measures, Power Query ETL, and exploratory profiling with Matplotlib & Seaborn.",
    highlighted: false,
    iconType: "terminal",
  },
];

// Verified quantitative outcomes exclusively from existing project metrics
export const PROOF_METRICS = [
  {
    id: "career-accuracy",
    value: 90.6,
    decimals: 1,
    suffix: "%",
    label: "Career Recommendation Ensemble accuracy",
    detail: "96.4% top-3 accuracy across 25+ career clusters",
  },
  {
    id: "rock-confidence",
    value: 94.8,
    decimals: 1,
    suffix: "%",
    label: "Rock Specimen CNN confidence",
    detail: "13 geological classes (90.4% overall test accuracy)",
  },
  {
    id: "webshield-triage",
    value: 95.2,
    decimals: 1,
    suffix: "%",
    label: "WebShield threat triage accuracy",
    detail: "Random Forest classifier across 4 severity tiers",
  },
];

// 4 aligned capability/skill boxes with real per-skill project attribution
export const SKILL_GROUPS = [
  {
    id: "programming-data",
    title: "Programming & Data",
    skills: [
      { name: "Python", usedIn: "Career Recommendation, Rock CNN, WebShield, WeatherVista" },
      { name: "SQL", usedIn: "Career Recommendation (19-table MySQL), Assessment Engine, Time Tracker DB" },
      { name: "Pandas", usedIn: "Career Recommendation feature pipeline, WebShield log parsing, Luminar EDA" },
      { name: "NumPy", usedIn: "72-D vector normalization, Rock 64×64 tensor preprocessing, WebShield vectors" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning & AI",
    skills: [
      { name: "Scikit-learn", usedIn: "WebShield Random Forest & Career Recommendation cross-validation" },
      { name: "XGBoost", usedIn: "Career Recommendation Ensemble (35% soft-voting weight)" },
      { name: "LightGBM", usedIn: "Career Recommendation Ensemble (20% soft-voting weight)" },
      { name: "CatBoost", usedIn: "Career Recommendation Ensemble (30% soft-voting weight)" },
      { name: "Random Forest", usedIn: "WebShield severity triage & Career ensemble benchmark" },
      { name: "TensorFlow (CNN)", usedIn: "Rock Identification Studio 13-class geological vision model" },
      { name: "SHAP", usedIn: "Career Recommendation TreeExplainer local feature attribution" },
    ],
  },
  {
    id: "visualization-bi",
    title: "Visualization & BI",
    skills: [
      { name: "Power BI", usedIn: "Luminar Technolab BI training & analytical KPI reporting" },
      { name: "DAX", usedIn: "Time-intelligence & calculated KPI measures at Luminar Technolab" },
      { name: "Power Query", usedIn: "Multi-source SQL/CSV ETL normalization at Luminar Technolab" },
      { name: "Matplotlib", usedIn: "Exploratory distribution & correlation audits in ML notebooks" },
      { name: "Seaborn", usedIn: "Confusion matrices & bimodal feature analysis for Career Guidance EDA" },
    ],
  },
  {
    id: "tools",
    title: "Databases, Serving & Web",
    skills: [
      { name: "MySQL", usedIn: "Career Recommendation (19 tables), Assessment Engine, Time Tracker DB" },
      { name: "Flask", usedIn: "Career Recommendation, Rock CNN inference & WebShield telemetry APIs" },
      { name: "Git & GitHub", usedIn: "Version control & open-source documentation (@AMB-007)" },
      { name: "AWS basics", usedIn: "Cloud compute (EC2) & object storage (S3) program at Luminar Technolab" },
      { name: "JavaScript", usedIn: "ChRoMALaB, Lunar Ephemeris Dashboard & interactive reporting UIs" },
      { name: "HTML & CSS", usedIn: "Aesthetix 60-hr Front End Web Dev & responsive project interfaces" },
    ],
  },
];

// Compact unified timeline merging experience, current program, education, certifications, and NSS
export const EXPERIENCE_TIMELINE = [
  {
    id: "ds-intern",
    title: "Data Science Intern",
    organization: "Luminar Technolab",
    period: "2026 — Present",
    status: "Current role",
    type: "Internship",
    highlighted: false,
    summary: "Applying Python, SQL, exploratory data analysis, predictive modeling, and Power BI workflows to structured analytical tasks.",
    details: [
      "Perform exploratory data cleaning, outlier checks, and summary profiling across tabular datasets with Pandas and NumPy.",
      "Author relational SQL queries and interactive Power BI views to communicate trends and model evaluation outcomes.",
    ],
  },
  {
    id: "luminar-program",
    title: "Python Data Science, ML-AI & Power BI Program",
    organization: "Luminar Technolab",
    period: "2026 · 6 Months",
    status: "In progress",
    type: "Training",
    highlighted: false,
    summary: "Intensive training covering Python, SQL, tabular EDA, supervised ML ensembles, CNNs, AWS basics, and Power BI DAX modeling.",
    details: [
      "Core modules span NumPy/Pandas statistical profiling, Scikit-learn/XGBoost ensembles, SHAP attribution, convolutional vision, AWS EC2/S3 deployment basics, and star-schema Power BI dashboards.",
    ],
  },
  {
    id: "btech-cse",
    title: "B.Tech in Computer Science and Engineering",
    organization: "Toc H Institute of Science and Technology",
    period: "2022 — 2026",
    status: "Completed",
    type: "Degree",
    highlighted: true,
    summary: "Undergraduate engineering degree in Kerala, India centered on algorithms, relational databases, and applied machine learning.",
    details: [
      "Core coursework: Data Structures, Algorithms, Relational Database Management Systems (MySQL), Operating Systems, and Applied Mathematics.",
      "Capstone work: Multi-tier Career Recommendation Ensemble with SHAP local explanations and 19-table MySQL schema.",
    ],
  },
  {
    id: "aesthetix-fe",
    title: "Front End Web Development — 60 Hours Training Program",
    organization: "Aesthetix Edu-Tech",
    period: "2025",
    status: "60 Hours",
    type: "Certification",
    highlighted: false,
    summary: "Accredited 60-hour program in HTML5, CSS3, JavaScript, DOM architecture, and responsive design fundamentals.",
    details: [
      "Completed practical assessments building accessible, responsive web layouts and interactive client-side components.",
    ],
  },
  {
    id: "genzee-flutter",
    title: "Flutter Internship Program",
    organization: "Genzee Technologies",
    period: "2024",
    status: "Completed",
    type: "Internship",
    highlighted: false,
    summary: "Practical mobile interface internship covering Dart widget architecture, state handling, and REST endpoint consumption.",
    details: [
      "Built reusable mobile views and connected structured JSON REST services under guided code reviews.",
    ],
  },
  {
    id: "squadskills",
    title: "SquadSkills Industry Leadership Training Program",
    organization: "GooseBerry Media",
    period: "2024",
    status: "Completed",
    type: "Certification",
    highlighted: false,
    summary: "Structured engineering workshop on problem solving, team collaboration, and technical communication.",
    details: [
      "Practiced agile team problem decomposition and concise stakeholder presentation of engineering deliverables.",
    ],
  },
  {
    id: "nss-volunteer",
    title: "National Service Scheme (NSS) Volunteer",
    organization: "Toc H Institute NSS Unit",
    period: "2022 — Present",
    status: "Volunteering",
    type: "Community",
    highlighted: false,
    summary: "Active volunteer supporting community health camps, environmental initiatives, and public outreach.",
    details: [
      "Coordinated campus drives, data collection logistics for outreach camps, and environmental sustainability events.",
    ],
  },
];

export const PRIOR_SCHOOLING =
  "Prior schooling: Higher Secondary Education (Class XII, 2020–2022) · Secondary Education (Class X, Bappuji English Medium School, 2020) · Kerala, India";

export const PROJECTS = PROJECTS_DATA;
export { FEATURED_PROJECTS, MORE_WORK_PROJECTS };

export default {
  personal: PERSONAL_INFO,
  heroPills: HERO_PILLS,
  expertiseCards: EXPERTISE_CARDS,
  proofMetrics: PROOF_METRICS,
  skillGroups: SKILL_GROUPS,
  timeline: EXPERIENCE_TIMELINE,
  priorSchooling: PRIOR_SCHOOLING,
  projects: PROJECTS,
};
