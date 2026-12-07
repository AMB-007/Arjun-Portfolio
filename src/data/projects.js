/**
 * projects.js
 * Verified portfolio projects ordered with the updated resume's flagship projects first:
 * 01 Human Procrastination and Task Completion, 02 Personalized Career Recommendation System,
 * followed by verified CV, Security ML, Deep Learning, EDA, and Full-Stack builds on github.com/AMB-007.
 */

export const PROJECTS_DATA = [
  {
    id: "human-procrastination",
    slug: "human-procrastination",
    number: "01",
    title: "Human Procrastination and Task Completion",
    shortTitle: "Procrastination ML",
    category: "Classification ML · Streamlit App",
    tagline:
      "ML system predicting task completion and procrastination across 615k+ behavioral, cognitive, and sleep records comparing RF, Decision Tree, Naive Bayes & KNN in Streamlit.",
    featured: true,
    githubUrl: "https://github.com/AMB-007/Human-Procrastination-and-Task-Completion",
    tags: ["Python", "Scikit-learn", "Streamlit", "Pandas", "Plotly", "Joblib"],
    bigResult: "87.3%",
    bigResultLabel: "Deployed classifier accuracy across 615,671 cleaned behavioral records",
    problemLine:
      "Productivity tools track tasks reactively without quantifying how burnout, focus, and sleep debt drive task abandonment.",
    solutionLine:
      "Cleaned 615,671 records, compared 4 classifiers (Random Forest, Decision Tree, Naive Bayes, KNN), and deployed an interactive Streamlit predictor with Plotly EDA charts.",
    visualData: {
      chartTitle: "Classifier Accuracy Benchmark (184,702 Test Samples)",
      subtitle: "Stratified 70/30 split across 21 engineered behavioral & sleep features",
      bars: [
        { label: "Decision Tree (Deployed)", value: "87.29%", pct: 87, highlight: true },
        { label: "Random Forest (Notebook)", value: "86.93%", pct: 87, highlight: false },
        { label: "K-Nearest Neighbors", value: "83.00%", pct: 83, highlight: false },
        { label: "Gaussian Naive Bayes", value: "81.93%", pct: 82, highlight: false },
      ],
      footnote: "Top drivers: Focus_Level (+0.52), Satisfaction (+0.45), Burnout (-0.40)",
    },
  },

  {
    id: "career-recommendation",
    slug: "career-recommendation",
    number: "02",
    title: "Personalized Career Recommendation System",
    shortTitle: "Career Recommendation",
    category: "Ensemble ML · SHAP · Flask & MySQL",
    tagline:
      "ML-powered career guidance platform comparing XGBoost and LightGBM classifiers with SHAP explainability, deployed via a Flask REST app backed by MySQL.",
    featured: true,
    githubUrl:
      "https://github.com/AMB-007/Personalized-Career-Recommendation-System-Using-Machine-Learning",
    tags: ["Python", "XGBoost", "LightGBM", "SHAP", "Flask", "MySQL"],
    bigResult: "90.6%",
    bigResultLabel: "Test accuracy (96.4% top-3 across 25+ career clusters)",
    problemLine:
      "Static aptitude tests overwhelm students and hide why career recommendations are made.",
    solutionLine:
      "Engineered a preprocessing and modeling pipeline comparing XGBoost and LightGBM with SHAP local explanations served through Flask and MySQL.",
    visualData: {
      chartTitle: "SHAP local feature weights (TreeExplainer)",
      subtitle: "Weighted soft voting: XGB 35% · CatBoost 30% · LightGBM 20% · RF 15%",
      bars: [
        { label: "Mathematical Logic", value: "+0.284", pct: 88, highlight: true },
        { label: "Analytical Reasoning", value: "+0.241", pct: 75, highlight: false },
        { label: "Algorithm Affinity", value: "+0.192", pct: 60, highlight: false },
        { label: "Domain Problem Solving", value: "+0.138", pct: 43, highlight: false },
        { label: "Verbal Comprehension", value: "+0.082", pct: 26, highlight: false },
      ],
      footnote: "Macro F1: 0.905 · CS recall: 93.5% · 19 MySQL tables",
    },
  },

  {
    id: "rock-identification",
    slug: "rock-identification",
    number: "03",
    title: "Rock Identification Studio (CNN)",
    shortTitle: "Rock Identification CNN",
    category: "Computer Vision · Deep Learning",
    tagline:
      "Convolutional neural network classifying 13 geological rock classes from normalized 64×64 RGB specimen imagery behind Flask inference routes.",
    featured: true,
    githubUrl: "https://github.com/AMB-007/Rock-Identification-Mini-Project-",
    tags: ["Python", "CNN", "TensorFlow", "OpenCV", "Flask"],
    bigResult: "94.8%",
    bigResultLabel: "Sample specimen confidence (90.4% test accuracy · 13 classes)",
    problemLine:
      "Field identification of rock morphology usually requires manual lab inspection and mineralogy expertise.",
    solutionLine:
      "Trained a 3-block Conv2D neural classifier over augmented 64×64 tensors with instant softmax scoring via Flask.",
    visualData: {
      chartTitle: "Specimen softmax confidence by geological class",
      subtitle: "Input: 64×64 RGB float32 tensor · 13 mineralogical classes",
      bars: [
        { label: "Basalt (Igneous)", value: "94.8%", pct: 95, highlight: true },
        { label: "Obsidian (Vitreous)", value: "91.2%", pct: 91, highlight: false },
        { label: "Sandstone (Sedimentary)", value: "89.6%", pct: 90, highlight: false },
        { label: "Marble (Metamorphic)", value: "88.4%", pct: 88, highlight: false },
        { label: "Overall Test Accuracy", value: "90.4%", pct: 90, highlight: false },
      ],
      footnote: "Train: 95.4% · Val: 91.2% · Test Macro F1: 0.895",
    },
  },

  {
    id: "webshield",
    slug: "webshield",
    number: "04",
    title: "WebShield — Security Telemetry & Threat ML",
    shortTitle: "WebShield Threat ML",
    category: "Anomaly Detection · Classification",
    tagline:
      "Multi-source security telemetry parser and Random Forest classifier categorizing intrusion logs across 4 severity tiers.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/WEBSHIELD",
    tags: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Flask"],
    bigResult: "95.2%",
    bigResultLabel: "Test accuracy across 4 severity tiers (F1: 0.935)",
  },

  {
    id: "deep-learning-cv",
    slug: "deep-learning-cv",
    number: "05",
    title: "Deep Learning & Computer Vision Lab",
    shortTitle: "CV & OCR Lab",
    category: "Computer Vision · OpenCV · OCR",
    tagline:
      "Hands-on Python & OpenCV pipelines covering image thresholding, real-time Haar cascade face/eye detection, Tesseract OCR resume parsing, and face recognition.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/Deep-Learning",
    tags: ["Python", "OpenCV", "Computer Vision", "Tesseract OCR"],
    bigResult: "OpenCV",
    bigResultLabel: "Real-time face detection, OCR parsing & thresholding notebooks",
  },

  {
    id: "eda-suite",
    slug: "eda-suite",
    number: "06",
    title: "Exploratory Data Analysis (EDA) Suite",
    shortTitle: "EDA & Statistics",
    category: "Data Analysis · Statistical EDA",
    tagline:
      "Comprehensive EDA repository featuring 17 NumPy computing scripts, foundational Pandas pipelines, and 10 real-world dataset analyses with Matplotlib/Seaborn charts.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/EDA-EXPLORATORY-DATA-ANALYSIS-",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    bigResult: "10+ Tasks",
    bigResultLabel: "17 NumPy scripts & 10 end-to-end real-world EDA notebooks",
  },

  {
    id: "quiz-application",
    slug: "quiz-application",
    number: "07",
    title: "Interactive Assessment Engine & Relational Schema",
    shortTitle: "Assessment Engine",
    category: "Relational SQL · Flask App",
    tagline:
      "Decoupled Python & Flask assessment platform with normalized MySQL attempt history, role-based access, and server-side score aggregation.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/Quiz-App",
    tags: ["Python", "MySQL", "Flask", "REST API"],
    bigResult: "<50ms",
    bigResultLabel: "Server-side mark aggregation across relational tables",
  },

  {
    id: "weathervista",
    slug: "weathervista",
    number: "08",
    title: "WeatherVista — Atmospheric Telemetry",
    shortTitle: "WeatherVista Telemetry",
    category: "Time-Series · Flask & 3D Globe",
    tagline:
      "Open-Meteo caching proxy computing composite AQI categories, UV metrics, and 7-day rolling forecast curves on an interactive 3D globe.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/Weather-app",
    tags: ["Python", "Flask", "Open-Meteo API", "Three.js"],
    bigResult: "84%",
    bigResultLabel: "API cache hit rate across multi-city queries (<250ms)",
  },
];

// Dev assertion preserving project uniqueness
if (typeof window !== "undefined") {
  const ids = new Set();
  const slugs = new Set();
  const titles = new Set();
  PROJECTS_DATA.forEach((p) => {
    if (ids.has(p.id) || slugs.has(p.slug) || titles.has(p.title)) {
      throw new Error(`[Assertion Error] Duplicate project identifier: "${p.id}"`);
    }
    ids.add(p.id);
    slugs.add(p.slug);
    titles.add(p.title);
  });
}

export const FEATURED_PROJECTS = PROJECTS_DATA.filter((p) => p.featured);
export const MORE_WORK_PROJECTS = PROJECTS_DATA.filter((p) => !p.featured);
