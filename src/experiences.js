import automationEdgeCert from "./Certificate_Raj_Singh_Automation_Edge_Foundation.png";
import vibeCopilotLogo from "./vibe_copilot_logo.png";
import laEsferaLogo from "./la_esfera_logo.png";

/**
 * Professional work experience entries ordered reverse-chronologically.
 */
export const experiences = [
  {
    id: "vibe-copilot",
    title: "Full Stack Developer",
    company: "Vibe Copilot",
    logo: vibeCopilotLogo,
    logoVariant: "dark",
    date: "July 2026 – Present",
    points: [
      "Developing enterprise SaaS platforms including Konstruct using React.js, JavaScript, Python, and Django REST Framework with multi-tenant architecture, RBAC, and Maker/Checker/Manager/Admin approval workflows.",
      "Building and enhancing modules across Safety Management, Permit to Work, Quality Control, Non-Conformance Reports (NCR), Project Management, and Scheduling.",
      "Designing interactive dashboards with charts, drill-down analytics, and real-time project-level insights.",
      "Developing Konstruct Real Estate Tracker with document management for PDF, Word, Excel, and Microsoft Project (.mpp) files to convert uploaded project schedules into structured tasks and subtasks.",
      "Optimizing REST APIs, database queries, pagination, and frontend loading performance for large enterprise datasets while delivering responsive UIs.",
    ],
  },
  {
    id: "la-esfera",
    title: "Software Trainee",
    company: "LA Esfera Multiservices LLP",
    logo: laEsferaLogo,
    logoVariant: "light",
    date: "Dec 2025 – Mar 2026",
    points: [
      "Designed and implemented workflow automation solutions using AutomationEdge (Process Studio)",
      "Developed automation scripts using Java Selenium for testing web-based applications",
      "Contributed to AI products — Voice Transcription & Speech-to-Text systems using OLLAMA models",
      "Built Python backend services for transcription processing and REST APIs",
      "Developed responsive frontend components using React.js",
      "Managed and queried relational data using PostgreSQL",
      "Collaborated in an agile team to design, test, and deploy scalable applications",
    ],
    certificate: {
      label: "📜 View Automation Edge Foundation Certificate ↗",
      url: automationEdgeCert,
    },
  },
];

