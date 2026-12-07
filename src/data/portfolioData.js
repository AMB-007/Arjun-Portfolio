import { PROJECTS_DATA, FEATURED_PROJECTS, MORE_WORK_PROJECTS } from "./projects";

export const PERSONAL_INFO = {
  name: "Arjun M Babu",
  brandMark: "Arjun.",
  footerWordmark: "arjun",
  role: "Computer Science Engineer | Data Scientist | Machine Learning, Deep Learning & Generative AI | Python · SQL",
  shortRole: "Data Scientist",
  statusChip: "Data Science Intern · Luminar Technolab (June 2026 – Jan 2027)",
  headlineLead: "A little",
  headlineEmphasis: "about me",
  supportingSentence:
    "Computer Science Engineering graduate skilled in Python, SQL, Data Analytics, Machine Learning, Deep Learning, and Generative AI projects. Seeking entry-level roles in Data Analytics, Data Science, or Machine Learning.",
  aboutParagraphs: [
    "Computer Science Engineering graduate (Toc H Institute, 2022–2026) and Data Science Intern at Luminar Technolab experienced in data preprocessing, EDA, statistical analysis, and predictive modeling.",
    "Hands-on experience across supervised and unsupervised Machine Learning, Deep Learning (ANN, CNN, RNN, LSTM, OpenCV, YOLO), and Generative AI (LLMs, RAG, LangChain, Prompt Engineering).",
  ],
  siteUrl: "https://arjun-m-babu.vercel.app/",
  github: "https://github.com/AMB-007",
  githubUsername: "AMB-007",
  linkedin: "https://www.linkedin.com/in/arjun-m-babu/",
  email: "arjunmbabu.ds@gmail.com",
  phone: "+91 6235689805",
  rawPhone: "6235689805",
  location: "Ernakulam, Kerala",
  availableFor:
    "Seeking entry-level opportunities in Data Analytics, Data Science, or Machine Learning.",
  resumePath: "/resume.html",
};

// 5 core skills from the updated resume displayed on one crisp row in About
export const HERO_PILLS = [
  { name: "Python", color: "#3776AB" },
  { name: "SQL", color: "#DF1B24" },
  { name: "Scikit-learn", color: "#F97316" },
  { name: "Deep Learning", color: "#8B5CF6" },
  { name: "GenAI & LLMs", color: "#10B981" },
];

// 4 connected uniform white Expertise cards matching the updated resume
export const EXPERTISE_CARDS = [
  {
    number: "01",
    title: "Machine Learning & Analytics",
    description:
      "Data cleaning, EDA, statistical analysis, and predictive modeling (Random Forest, XGBoost, LightGBM, K-Means) with Scikit-learn.",
    highlighted: false,
    iconType: "none",
  },
  {
    number: "02",
    title: "Deep Learning & Vision",
    description:
      "Neural architectures (ANN, CNN, RNN, LSTM) and practical Computer Vision pipelines built with OpenCV and YOLO.",
    highlighted: false,
    iconType: "none",
  },
  {
    number: "03",
    title: "Generative AI & LLM Apps",
    description:
      "Prompt Engineering, Retrieval-Augmented Generation (RAG), LangChain workflows, chatbot development, and REST APIs.",
    highlighted: false,
    iconType: "none",
  },
  {
    number: "04",
    title: "Python, SQL & Deployment",
    description:
      "Relational SQL queries, joins & subqueries, MySQL schemas, interactive Streamlit & Flask web apps, and AWS fundamentals.",
    highlighted: false,
    iconType: "terminal",
  },
];

