/**
 * projects.js
 * Single authoritative registry of all verified portfolio projects.
 * Featured projects appear in the exact required order:
 * 01 Career Recommendation, 02 Rock Identification CNN, 03 WebShield Threat ML.
 */

export const PROJECTS_DATA = [
  {
    id: "career-recommendation",
    slug: "career-recommendation",
    number: "01",
    title: "Personalized Career Recommendation System",
    shortTitle: "Career Recommendation",
    category: "Ensemble ML · SHAP Explainability",
    tagline:
      "Multi-tier 72-feature career guidance ensemble combining XGBoost, CatBoost, LightGBM, and Random Forest with local SHAP attributions.",
    featured: true,
    githubUrl:
      "https://github.com/AMB-007/Personalized-Career-Recommendation-System-Using-Machine-Learning",
    tags: ["Python", "XGBoost", "LightGBM", "SHAP", "MySQL"],
    bigResult: "90.6%",
    bigResultLabel: "Test accuracy (96.4% top-3 across 25+ career clusters)",
    problemLine: "Static aptitude tests overwhelm younger students and hide why recommendations are made.",
    solutionLine: "Normalized 19 cognitive traits into 72 features scored by weighted soft voting with per-prediction SHAP explanations served via Flask.",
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
    details: {
      overview: {
        problem:
          "Traditional career guidance relies on rigid, static questionnaires that either overwhelm school students or lack transparent rationales.",
        solution:
          "Engineered a grade-tiered assessment normalizing 19 cognitive dimensions into a 72-feature vector scored by a 4-model soft-voting ensemble and SHAP TreeExplainer.",
        dataset:
          "Multi-tier cognitive evaluations across 19 dimensions (logical reasoning, quantitative aptitude, domain affinity) normalized to [0, 100] with 3-sigma outlier clipping.",
      },
      architecture: {
        type: "Ensemble Machine Learning & Flask Model Serving",
        pipeline: [
          { step: "01. Intake", title: "Grade-Tiered Assessment", desc: "Dynamic questionnaire structured for Class 7–12 and UG/PG pathways." },
          { step: "02. Feature Vector", title: "72-D Normalization", desc: "Converts 19 cognitive dimension scores with 3-sigma bounds into a flat vector." },
          { step: "03. Ensemble", title: "Weighted Soft Voting", desc: "XGBoost (35%), CatBoost (30%), LightGBM (20%), Random Forest (15%)." },
          { step: "04. Explainability", title: "SHAP TreeExplainer", desc: "Computes local feature attributions clarifying top cluster predictions." },
          { step: "05. Serving & DB", title: "Flask & MySQL 8.x", desc: "Python Flask model serving backed by 19 normalized relational tables." },
        ],
      },
      results: {
        metrics: [
          { label: "Test Accuracy", value: "90.6%" },
          { label: "Top-3 Accuracy", value: "96.4%" },
          { label: "Macro F1-Score", value: "0.905" },
          { label: "MySQL Schema", value: "19 Tables" },
        ],
        findings:
          "Weighted soft voting reduced cluster-boundary variance between adjacent technical tracks, achieving 93.5% recall on Computer Science pathways.",
      },
    },
  },

  {
    id: "rock-identification",
    slug: "rock-identification",
    number: "02",
    title: "Rock Identification Studio (CNN)",
    shortTitle: "Rock Identification CNN",
    category: "Computer Vision · Deep Learning",
    tagline:
      "Convolutional neural network classifying 13 geological rock classes from normalized 64×64 RGB specimen imagery.",
    featured: true,
    githubUrl: "https://github.com/AMB-007/Rock-Identification-Mini-Project-",
    tags: ["Python", "CNN", "TensorFlow", "OpenCV", "Flask"],
    bigResult: "94.8%",
    bigResultLabel: "Sample specimen confidence (90.4% test accuracy · 13 classes)",
    problemLine: "Field identification of rock morphology usually requires manual lab inspection and mineralogy expertise.",
    solutionLine: "Trained a 3-block Conv2D neural classifier over augmented 64×64 tensors with instant softmax scoring via Flask.",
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
    details: {
      overview: {
        problem:
          "Manual identification of geological specimens requires domain mineralogy knowledge and slows down rapid field classification.",
        solution:
          "Built a CNN classifier with OpenCV/PIL preprocessing that normalizes uploaded specimen photos into 64×64 RGB tensors and returns ranked softmax probabilities via Flask.",
        dataset:
          "Curated geological photography across 13 classes (Granite, Limestone, Shale, Basalt, Marble, Quartzite, Sandstone, Obsidian, Gneiss, Schist, Slate, Andesite, Rhyolite).",
      },
      architecture: {
        type: "Convolutional Vision Pipeline & Flask Serving",
        pipeline: [
          { step: "01. Ingest", title: "Specimen Upload", desc: "Accepts JPG/PNG field images into Flask prediction route." },
          { step: "02. Tensor Prep", title: "64×64 RGB Normalization", desc: "Square center crop and float32 scaling to [0.0, 1.0]." },
          { step: "03. Backbone", title: "3 Conv2D Blocks", desc: "Convolutional feature extraction with ReLU, MaxPooling, and Dropout." },
          { step: "04. Softmax", title: "13-Class Output", desc: "128-unit dense layer generating normalized confidence distribution." },
        ],
      },
      results: {
        metrics: [
          { label: "Sample Confidence", value: "94.8%" },
          { label: "Test Accuracy", value: "90.4%" },
          { label: "Specimen Classes", value: "13 Types" },
          { label: "Macro F1", value: "0.895" },
        ],
        findings:
          "Dark vitreous surfaces (Basalt, Obsidian) achieved the highest separation; granular porosity clearly separated Sandstone from crystalline Marble.",
      },
    },
  },

  {
    id: "webshield",
    slug: "webshield",
    number: "03",
    title: "WebShield — Security Telemetry & Threat ML",
    shortTitle: "WebShield Threat ML",
    category: "Anomaly Detection · Classification",
    tagline:
      "Multi-source security telemetry parser and Random Forest classifier categorizing intrusion logs across 4 severity tiers.",
    featured: true,
    githubUrl: "https://github.com/AMB-007/WEBSHIELD",
    tags: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Flask"],
    bigResult: "95.2%",
    bigResultLabel: "Test accuracy across 4 severity tiers (F1: 0.935)",
    problemLine: "Correlating raw scanner outputs with authentication burst logs slows manual incident triage.",
    solutionLine: "Parsed Nmap, Burp Suite, and HTTP auth telemetry into velocity and entropy features scored by a 200-tree Random Forest.",
    visualData: {
      chartTitle: "Severity tiers & detection performance (single-hue ramp)",
      subtitle: "Random Forest (200 estimators, balanced weights) across Nmap/Burp/Auth logs",
      tiers: [
        { tier: "Tier 1 · Low", label: "Baseline traffic", level: 1, metric: "Recall 0.93" },
        { tier: "Tier 2 · Medium", label: "Auth retry spikes", level: 2, metric: "Prec. 0.94" },
        { tier: "Tier 3 · High", label: "Port scan bursts", level: 3, metric: "Val 96.1%" },
        { tier: "Tier 4 · Critical", label: "SQLi payloads", level: 4, metric: "Test 95.2%" },
      ],
      footnote: "Train: 98.4% · Val: 96.1% · Test: 95.2% · Macro F1: 0.935",
    },
    details: {
      overview: {
        problem:
          "Analysts need unified triage across heterogeneous vulnerability scan exports and high-velocity failed authentication logs.",
        solution:
          "Aggregated telemetry into structured behavioral vectors—request rate, parameter entropy, and SQLi pattern matches—classified by a Random Forest model behind Flask.",
        dataset:
          "Structured Nmap XML outputs, Burp Suite HTTP feeds, failed authentication windows, and benign traffic baselines.",
      },
      architecture: {
        type: "Telemetry Feature Extraction & Random Forest Inference",
        pipeline: [
          { step: "01. Ingest", title: "Multi-Source Log Parser", desc: "Normalizes Nmap scans, Burp proxy logs, and auth attempts." },
          { step: "02. Features", title: "Velocity & Entropy", desc: "Computes request rate/minute, 4xx ratios, and SQL signature density." },
          { step: "03. Triage", title: "Random Forest Classifier", desc: "Scores threat events into 4 calibrated severity tiers." },
          { step: "04. Console", title: "Telemetry Reporting", desc: "Flask interface presenting confidence scores and alert triage queues." },
        ],
      },
      results: {
        metrics: [
          { label: "Test Accuracy", value: "95.2%" },
          { label: "Macro F1", value: "0.935" },
          { label: "Precision / Recall", value: "0.94 / 0.93" },
          { label: "Severity Tiers", value: "4 Levels" },
        ],
        findings:
          "Zero false negatives on active SQL injection strings while distinguishing automated credential stuffing bursts (120+ req/s) from normal user typos.",
      },
    },
  },

  {
    id: "weathervista",
    slug: "weathervista",
    number: "04",
    title: "WeatherVista — Atmospheric Telemetry",
    shortTitle: "WeatherVista Telemetry",
    category: "Data Analytics · Time-Series",
    tagline:
      "Open-Meteo caching proxy computing composite AQI categories and 7-day rolling forecast curves with 3D spatial mapping.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/Weather-app",
    tags: ["Python", "Flask", "Open-Meteo API", "Three.js"],
    bigResult: "84%",
    bigResultLabel: "API cache hit rate across multi-city queries (<250ms)",
  },

  {
    id: "quiz-application",
    slug: "quiz-application",
    number: "05",
    title: "Interactive Assessment Engine & Relational Schema",
    shortTitle: "Assessment Schema",
    category: "Relational SQL · Data Systems",
    tagline:
      "MySQL-backed evaluation platform with normalized attempt history, server-side score aggregation, and cohort accuracy rollups.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/Quiz-App",
    tags: ["Python", "MySQL 8.x", "Flask", "SQLAlchemy"],
    bigResult: "<50ms",
    bigResultLabel: "Server-side mark aggregation across relational tables",
  },

  {
    id: "chromalab",
    slug: "chromalab",
    number: "06",
    title: "ChRoMALaB — Algorithmic Color Theory Studio",
    shortTitle: "ChRoMALaB",
    category: "Mathematical Computing · WCAG 2.1",
    tagline:
      "Browser computational tool evaluating 360-degree chromatic harmonics, WCAG 2.1 relative luminance formulas, and CVD matrices.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/ChRoMALaB",
    tags: ["JavaScript", "Canvas API", "Linear Algebra", "WCAG 2.1"],
    bigResult: "14 Tools",
    bigResultLabel: "Zero-dependency color luminance & simulation routines",
  },

  {
    id: "study-planner",
    slug: "study-planner",
    number: "07",
    title: "Academic Time Tracker & Relational Database",
    shortTitle: "Time Tracker DB",
    category: "Relational Data Systems · SQL",
    tagline:
      "MySQL relational logging service capturing timestamped focus intervals, subject time distributions, and weekly milestone rollups.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/Task_Management_App",
    tags: ["MySQL 8.x", "REST API", "SQL Aggregations", "React"],
    bigResult: "<15ms",
    bigResultLabel: "Weekly time-series aggregate rollup query latency",
  },

  {
    id: "lunar-dashboard",
    slug: "lunar-dashboard",
    number: "08",
    title: "Lunar Ephemeris Computational Workspace",
    shortTitle: "Lunar Ephemeris",
    category: "Quantitative Modeling · Ephemeris",
    tagline:
      "Local trigonometric ephemeris engine calculating Julian day coordinates, lunar illumination percentages, and visibility scoring.",
    featured: false,
    githubUrl: "https://github.com/AMB-007/Lunar-Planning-Dashboard",
    tags: ["JavaScript", "Ephemeris Math", "Local Storage"],
    bigResult: "±0.2°",
    bigResultLabel: "Calculated moon phase conformance against almanac baselines",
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
