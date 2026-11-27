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
    date: "July 2026 – November 2026",
    points: [
      "Developed enterprise SaaS platforms, including Konstruct, using React.js, JavaScript, Python, and Django REST Framework, implementing multi-tenant architecture, RBAC, and Maker/Checker/Manager/Admin approval workflows.",
      "Built and enhanced modules across Safety Management, Permit to Work, Quality Control, Non-Conformance Reports (NCR), Project Management, and Scheduling.",
      "Designed interactive dashboards featuring charts, drill-down analytics, and real-time project-level insights.",
      "Developed Konstruct Real Estate Tracker with document management capabilities for PDF, Word, Excel, and Microsoft Project (.mpp) files, converting uploaded project schedules into structured tasks and subtasks.",
      "Optimized REST APIs, database queries, pagination, and frontend loading performance for large enterprise datasets while delivering responsive user interfaces.",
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
      label: "View Automation Edge Foundation Certificate",
      url: automationEdgeCert,
    },
  },
];

