export type SkillCategory = {
  id: string;
  label: string;
  skills: Skill[];
};

export type Skill = {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  evidence: string;
};

export const skillCategories: SkillCategory[] = [
  {
    id: "data-query",
    label: "Data & Query",
    skills: [
      {
        name: "SQL",
        level: 5,
        evidence: "Window functions, CTEs and reporting models in production reporting pipelines",
      },
      {
        name: "PostgreSQL / MySQL",
        level: 4,
        evidence: "Staging layers and star-schema models feeding Power BI",
      },
      {
        name: "Excel (Advanced)",
        level: 5,
        evidence: "Power Query ETL, pivot models and buyer-facing report exports",
      },
      {
        name: "Data modeling",
        level: 4,
        evidence: "Conformed dimensions, surrogate keys and data-quality assertions",
      },
    ],
  },
  {
    id: "python",
    label: "Python",
    skills: [
      {
        name: "Pandas",
        level: 5,
        evidence: "Automated consolidation of ERP exports, batch records and Excel trackers",
      },
      {
        name: "NumPy",
        level: 4,
        evidence: "Vectorized metric computation over multi-site production series",
      },
      {
        name: "Scikit-learn",
        level: 4,
        evidence: "Classification, clustering and Isolation Forest anomaly detection",
      },
      {
        name: "statsmodels / SciPy",
        level: 4,
        evidence: "SARIMAX forecasting, control limits and statistical testing",
      },
      {
        name: "LightGBM",
        level: 3,
        evidence: "Global cross-product demand models with walk-forward validation",
      },
    ],
  },
  {
    id: "bi-viz",
    label: "BI & Visualization",
    skills: [
      {
        name: "Power BI",
        level: 5,
        evidence: "Executive, supervisor and quality dashboards for yield, OEE and downtime",
      },
      {
        name: "DAX",
        level: 4,
        evidence: "Time-intelligence measures and KPI logic on a star schema",
      },
      {
        name: "Power Query",
        level: 4,
        evidence: "Repeatable ingestion of French-format dates, decimals and encodings",
      },
      {
        name: "Matplotlib / Seaborn",
        level: 4,
        evidence: "Analysis visuals for case studies and model diagnostics",
      },
    ],
  },
  {
    id: "ml-modeling",
    label: "Machine Learning & Modeling",
    skills: [
      {
        name: "Forecasting",
        level: 4,
        evidence: "SARIMAX, Holt-Winters, LightGBM and walk-forward evaluation (WAPE, MASE)",
      },
      {
        name: "Classification & regression",
        level: 4,
        evidence: "Calibrated propensity models evaluated with PR-AUC and lift",
      },
      {
        name: "Clustering",
        level: 4,
        evidence: "RFM segmentation with KMeans/GMM and stability checks",
      },
      {
        name: "Anomaly detection",
        level: 4,
        evidence: "Rolling z-scores, SPC rules and multivariate Isolation Forest",
      },
      {
        name: "Operations research",
        level: 3,
        evidence: "Constrained budget allocation formulated as linear/integer programs (PuLP)",
      },
    ],
  },
  {
    id: "systems-tools",
    label: "Systems & Tools",
    skills: [
      {
        name: "Linux",
        level: 3,
        evidence: "Systems and network administration background (BTS INFESP)",
      },
      {
        name: "Git",
        level: 4,
        evidence: "Versioned analysis code, SQL models and pipeline work",
      },
      {
        name: "TCP/IP",
        level: 3,
        evidence: "Networking fundamentals from systems administration training",
      },
      {
        name: "Task automation",
        level: 3,
        evidence: "Scheduled refreshes via Task Scheduler/cron with Bash scripts",
      },
    ],
  },
];

export const learning = ["Airflow", "dbt", "Docker", "Streamlit", "PySpark"];