// Core Technical Stack matching all technical categories on the updated resume
export const SKILL_GROUPS = [
  {
    id: "programming-data",
    title: "Programming & Data Analysis",
    skills: [
      { name: "Python", usedIn: "Procrastination Predictor, Career Recommendation, CV & GenAI labs" },
      { name: "SQL", usedIn: "Career Recommendation (MySQL), Luminar SQL joins & subqueries" },
      { name: "Pandas", usedIn: "615k+ record cleaning & EDA in Procrastination Predictor" },
      { name: "NumPy", usedIn: "Numerical feature engineering & tensor normalization across ML repos" },
      { name: "EDA & Cleaning", usedIn: "Statistical profiling, missing-value imputation & correlation audits" },
      { name: "Data Visualization", usedIn: "Plotly interactive charts, Matplotlib & Seaborn analytical plots" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    skills: [
      { name: "Scikit-learn", usedIn: "Procrastination Predictor & Career Recommendation classifiers" },
      { name: "XGBoost", usedIn: "Career Recommendation Ensemble & classification benchmarking" },
      { name: "Random Forest", usedIn: "Procrastination Predictor (86.93%) & WebShield severity triage" },
      { name: "Classification & Regression", usedIn: "Supervised ML workflows & ML/NLP repository" },
      { name: "K-Means", usedIn: "Unsupervised clustering & customer/pattern segmentation labs" },
      { name: "Model Evaluation", usedIn: "Stratified splits, F1-score, ROC/confusion metrics & SHAP" },
    ],
  },
  {
    id: "deep-learning-ai",
    title: "Deep Learning & Generative AI",
    skills: [
      { name: "CNN & Computer Vision", usedIn: "Rock Identification CNN, OpenCV Haar cascades & YOLO" },
      { name: "NLP", usedIn: "Text preprocessing, OCR parsing & language modeling tasks" },
      { name: "Generative AI & LLMs", usedIn: "LLM-powered chatbot workflows & applied GenAI builds" },
      { name: "RAG", usedIn: "Retrieval-Augmented Generation pipelines & knowledge grounding" },
      { name: "Prompt Engineering", usedIn: "Structured prompt design & task-specific LLM steering" },
      { name: "LangChain", usedIn: "Chaining LLM prompts, retrieval & conversational workflows" },
    ],
  },
  {
    id: "tools-platforms",
    title: "AI Dev, Tools & Platforms",
    skills: [
      { name: "MySQL", usedIn: "Career Recommendation Flask backend & Assessment Engine schema" },
      { name: "REST APIs & JSON", usedIn: "Flask model serving endpoints & structured API payloads" },
      { name: "OpenCV", usedIn: "Deep Learning & Computer Vision notebook pipelines" },
      { name: "Git & GitHub", usedIn: "Version control & open-source hosting (@AMB-007)" },
      { name: "AWS", usedIn: "Cloud fundamentals & deployment workflows at Luminar Technolab" },
    ],
  },
];

// Updated timeline matching exact Experience, Education & Certifications on the new resume
export const EXPERIENCE_TIMELINE = [
  {
    id: "ds-intern",
    title: "Data Science Intern",
    organization: "Luminar Technolab, Kochi, Kerala",
    period: "2026 June – 2027 January",
    status: "Internship",
    type: "Internship",
    highlighted: false,
    summary:
      "Hands-on Data Science internship covering Python, SQL, EDA, supervised & unsupervised ML, Deep Learning (ANN, CNN, RNN, LSTM, OpenCV, YOLO), Generative AI, LLMs, LangChain, and AWS fundamentals.",
    details: [
      "Develop Python programming and SQL skills, including database operations, queries, joins, and subqueries for effective data handling.",
      "Perform data cleaning, preprocessing, Exploratory Data Analysis (EDA), statistical analysis, and visualization using Pandas, NumPy, Matplotlib, and Seaborn.",
      "Implement supervised and unsupervised machine learning algorithms, along with Deep Learning concepts such as ANN, CNN, RNN, LSTM, and Computer Vision using OpenCV and YOLO.",
      "Explore Generative AI, LLMs, Prompt Engineering, LangChain, chatbot development, and AWS fundamentals through practical exercises and end-to-end ML projects.",
    ],
  },
  {
    id: "btech-cse",
    title: "B.Tech. in Computer Science and Engineering",
    organization: "Toc H Institute of Science and Technology, Arakkunnam, Ernakulam, Kerala, India",
    period: "2022 – 2026",
    status: "Degree",
    type: "Education",
    highlighted: true,
    summary:
      "Undergraduate Computer Science and Engineering degree centered on algorithms, relational databases, data analytics, and applied machine learning.",
    details: [
      "Core focus across Python, SQL, Data Structures, Relational Databases (MySQL), and Applied Machine Learning.",
    ],
  },
  {
    id: "aesthetix-fe",
    title: "Front End Web Development — 60 Hours Training Program",
    organization: "Aesthetix Edu-Tech",
    period: "2025",
    status: "Certification",
    type: "Certification",
    highlighted: false,
    summary:
      "Completed 60-hour intensive certification covering HTML5, CSS3, JavaScript, and responsive web interface architecture.",
    details: [
      "Built responsive UIs and interactive web components supporting ML dashboards and full-stack apps.",
    ],
  },
];

export const PROJECTS = PROJECTS_DATA;
export { FEATURED_PROJECTS, MORE_WORK_PROJECTS };

export default {
  personal: PERSONAL_INFO,
  heroPills: HERO_PILLS,
  expertiseCards: EXPERTISE_CARDS,
  skillGroups: SKILL_GROUPS,
  timeline: EXPERIENCE_TIMELINE,
  projects: PROJECTS,
};
