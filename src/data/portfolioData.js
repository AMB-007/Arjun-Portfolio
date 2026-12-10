import { PROJECTS_DATA, FEATURED_PROJECTS, MORE_WORK_PROJECTS } from "./projects";

export const PERSONAL_INFO = {
  name: "Arjun M Babu",
  brandMark: "Arjun.",
  footerWordmark: "arjun",
  role: "Computer Science Engineer | Data Science & Machine Learning | Python · SQL · Analytics",
  shortRole: "Data Science & Machine Learning",
  statusChip: "Data Science Intern · Luminar Technolab (June 2026 – Present)",
  headlineLead: "A little",
  headlineEmphasis: "about me",
  supportingSentence:
    "Computer Science Engineering graduate skilled in Python, SQL, Data Analytics, Machine Learning, and Deep Learning. Seeking Data Analyst and Data Scientist roles.",
  aboutParagraphs: [
    "Computer Science Engineering graduate (Toc H Institute, 2022–2026) and Data Science Intern at Luminar Technolab (June 2026 – Present) experienced in data preprocessing, EDA, statistical analysis, and predictive modeling.",
    "Hands-on experience across supervised and unsupervised Machine Learning, Deep Learning (ANN, CNN, OpenCV), and explainable inference deployed via Streamlit and Flask.",
  ],
  siteUrl: "https://arjun-m-babu.vercel.app/",
  github: "https://github.com/AMB-007",
  githubUsername: "AMB-007",
  linkedin: "https://www.linkedin.com/in/arjun-m-babu/",
  email: "arjunmbabu.ds@gmail.com",
  location: "Ernakulam, Kerala",
  availableFor:
    "Seeking Data Analyst and Data Scientist roles, collaborations and interesting problems.",
  resumePath: "/resume.html",
};

// 5 verified core skills displayed on one crisp row in About
export const HERO_PILLS = [
  { name: "Python", color: "#3776AB" },
  { name: "SQL", color: "#DF1B24" },
  { name: "Pandas", color: "#10B981" },
  { name: "Scikit-learn", color: "#F97316" },
  { name: "Deep Learning", color: "#8B5CF6" },
];

// 4 connected uniform white Expertise cards backed by repo projects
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
      "Convolutional neural classifiers (Rock CNN 94.8% confidence) and Computer Vision pipelines using OpenCV, Haar cascades & OCR.",
    highlighted: false,
    iconType: "none",
  },
  {
    number: "03",
    title: "Explainability & NLP",
    description:
      "Local SHAP TreeExplainer attribution in career guidance ensembles alongside NLTK, TF-IDF, and classification pipelines.",
    highlighted: false,
    iconType: "none",
  },
  {
    number: "04",
    title: "Python, SQL & Deployment",
    description:
      "Relational SQL queries, joins & subqueries, MySQL schemas, interactive Streamlit & Flask apps, and AWS fundamentals.",
    highlighted: false,
    iconType: "terminal",
  },
];

// Core Technical Stack matching project-backed skills in the repository
export const SKILL_GROUPS = [
  {
    id: "programming-data",
    title: "Programming & Data Analysis",
    skills: [
      { name: "Python", usedIn: "Procrastination Predictor, Career Recommendation, Rock CNN & WebShield" },
      { name: "SQL", usedIn: "Career Recommendation (MySQL), Assessment Engine & SQL practice repo" },
      { name: "Pandas", usedIn: "615k+ record cleaning & EDA in Procrastination Predictor" },
      { name: "NumPy", usedIn: "Numerical feature engineering & tensor normalization across ML repos" },
      { name: "EDA & Cleaning", usedIn: "EDA Suite (10+ real-world tasks) & Procrastination Predictor" },
      { name: "Data Visualization", usedIn: "Plotly interactive charts, Matplotlib & Seaborn analytical plots" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    skills: [
      { name: "Scikit-learn", usedIn: "Procrastination Predictor, WebShield & Career Recommendation" },
      { name: "XGBoost", usedIn: "Career Recommendation Ensemble & classification benchmarking" },
      { name: "LightGBM", usedIn: "Career Recommendation gradient boosting comparison" },
      { name: "Random Forest", usedIn: "Procrastination Predictor (86.93%) & WebShield severity triage" },
      { name: "K-Means & NLP", usedIn: "ML & NLP repository (K-Means clustering, NLTK & TF-IDF)" },
      { name: "Model Evaluation & SHAP", usedIn: "Stratified splits, F1-score, confusion metrics & TreeExplainer" },
    ],
  },
  {
    id: "deep-learning-vision",
    title: "Deep Learning & Computer Vision",
    skills: [
      { name: "CNN", usedIn: "Rock Identification Studio 13-class geological image classifier" },
      { name: "TensorFlow", usedIn: "Rock Identification CNN training & softmax inference" },
      { name: "OpenCV", usedIn: "Deep Learning & CV Lab (Haar cascade detection & thresholding)" },
      { name: "Tesseract OCR", usedIn: "Deep Learning & CV Lab text/resume OCR parsing pipelines" },
    ],
  },
  {
    id: "tools-platforms",
    title: "Databases, Serving & Tools",
    skills: [
      { name: "MySQL", usedIn: "Career Recommendation Flask backend & Assessment Engine schema" },
      { name: "Streamlit & Plotly", usedIn: "Procrastination & Task Completion 4-tab ML dashboard" },
      { name: "Flask & REST APIs", usedIn: "Career Recommendation, Rock CNN & WebShield model serving" },
      { name: "Git & GitHub", usedIn: "Version control & open-source hosting (@AMB-007)" },
      { name: "AWS basics", usedIn: "Cloud fundamentals at Luminar Technolab internship" },
    ],
  },
];

// Muted Learning line for skills not yet demonstrated by a shipped repo project
export const LEARNING_SKILLS = [
  "Generative AI",
  "LLMs",
  "RAG",
  "LangChain",
  "Prompt Engineering",
];

// Updated timeline matching exact Experience, Education & Certifications with "June 2026 – Present"
export const EXPERIENCE_TIMELINE = [
  {
    id: "ds-intern",
    title: "Data Science Intern",
    organization: "Luminar Technolab, Kochi, Kerala",
    period: "June 2026 – Present",
    status: "Ongoing",
    type: "Internship",
    highlighted: false,
    summary:
      "Ongoing Data Science internship applying Python, SQL, data cleaning, EDA, statistical analysis, supervised & unsupervised Machine Learning, Deep Learning (ANN, CNN, RNN, LSTM), Computer Vision (OpenCV, YOLO), and AWS fundamentals.",
    details: [
      "Develop Python programming and SQL skills, including database operations, queries, joins, and subqueries for effective data handling.",
      "Perform data cleaning, preprocessing, Exploratory Data Analysis (EDA), statistical analysis, and visualization using Pandas, NumPy, Matplotlib, and Seaborn.",
      "Implement supervised and unsupervised machine learning algorithms, along with Deep Learning concepts such as ANN, CNN, RNN, LSTM, and Computer Vision using OpenCV and YOLO.",
      "Apply end-to-end model workflows and AWS fundamentals through practical exercises and applied ML projects.",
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
      "Completed 60-hour intensive certification covering HTML5, CSS3, JavaScript, and responsive interface architecture.",
    details: [
      "Built responsive UIs and interactive client components supporting data dashboards and web applications.",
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
  learningSkills: LEARNING_SKILLS,
  timeline: EXPERIENCE_TIMELINE,
  projects: PROJECTS,
};
