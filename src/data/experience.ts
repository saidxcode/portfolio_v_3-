export type TimelineEntry = {
  id: string;
  kind: "work" | "education";
  org: string;
  sector: string;
  location: string;
  period: string;
  role: string;
  status?: "In progress" | "Completed";
  responsibilities: string[];
  stack: string[];
  impact: string;
  projectSlug?: string;
};

export const timeline: TimelineEntry[] = [
  {
    id: "merinal",
    kind: "work",
    org: "Merinal SPA",
    sector: "Pharmaceutical manufacturing",
    location: "Algeria",
    period: "2025 · 9-week internship",
    role: "Data Analyst Intern",
    responsibilities: [
      "Structured operational data from ERP exports, batch records and Excel trackers.",
      "Automated reporting using SQL, Python and Pandas.",
      "Built Power BI dashboards covering yield, OEE, downtime and deviation rate.",
      "Used statistical and control-chart methods to flag anomalies.",
      "Supported recurring production review meetings.",
    ],
    stack: ["SQL", "Python", "Pandas", "Power BI", "DAX", "Power Query"],
    impact:
      "Reporting cycle reduced from approximately 6 hours to approximately 15 minutes (placeholder — verify before publishing).",
    projectSlug: "merinal-production-intelligence",
  },
  {
    id: "kimland",
    kind: "work",
    org: "Kimland EURL",
    sector: "Retail / distribution",
    location: "Algeria",
    period: "Prior role",
    role: "Inventory & Stock Manager",
    responsibilities: [
      "Reconciled system stock against physical counts.",
      "Analysed stock discrepancies and root causes.",
      "Monitored demand, turnover and replenishment indicators.",
      "Used ABCXYZ thinking to prioritize inventory attention.",
      "Improved data-entry and inventory-control processes.",
    ],
    stack: ["Excel", "PostgreSQL", "Python", "ABCXYZ", "Reorder points"],
    impact:
      "Inventory record accuracy improved from 91.3% to 98.6% (placeholder — verify before publishing).",
    projectSlug: "kimland-demand-forecasting",
  },
  {
    id: "usthb",
    kind: "education",
    org: "USTHB",
    sector: "University of Science and Technology Houari Boumediene",
    location: "Alger, Algeria",
    period: "2024–2026",
    role: "Master's in Stochastic Modeling, Forecasting & Operations Research",
    status: "In progress",
    responsibilities: [
      "Probability, stochastic processes and time-series modeling.",
      "Optimization and operations research under constraints.",
      "Applied statistical learning and forecasting coursework.",
    ],
    stack: ["Statistics", "Stochastic processes", "Optimization"],
    impact: "Academic foundation for forecasting and decision-support analytics.",
  },
  {
    id: "infesp",
    kind: "education",
    org: "INFESP",
    sector: "Technical institute",
    location: "Algeria",
    period: "2024–2026",
    role: "BTS in Systems & Network Administration and Security",
    status: "In progress",
    responsibilities: [
      "Linux and Windows systems administration.",
      "Network protocols, TCP/IP and security fundamentals.",
      "Infrastructure scripting and service management.",
    ],
    stack: ["Linux", "TCP/IP", "Bash"],
    impact: "Systems background that supports data engineering and automation work.",
  },
];
