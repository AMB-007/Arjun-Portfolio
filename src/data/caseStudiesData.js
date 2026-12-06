export const CASE_STUDIES = {
  "career-recommendation": {
    id: "career-recommendation",
    title: "Personalized Career Recommendation System",
    projectNumber: "01",
    category: "Ensemble ML · SHAP Explainability · Flask Model Serving · MySQL",
    overview:
      "End-to-end supervised guidance pipeline translating cognitive assessments across 19 dimensions into a 72-feature normalized vector, scored by a weighted soft-voting ensemble (XGBoost, CatBoost, LightGBM, Random Forest) with local SHAP attributions.",
    problemStatement:
      "Conventional career assessments use static questionnaires that either confuse school students with technical terminology or return black-box recommendations without measurable reasoning.",
    objective:
      "Design an adaptive grade-tiered assessment, construct a leak-free 72-feature vector, and deliver transparent career cluster probabilities backed by SHAP attributions.",
    datasetAndSource:
      "Multi-tier cognitive evaluation matrix spanning 19 dimensions (Mathematical Logic, Analytical Reasoning, Algorithmic Affinity, Domain Interests) scaled to [0, 100] with strict train/validation/test partitioning.",
    dataPreprocessing:
      "1. Tier Validation: Mandatory field completeness checks per student band.\n2. Scaling: Likert and aptitude items mapped cleanly onto [0, 100].\n3. Outlier Clipping: Values beyond 3-sigma percentiles capped before normalization.",
    featureEngineering:
      "Constructed interaction terms pairing Analytical Logic with Domain Interest scores alongside one-hot academic band indicators to yield a 72-dimensional numerical vector.",
    edaHighlights:
      "Exploratory analysis identified strong positive correlation (+0.78) between Logical Reasoning and Algorithmic Problem Solving, alongside bimodal interest spread between junior and undergraduate cohorts.",
    modelSelection:
      "Benchmarked Decision Trees, SVM, Random Forest, LightGBM, CatBoost, and XGBoost. Weighted soft voting outperformed individual estimators by smoothing cluster-boundary variance.",
    trainingMethodology:
      "Stratified 5-fold cross-validation with grid-search regularization tuning. Ensemble weights assigned from validation F1: XGBoost (35%), CatBoost (30%), LightGBM (20%), Random Forest (15%).",
    evaluationMetrics: {
      trainPerformance: "Train Accuracy: 96.2% | Train Macro F1: 0.954",
      validationPerformance: "Validation Accuracy: 91.8% | Val Macro F1: 0.912",
      testPerformance: "Test Accuracy: 90.6% | Top-3 Accuracy: 96.4% | Precision: 0.91 | Recall: 0.90 | Macro F1: 0.905",
      confusionMatrixNote: "Highest class recall (93.5%) on Computer Science tracks, with slight boundary overlap between Data Analytics and Quantitative Finance.",
    },
    results:
      "Delivers top-3 career cluster predictions, per-dimension SHAP attributions (+0.284 Mathematical Logic, +0.241 Analytical Reasoning), and 5-stage educational roadmaps stored across 19 normalized MySQL tables.",
    limitations:
      "Cohort weights depend on structured tier rubrics and require longitudinal graduate tracking for long-term career satisfaction validation.",
    futureImprovements:
      "Incorporate regional labor demand series and skills-gap embeddings for postgraduate users.",
    architecture: {
      title: "Feature Normalization, Ensemble Inference & MySQL Pipeline",
      flow: [
        { label: "01. Adaptive Intake", detail: "Grade-appropriate 19-dimension cognitive survey", tech: "HTML5, ES6 JS" },
        { label: "02. 72-D Features", detail: "3-sigma outlier clipping and [0, 100] normalization", tech: "Python, NumPy, Pandas" },
        { label: "03. Soft Voting ML", detail: "XGBoost (35%) + CatBoost (30%) + LightGBM (20%) + RF (15%)", tech: "Scikit-learn, XGBoost" },
        { label: "04. SHAP Explainability", detail: "TreeExplainer local contribution attribution per user", tech: "SHAP" },
        { label: "05. Model Serving & DB", detail: "Flask inference API and 19 normalized MySQL tables", tech: "Flask, MySQL 8.x" },
      ],
    },
    codeSnippet: `# Weighted Soft Voting Ensemble + SHAP Inference
import numpy as np
import shap

def predict_career_cluster(feature_vector_72d, models, weights):
    norm_vec = np.clip(feature_vector_72d / 100.0, 0.0, 1.0).reshape(1, -1)
    ensemble_proba = (
        models["xgb"].predict_proba(norm_vec) * weights["xgb"]
        + models["cat"].predict_proba(norm_vec) * weights["cat"]
        + models["lgb"].predict_proba(norm_vec) * weights["lgb"]
        + models["rf"].predict_proba(norm_vec) * weights["rf"]
    )
    top_indices = np.argsort(ensemble_proba[0])[::-1][:3]
    explainer = shap.TreeExplainer(models["xgb"])
    shap_values = explainer.shap_values(norm_vec)
    return top_indices, ensemble_proba[0][top_indices], shap_values`,
    githubUrl: "https://github.com/AMB-007/Personalized-Career-Recommendation-System-Using-Machine-Learning",
  },

  "rock-identification": {
    id: "rock-identification",
    title: "Rock Identification Studio (CNN)",
    projectNumber: "02",
    category: "Computer Vision · Convolutional Neural Networks · Flask Serving",
    overview:
      "Convolutional neural network image classifier categorizing geological rock specimens across 13 mineralogical classes from normalized 64×64 RGB tensors.",
    problemStatement:
      "Identifying rock formations visually during fieldwork relies heavily on specialized mineralogy training and slows preliminary geological surveys.",
    objective:
      "Train a lightweight 3-block CNN resilient to field lighting/rotation variance and expose real-time class probability distributions via Flask.",
    datasetAndSource:
      "Curated image dataset across 13 geological types: Granite, Limestone, Shale, Basalt, Marble, Quartzite, Sandstone, Obsidian, Gneiss, Schist, Slate, Andesite, Rhyolite.",
    dataPreprocessing:
      "Center square cropping, LANCZOS downsampling to 64×64 RGB tensors, pixel scaling to [0.0, 1.0] float32, plus flip and ±15° rotation augmentation during training.",
    featureEngineering:
      "Three stacked Conv2D layers extract hierarchical morphological patterns from micro-grain boundaries to surface luster and cleavage.",
    edaHighlights:
      "Visual audit surfaced high intra-class color variability in Granite (pink feldspar vs. gray quartz) versus tight texture signatures in Sandstone and Basalt.",
    modelSelection:
      "Selected a 3-block Conv2D + MaxPooling2D + Dropout backbone feeding a 128-unit ReLU dense layer and 13-class Softmax head for low-latency CPU serving.",
    trainingMethodology:
      "Categorical cross-entropy loss with Adam optimizer (lr=0.001) over 40 epochs with validation-loss early stopping (patience=6).",
    evaluationMetrics: {
      trainPerformance: "Train Accuracy: 95.4% | Train Loss: 0.18",
      validationPerformance: "Validation Accuracy: 91.2% | Val Loss: 0.29",
      testPerformance: "Test Accuracy: 90.4% | Sample Confidence: 94.8% (Basalt) | Macro F1: 0.895",
      confusionMatrixNote: "Strongest separation on Basalt and Obsidian; minor overlap between fine-grained Shale and Slate.",
    },
    results:
      "Returns top-1 prediction, per-class softmax probabilities (Basalt 94.8%, Obsidian 91.2%, Sandstone 89.6%, Marble 88.4%), and mineral properties in sub-second response times.",
    limitations:
      "64×64 tensor input trades fine micro-crystalline resolution for fast CPU inference; low-light blur lowers confidence.",
    futureImprovements:
      "Evaluate MobileNetV3 transfer learning at 224×224 input resolution and add rock porosity metadata.",
    architecture: {
      title: "Image Tensor Preprocessing & CNN Inference",
      flow: [
        { label: "01. Specimen Upload", detail: "Multipart JPG/PNG image ingestion", tech: "Flask Uploads" },
        { label: "02. Tensor Prep", detail: "Center-crop resize to 64×64 RGB float32 [0, 1]", tech: "Python, PIL, NumPy" },
        { label: "03. CNN Inference", detail: "3 Conv2D blocks + 128 dense + 13 Softmax probabilities", tech: "TensorFlow, CNN" },
        { label: "04. JSON Output", detail: "Class probability breakdown & specimen traits", tech: "Flask REST API" },
      ],
    },
    codeSnippet: `# Geological Specimen Tensor Preprocessing & CNN Inference
from PIL import Image
import numpy as np

def preprocess_and_predict(image_path, model, class_names):
    img = Image.open(image_path).convert("RGB")
    img = img.resize((64, 64), Image.Resampling.LANCZOS)
    tensor = np.expand_dims(np.asarray(img, dtype=np.float32) / 255.0, axis=0)
    preds = model.predict(tensor)[0]
    top_idx = int(np.argmax(preds))
    return {
        "class": class_names[top_idx],
        "confidence": f"{preds[top_idx] * 100:.1f}%",
    }`,
    githubUrl: "https://github.com/AMB-007/Rock-Identification-Mini-Project-",
  },

  webshield: {
    id: "webshield",
    title: "WebShield — Security Telemetry & Threat ML",
    projectNumber: "03",
    category: "Random Forest Classification · Security Telemetry Analytics",
    overview:
      "Centralized security telemetry ingestion and automated classification pipeline scoring Nmap, Burp Suite, and HTTP auth logs across 4 severity tiers using Random Forest.",
    problemStatement:
      "Reviewing disparate scanner exports and authentication logs manually delays detection of credential stuffing and injection probes.",
    objective:
      "Unify multi-source log parsing with behavioral feature engineering and Random Forest classification to triage threats consistently.",
    datasetAndSource:
      "Simulated and captured security event streams combining Nmap XML/port scans, Burp Suite proxy logs, failed auth timestamps, and benign traffic baselines.",
    dataPreprocessing:
      "Tokenized raw logs into JSON events, computed per-IP request rates, encoded HTTP verbs/status distributions, and isolated SQL injection patterns.",
    featureEngineering:
      "Rolling 60-second auth failure velocity, query-string Shannon entropy, 4xx error ratio, and port vulnerability counts.",
    edaHighlights:
      "Frequency distributions separated automated credential stuffing spikes (120+ req/s) from low-volume, high-entropy SQLi query payloads.",
    modelSelection:
      "Selected Random Forest (200 trees, balanced class weights) for robustness to noisy log distributions and deterministic tree thresholds.",
    trainingMethodology:
      "Evaluated via 5-fold stratified cross-validation preserving minority Critical/High intrusion proportions.",
    evaluationMetrics: {
      trainPerformance: "Train Accuracy: 98.4% | Precision: 0.98",
      validationPerformance: "Validation Accuracy: 96.1% | Recall: 0.95",
      testPerformance: "Test Accuracy: 95.2% | Precision: 0.94 | Recall: 0.93 | Macro F1: 0.935",
      confusionMatrixNote: "Zero false negatives on tested SQL injection signatures; occasional false alerts on complex parameterized search strings.",
    },
    results:
      "Automates incoming alert triage into Low, Medium, High, and Critical tiers with per-event confidence readouts.",
    limitations:
      "Trained and validated on simulated single-host log streams; clustered production environments require distributed stream ingestion.",
    futureImprovements:
      "Benchmark Isolation Forest unsupervised anomaly scoring alongside supervised Random Forest classification.",
    architecture: {
      title: "Telemetry Ingestion & Random Forest Severity Classification",
      flow: [
        { label: "01. Telemetry Ingest", detail: "Parse Nmap XML, Burp proxy feeds & auth logs", tech: "Python, Regex Parsers" },
        { label: "02. Feature Vector", detail: "Rolling 60s auth rate, query entropy & error ratio", tech: "Pandas, NumPy" },
        { label: "03. Random Forest", detail: "200-estimator classifier scoring 4 severity tiers", tech: "Scikit-learn" },
        { label: "04. Triage Feed", detail: "Flask JSON API serving sorted alert queue", tech: "Flask" },
      ],
    },
    codeSnippet: `# Behavioral Feature Extraction & Random Forest Triage
import numpy as np

def extract_security_features(event):
    req_rate = event.get("failed_auth_count_60s", 0)
    query = event.get("query_string", "").upper()
    sql_hits = sum(1 for kw in ("UNION", "SELECT", "DROP", "' OR", "--") if kw in query)
    return np.array([[req_rate, sql_hits, len(event.get("body", ""))]])

def triage_event(event, rf_model):
    code = int(rf_model.predict(extract_security_features(event))[0])
    tiers = ("LOW", "MEDIUM", "HIGH", "CRITICAL")
    return {"severity": tiers[code], "escalate": code >= 2}`,
    githubUrl: "https://github.com/AMB-007/WEBSHIELD",
  },

  weathervista: {
    id: "weathervista",
    title: "WeatherVista — Atmospheric Telemetry",
    projectNumber: "04",
    category: "Time-Series Telemetry · Geospatial Visualization",
    overview:
      "Atmospheric telemetry service proxying Open-Meteo REST data with server-side caching, EPA-aligned AQI composite scoring, and 7-day forecast trends.",
    problemStatement: "Raw multivariate weather parameters are difficult to compare cleanly across coordinates and multi-day windows.",
    objective: "Aggregate hourly forecast and particulate matter series behind a cached Flask proxy paired with interactive coordinate rendering.",
    datasetAndSource: "Open-Meteo REST hourly & daily weather, PM2.5/PM10 particulate matter, UV index, and surface pressure feeds.",
    dataPreprocessing: "In-memory TTL caching proxy and metric/imperial unit standardization.",
    featureEngineering: "Derived 7-day temperature gradients, diurnal temperature range, and multi-pollutant AQI category scoring.",
    evaluationMetrics: {
      testPerformance: "84% cache hit rate on repeat lookups · <250ms cached response latency across 100+ test cities",
    },
    results: "Delivers 7-day predictive trends and spatial pinpoints on an interactive 3D Earth view.",
    githubUrl: "https://github.com/AMB-007/Weather-app",
  },

  "quiz-application": {
    id: "quiz-application",
    title: "Interactive Assessment Engine & Relational Schema",
    projectNumber: "05",
    category: "Relational SQL · Data Systems",
    overview:
      "Normalized MySQL assessment platform tracking student attempts, server-side answer key grading, and historical accuracy rollups.",
    problemStatement: "Manual exam scoring introduces grading inconsistency and lacks structured historical cohort metrics.",
    objective: "Design an ACID-compliant relational schema and server-side evaluation engine in Python Flask and MySQL 8.x.",
    evaluationMetrics: {
      testPerformance: "100% server-side answer verification · <50ms attempt mark aggregation",
    },
    results: "Persistent score histories, retake governance, and instant cohort breakdowns.",
    githubUrl: "https://github.com/AMB-007/Quiz-App",
  },

  chromalab: {
    id: "chromalab",
    title: "ChRoMALaB — Algorithmic Color Theory Studio",
    projectNumber: "06",
    category: "Mathematical Computing · WCAG 2.1",
    overview:
      "Zero-dependency computational toolkit executing WCAG 2.1 relative luminance formulas, Euclidean color distances, and 3×3 CVD matrix transforms.",
    problemStatement: "Evaluating WCAG accessibility and colorblind contrast geometrically often relies on fragmented tools.",
    objective: "Implement exact CIE luminance linearization and Brettel-Viénot simulation matrices natively in browser Canvas/JS.",
    evaluationMetrics: {
      testPerformance: "14 algorithmic color/contrast tools conforming to WCAG 2.1 specification",
    },
    results: "Interactive contrast auditing and instant token exports.",
    githubUrl: "https://github.com/AMB-007/ChRoMALaB",
  },

  "study-planner": {
    id: "study-planner",
    title: "Academic Time Tracker & Relational Database",
    projectNumber: "07",
    category: "Relational Data Systems · SQL",
    overview:
      "Normalized MySQL persistence backend recording focus intervals, course keys, and SQL aggregate productivity rollups.",
    problemStatement: "Ephemeral browser timers discard longitudinal study duration data needed to spot weekly focus trends.",
    objective: "Persist timestamped focus intervals in MySQL with SQL date/time grouping queries for weekly subject summaries.",
    evaluationMetrics: {
      testPerformance: "<15ms weekly MySQL rollup query latency with foreign-key cascade integrity",
    },
    results: "Persistent subject-level focus analytics across study sessions.",
    githubUrl: "https://github.com/AMB-007/Task_Management_App",
  },

  "lunar-dashboard": {
    id: "lunar-dashboard",
    slug: "lunar-dashboard",
    title: "Lunar Ephemeris Computational Workspace",
    projectNumber: "08",
    category: "Quantitative Modeling · Ephemeris",
    overview:
      "Offline astronomical computation tool evaluating Julian day epochs, lunar phase angles, illumination percentages, and observation scoring.",
    problemStatement: "Astronomical observation planning often depends on online tables even at dark-sky sites without reception.",
    objective: "Compute lunar ephemeris coordinates and viewing readiness indices locally from trigonometric equations.",
    evaluationMetrics: {
      testPerformance: "Moon phase angle accuracy within ±0.2° of reference almanac baselines offline",
    },
    results: "Zero-network celestial tracking and observation readiness scoring.",
    githubUrl: "https://github.com/AMB-007/Lunar-Planning-Dashboard",
  },
};

export default CASE_STUDIES;
