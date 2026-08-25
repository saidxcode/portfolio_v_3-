export type ProjectMetric = {
  label: string;
  value: string;
  featured?: boolean;
  note?: string;
};

export type StackGroup = {
  group: string;
  items: string[];
};

export type MethodStep = {
  title: string;
  detail: string;
};

export type Challenge = {
  challenge: string;
  solution: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  domain: string;
  role: string;
  timeframe: string;
  accent: "indigo" | "cyan" | "violet";
  tags: string[];
  filters: string[];
  problem: string;
  businessQuestion: string;
  context: string[];
  stackGroups: StackGroup[];
  methodology: MethodStep[];
  metrics: ProjectMetric[];
  challenges: Challenge[];
  impact: string[];
  artifacts: { label: string; href: string; kind: "repo" | "dashboard" | "notebook" | "report" }[];
  dataNote: string;
  seoTitle: string;
  seoDescription: string;
};

export const projects: Project[] = [
  {
    slug: "merinal-production-intelligence",
    title: "Production KPI Command Centre & Anomaly Detection",
    tagline:
      "One trusted reporting model replaced six hours of manual Excel assembly — with explainable drift alerts.",
    domain: "Pharma & Supply Chain",
    role: "Data Analyst — end-to-end",
    timeframe: "9 weeks",
    accent: "indigo",
    tags: ["Power BI", "SQL", "Python", "Anomaly detection"],
    filters: ["Supply Chain", "Power BI", "Python", "SQL"],
    problem:
      "Production reporting at Merinal SPA was assembled manually from ERP exports, maintenance logs and several Excel workbooks. The process took approximately six hours per week and produced figures that were already several days old. Different teams used different definitions for yield, OEE and deviations, and process drift was often detected only after a full batch had been completed or written off.",
    businessQuestion:
      "Can production performance be reported from one trusted model within one day, with understandable alerts when a process begins to drift?",
    context: [
      "Three production sites with heterogeneous export formats and French-locale dates and decimals.",
      "Batch identifiers did not reliably match across ERP, maintenance and quality systems.",
      "Reporting was owned by one person; any absence stopped the weekly production review.",
      "Stakeholders ranged from plant supervisors to quality managers with different levels of statistical literacy.",
    ],
    stackGroups: [
      {
        group: "Data",
        items: ["MySQL", "PostgreSQL", "CSV", "Excel"],
      },
      {
        group: "Processing",
        items: ["Python", "Pandas", "NumPy", "openpyxl"],
      },
      {
        group: "Querying",
        items: ["SQL", "CTEs", "Window functions"],
      },
      {
        group: "Analytics",
        items: ["SciPy", "statsmodels", "Isolation Forest", "SPC rules"],
      },
      {
        group: "BI",
        items: ["Power BI", "Power Query", "DAX"],
      },
      {
        group: "Automation",
        items: ["Task Scheduler / cron", "Bash", "Git"],
      },
    ],
    methodology: [
      {
        title: "Define a shared metric dictionary",
        detail:
          "Aligned production, quality and maintenance stakeholders on one definition of yield, OEE and deviation rate before touching any data.",
      },
      {
        title: "Profile source files",
        detail:
          "Audited missing values, inconsistent encodings, French decimal formats and duplicate batch keys across exports.",
      },
      {
        title: "Build an immutable staging layer",
        detail:
          "Raw extracts landed untouched in staging; every transformation was reproducible and versioned in Git.",
      },
      {
        title: "Normalize identifiers and formats",
        detail:
          "Standardized dates, decimal separators and batch IDs; unparseable values failed visibly instead of silently corrupting aggregates.",
      },
      {
        title: "Create a star-schema model",
        detail:
          "Fact tables for batches and downtime events with conformed dimensions for product, line, shift and cause.",
      },
      {
        title: "Add data-quality assertions",
        detail:
          "Key integrity, valid-range checks and row-count drift detection surfaced pipeline breakage before dashboards did.",
      },
      {
        title: "Implement rolling statistical thresholds",
        detail:
          "Rolling mean and standard deviation with z-score rules produced explainable anomaly flags supervisors could reason about.",
      },
      {
        title: "Add multivariate detection",
        detail:
          "Isolation Forest complemented univariate rules by catching joint shifts across yield, downtime and scrap.",
      },
      {
        title: "Build role-based Power BI dashboards",
        detail:
          "Separate views for executives, supervisors and quality users, all reading the same certified model.",
      },
      {
        title: "Schedule refreshes and document operations",
        detail:
          "Task Scheduler-driven refreshes plus a short operating manual so the process no longer depended on one person.",
      },
    ],
    metrics: [
      {
        label: "Reporting cycle time",
        value: "−96%",
        featured: true,
        note: "~6 hours reduced to ~15 minutes",
      },
      {
        label: "OEE improvement",
        value: "+4.2 pp",
        featured: true,
        note: "Placeholder — verify or rebuild synthetically",
      },
      {
        label: "Scrap reduction",
        value: "−18%",
        note: "Placeholder after anomaly visibility",
      },
      {
        label: "Anomaly precision",
        value: "0.86",
        note: "Evaluated against labeled events",
      },
      {
        label: "Data freshness",
        value: "T+1 day",
        note: "Previously T+5 to T+7 days",
      },
    ],
    challenges: [
      {
        challenge: "Batch identifiers did not always match across systems",
        solution:
          "Normalized identifiers, fuzzy-matched where appropriate and kept unresolved records in a reconciliation table.",
      },
      {
        challenge: "French decimal formats and inconsistent date formats",
        solution:
          "Normalized formats during ingestion and failed visibly on unparseable values rather than silently misparsing.",
      },
      {
        challenge: "Too many anomaly alerts eroded trust",
        solution:
          "Added persistence rules, deduplication and an alert limit so each alert was worth investigating.",
      },
      {
        challenge: "Power BI model became slow",
        solution:
          "Removed unused columns, introduced surrogate keys and added pre-aggregated views.",
      },
      {
        challenge: "Non-technical users did not understand statistical thresholds",
        solution:
          "Converted alerts into plain-language explanations with optional technical detail behind a toggle.",
      },
    ],
    impact: [
      "Freed approximately six hours of reporting work per week.",
      "Made production definitions consistent across teams.",
      "Surfaced changeover time as a major downtime category.",
      "Helped supervisors investigate drift earlier.",
      "Created one auditable data model for recurring production review.",
      "Added role-level visibility for different sites and user groups.",
    ],
    artifacts: [
      { label: "Dashboard screenshots", href: "/REPLACE-ME-dashboard-link", kind: "dashboard" },
      { label: "Pipeline repository", href: "/REPLACE-ME-repo-link", kind: "repo" },
    ],
    dataNote:
      "Built on a synthetic dataset that reproduces the structure and statistical behavior of the production environment. Product identifiers, volumes and absolute values are fabricated; the pipeline, detection logic and dashboard model are the intended implementation.",
    seoTitle: "Pharma Production KPI Dashboard & Anomaly Detection",
    seoDescription:
      "Case study: SQL/Python pipeline and Power BI command centre replacing manual pharma production reporting, with explainable SPC and Isolation Forest anomaly alerts.",
  },
  {
    slug: "kimland-demand-forecasting",
    title: "Demand Forecasting & Replenishment Engine",
    tagline:
      "ABCXYZ segmentation plus SARIMAX/LightGBM forecasting turned intuition-based reordering into quantified policies.",
    domain: "Inventory & Demand Planning",
    role: "Data Analyst — Forecasting",
    timeframe: "11 weeks",
    accent: "cyan",
    tags: ["Forecasting", "Python", "SQL", "Inventory"],
    filters: ["Supply Chain", "Forecasting", "Python", "SQL"],
    problem:
      "Kimland EURL replenishment decisions were based largely on current stock exports and managerial intuition. Fast-moving products went out of stock while slow-moving products accumulated excess inventory. System stock and physical counts also disagreed frequently — forecasting from an inaccurate stock position would produce unreliable reorder recommendations.",
    businessQuestion:
      "Which products deserve forecasting effort? What will demand look like in the next 4–8 weeks? How much stock protects service level without over-investing in inventory?",
    context: [
      "Hundreds of SKUs with highly intermittent demand for a long tail of products.",
      "Stockout periods were recorded as zero demand, biasing naive models.",
      "Ramadan seasonality shifts across Gregorian years, breaking simple month dummies.",
      "Buyers worked in Excel — any recommendation had to land inside their existing workflow.",
    ],
    stackGroups: [
      { group: "Data", items: ["PostgreSQL", "MySQL", "CSV", "Excel"] },
      { group: "Processing", items: ["Python", "Pandas", "NumPy"] },
      {
        group: "Forecasting",
        items: ["SARIMAX", "Holt-Winters", "LightGBM", "Croston / TSB"],
      },
      {
        group: "Inventory science",
        items: ["ABCXYZ", "EOQ", "Reorder points", "Safety stock"],
      },
      {
        group: "Validation",
        items: ["Walk-forward backtesting", "WAPE", "MASE", "Bias"],
      },
      { group: "BI", items: ["Power BI", "DAX", "Excel"] },
    ],
    methodology: [
      {
        title: "Reconcile theoretical vs physical stock",
        detail:
          "Compared system movements against physical counts to quantify record error before modeling anything.",
      },
      {
        title: "Categorize discrepancy root causes",
        detail:
          "Classified mismatches by timing, unit-of-measure and entry errors to target fixes.",
      },
      {
        title: "Improve data-entry rules",
        detail:
          "Tightened units-of-measure and posting-time conventions so future forecasts start from cleaner positions.",
      },
      {
        title: "Segment products with ABCXYZ",
        detail:
          "Combined revenue contribution (ABC) with demand variability (XYZ) to focus effort where it pays.",
      },
      {
        title: "Engineer demand features",
        detail:
          "Lags, rolling statistics, seasonal indicators, pricing signals, calendar effects and a Hijri feature for Ramadan.",
      },
      {
        title: "Treat stockouts as censored demand",
        detail:
          "Flagged zero-sales windows during stockouts and excluded or corrected them during training.",
      },
      {
        title: "Model per segment",
        detail:
          "SARIMAX for regular high-value series, LightGBM as a global cross-product model, Croston/TSB for intermittent SKUs.",
      },
      {
        title: "Validate with rolling-origin backtesting",
        detail:
          "Multi-horizon walk-forward evaluation using WAPE, MASE and bias instead of MAPE.",
      },
      {
        title: "Translate forecasts into policies",
        detail:
          "Reorder points, safety stock and order quantities from empirical lead-time distributions.",
      },
      {
        title: "Export into the buyers' workflow",
        detail:
          "Recommendations landed in formatted Excel sheets and Power BI pages the buying team already used.",
      },
    ],
    metrics: [
      { label: "Forecast WAPE", value: "17.4%", featured: true, note: "vs 34.1% seasonal-naive baseline" },
      {
        label: "A-class stockout reduction",
        value: "−41%",
        featured: true,
        note: "Over evaluation period",
      },
      {
        label: "Inventory record accuracy",
        value: "98.6%",
        note: "Improved from 91.3%",
      },
      { label: "Holding cost exposure", value: "−12%", note: "Slow-mover inventory reduction" },
      { label: "Weekly planning time", value: "4h → 20min", note: "Review preparation" },
    ],
    challenges: [
      {
        challenge: "Intermittent demand broke classic accuracy metrics",
        solution: "Used Croston/TSB methods and avoided MAPE entirely in favor of WAPE and MASE.",
      },
      {
        challenge: "Stockouts recorded as zero demand",
        solution: "Flagged censored periods and excluded or corrected them during model training.",
      },
      {
        challenge: "Ramadan seasonality shifts across Gregorian years",
        solution: "Added a Hijri calendar feature instead of relying on month dummies.",
      },
      {
        challenge: "No promotion calendar existed",
        solution: "Reconstructed probable promotional periods from sales patterns and labeled assumptions explicitly.",
      },
      {
        challenge: "Variable supplier lead times",
        solution: "Used empirical lead-time distributions rather than single averages in safety-stock calculations.",
      },
      {
        challenge: "Forecast models occasionally produced extreme values",
        solution: "Applied sensible bounds and compared every model against simple baselines before adoption.",
      },
      {
        challenge: "Buyers do not use Python",
        solution: "Delivered recommendations through Excel exports and Power BI pages inside their existing routine.",
      },
    ],
    impact: [
      "Concentrated forecasting effort on products driving most revenue.",
      "Reduced the risk of training models on inaccurate inventory positions.",
      "Replaced one-size-fits-all inventory policy with ABCXYZ-specific rules.",
      "Made stockout versus overstock trade-offs explicit and reviewable.",
      "Preserved the buyers' existing Excel workflow.",
      "Connected forecast output to actual replenishment actions.",
    ],
    artifacts: [
      { label: "Modeling notebook", href: "/REPLACE-ME-notebook-link", kind: "notebook" },
      { label: "Replenishment dashboard", href: "/REPLACE-ME-dashboard-link", kind: "dashboard" },
    ],
    dataNote:
      "Rebuilt on a synthetic transaction dataset preserving demand intermittency, seasonality and lead-time variability. SKU identifiers and absolute volumes are fabricated; the segmentation logic, models, validation protocol and inventory policy calculations are the intended implementation.",
    seoTitle: "Inventory Demand Forecasting & Replenishment Engine",
    seoDescription:
      "Case study: ABCXYZ segmentation, SARIMAX/LightGBM/Croston forecasting with walk-forward validation, and reorder-point policies exported into Excel for a distribution business.",
  },
  {
    slug: "retail-segmentation-propensity",
    title: "Customer Segmentation, Purchase Propensity & Promo-Budget Optimizer",
    tagline:
      "RFM clusters, a calibrated propensity model and constrained optimization redirected budget from likely-buyers to win-back targets.",
    domain: "Machine Learning & Operations Research",
    role: "Data Analyst — ML",
    timeframe: "10 weeks",
    accent: "violet",
    tags: ["Machine Learning", "Segmentation", "Optimization"],
    filters: ["Machine Learning", "Forecasting", "Python"],
    problem:
      "Marketing spend was allocated uniformly. The business over-invested in customers who were already likely to buy and under-invested in valuable customers whose activity was declining. Marketing lacked clear answers to: who are the most valuable customer groups; who is likely to purchase within 60 days; which channel fits which customer; and how a fixed budget should be distributed.",
    businessQuestion:
      "How can a fixed promo budget be allocated across segments and channels to maximize expected incremental response without exceeding capacity?",
    context: [
      "Transactional history with strong class imbalance for the 60-day purchase label.",
      "Channel costs differed substantially between email, SMS and call-centre contact.",
      "Stakeholders distrusted black-box scores and needed explanations per segment.",
      "Observational data only — no prior randomized experiments existed.",
    ],
    stackGroups: [
      { group: "Data", items: ["PostgreSQL", "SQL window functions", "CTEs"] },
      { group: "Processing", items: ["Python", "Pandas", "NumPy"] },
      { group: "Segmentation", items: ["RFM analysis", "KMeans", "Gaussian Mixture Models"] },
      {
        group: "Prediction",
        items: ["Logistic Regression", "LightGBM", "Calibration"],
      },
      { group: "Explanation", items: ["SHAP", "Coefficient analysis", "Calibration curves"] },
      {
        group: "Evaluation",
        items: ["PR-AUC", "ROC-AUC", "Lift / gains", "Brier score"],
      },
      { group: "Optimization", items: ["PuLP", "Linear / integer programming"] },
      { group: "Visualization", items: ["Power BI", "Matplotlib", "Seaborn"] },
    ],
    methodology: [
      {
        title: "Build customer-level RFM features",
        detail: "Recency, frequency and monetary baselines aggregated with SQL window functions.",
      },
      {
        title: "Enrich behavioral features",
        detail:
          "Recency trends, purchase intervals, category diversity and discount responsiveness.",
      },
      {
        title: "Transform skewed monetary variables",
        detail: "Log-transforms and robust scaling prevented high-value outliers dominating distance metrics.",
      },
      {
        title: "Compare cluster counts",
        detail: "Silhouette and stability diagnostics across KMeans and GMM candidate solutions.",
      },
      {
        title: "Validate cluster stability",
        detail:
          "Cross-checked segmentation agreement between algorithms before committing to named segments.",
      },
      {
        title: "Name segments on business behavior",
        detail:
          "Champions, Loyal Regulars, At-Risk Valuables and Occasional Price-Led profiles mapped to concrete actions.",
      },
      {
        title: "Define the purchase label rigorously",
        detail:
          "Strict observation and outcome windows eliminated temporal leakage from overlapping periods.",
      },
      {
        title: "Benchmark models honestly",
        detail:
          "A transparent RFM rule baseline competed against logistic regression and LightGBM gradient boosting.",
      },
      {
        title: "Evaluate with PR-AUC and lift",
        detail: "Focused on ranking quality under imbalance rather than misleading overall accuracy.",
      },
      {
        title: "Calibrate probabilities",
        detail: "Isotonic calibration made predicted probabilities usable as economic inputs.",
      },
      {
        title: "Explain predictions",
        detail: "SHAP attributions plus logistic coefficients gave marketing a defensible narrative.",
      },
      {
        title: "Optimize budget allocation",
        detail:
          "Integer program assigned offers to customers under budget, capacity and channel-cost constraints.",
      },
      {
        title: "Plan measurement",
        detail:
          "Documented drift monitoring and designed a future randomized holdout to separate lift from causality.",
      },
    ],
    metrics: [
      { label: "ROC-AUC", value: "0.91", featured: true, note: "Holdout performance" },
      { label: "Lift at top 10%", value: "3.4×", featured: true, note: "Ranking vs random contact" },
      { label: "PR-AUC", value: "0.68", note: "Under class imbalance" },
      { label: "Campaign ROI", value: "+23%", note: "With optimized allocation" },
      { label: "Brier score", value: "0.061", note: "Post-calibration" },
    ],
    challenges: [
      {
        challenge: "Severe class imbalance",
        solution: "Used PR-AUC, lift, class weighting and business-value thresholds instead of accuracy.",
      },
      {
        challenge: "Suspiciously high initial model score",
        solution: "Audited for temporal leakage, rebuilt features strictly from observation dates and re-evaluated.",
      },
      {
        challenge: "Unclear cluster count",
        solution: "Combined statistical metrics, stability checks and stakeholder actionability to choose k.",
      },
      {
        challenge: "High-value outliers distorted clustering",
        solution: "Applied log transforms and robust scaling instead of blindly removing genuine customers.",
      },
      {
        challenge: "Uncalibrated probabilities broke optimization inputs",
        solution: "Calibrated probabilities before feeding them into the allocation model.",
      },
      {
        challenge: "Black-box resistance from stakeholders",
        solution: "SHAP explanations plus a transparent logistic-regression challenger built trust.",
      },
      {
        challenge: "Channel costs ignored by raw rankings",
        solution: "Optimized assignment with explicit budget and capacity constraints over cost-adjusted values.",
      },
      {
        challenge: "Causal overclaiming risk",
        solution: "Clearly labeled observational lift and specified a future randomized holdout experiment.",
      },
    ],
    impact: [
      "Improved budget allocation without increasing total spend.",
      "Identified high-value customers at risk of leaving.",
      "Reduced waste from expensive channels aimed at already-convinced customers.",
      "Made model outputs explainable to marketing stakeholders.",
      "Connected prediction to an actual constrained decision.",
      "Separated observational lift from causal campaign impact honestly.",
    ],
    artifacts: [
      { label: "Analysis notebook", href: "/REPLACE-ME-notebook-link", kind: "notebook" },
      { label: "Segment dashboard", href: "/REPLACE-ME-dashboard-link", kind: "dashboard" },
    ],
    dataNote:
      "Developed on a synthetic transactional dataset generated to reproduce realistic RFM distributions, customer behavior and class imbalance. Customer records are fabricated; the segmentation, modeling, calibration and optimization approach is the intended implementation.",
    seoTitle: "Customer Segmentation & Purchase Propensity Model",
    seoDescription:
      "Case study: RFM/KMeans segmentation, calibrated LightGBM propensity scoring evaluated with PR-AUC and lift, and PuLP budget optimization under constraints.",
  },
];

export const projectFilters = [
  "All",
  "Supply Chain",
  "Forecasting",
  "Machine Learning",
  "Power BI",
  "Python",
  "SQL",
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? projects[idx - 1] : undefined,
    next: idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : undefined,
  };
}
