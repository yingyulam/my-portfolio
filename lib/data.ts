import type { Flow } from "@/components/FlowDiagram"
import type { Stage } from "@/components/ProgressTracker"

export const personalInfo = {
  name: "Yingyu Lin",
  title: "Software Developer · MSCS Student",
  email: "yingyulam@gmail.com",
  github: "https://github.com/yingyulam/",
  linkedin: "https://www.linkedin.com/in/yingyulin1/",
  location: "Vancouver, BC",
  school: "Northeastern University",
  degree: "MSCS",
  seeking: "Seeking junior and entry-level Software Developer opportunities in 2027.",
  intro:
    "I'm a software developer with an interdisciplinary background in computer science and biotechnology research. I enjoy building practical software, solving problems, and exploring how technology can make everyday tasks easier. Outside of coding, I enjoy creative projects, discovering new places whenever I get the chance, and finding ways to contribute to my community.",
}

export const skills = {
  languages: ["JavaScript", "TypeScript", "Python", "Java"],
  frontend: ["React", "Next.js", "HTML/CSS", "Tailwind"],
  backend: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
  tools: ["Git", "Docker", "AWS", "VS Code"]
}

export type ProjectCategory = "Professional" | "Academic" | "Personal" | "Community"

export type Project = {
  /** Used in the URL: /projects/<slug> */
  slug: string
  title: string
  category: ProjectCategory
  /** One or two sentences, shown on cards and at the top of the detail page */
  summary: string
  /** Show on the Home page */
  featured?: boolean
  /** e.g. "In progress". Shown as a badge on the card and detail page; leave out for finished projects */
  status?: string

  // ----- Detail page (all optional; sections without content are hidden) -----
  /** e.g. "Sep 2025 – May 2026" */
  period?: string
  /** e.g. "8 months" */
  duration?: string
  role?: string
  /** Extra context about your role, shown under the role */
  roleNote?: string
  tech?: string[]
  /** demo = finished live app; prototype = early, unfinished version */
  links?: { github?: string; demo?: string; prototype?: string }
  /** Shown when there are no links, e.g. "Proprietary company code" */
  linksNote?: string
  /** Free-form sections, shown first on the detail page, in order */
  sections?: { title: string; paragraphs: string[] }[]
  /** Development stages. Update each stage's status as you go: "done" | "current" | "upcoming" */
  progress?: Stage[]
  /**
   * Screenshots, stored in public/projects/<slug>/. The first is shown large under the title;
   * any others appear in a Screenshots section. width/height are the image's pixel size.
   */
  images?: { src: string; alt: string; caption?: string; width: number; height: number }[]
  problem?: string
  approach?: string[]
  /** How it works: sources → hub → output diagram (see components/FlowDiagram.tsx) */
  diagram?: Flow
  /** Headline numbers for the Results section */
  results?: { value: string; label: string }[]
  outcome?: string[]
  learned?: string[]
}

export const projects: Project[] = [
  {
    slug: "kardium-ux-analytics",
    title: "Kardium Inc. – UX Analytics App and Data Pipeline",
    category: "Professional",
    summary:
      "Built a Java desktop application that enables teams to explore, filter, and export clinician interaction data from Kardium’s Globe® Mapping and Ablation System, supporting UX improvements and software debugging.",
    featured: true,
    period: "Sep 2025 – May 2026",
    duration: "8 months",
    role: "Software Developer Co-op",
    roleNote: "Medical Device Software UI Team",
    tech: [
      "Java",
      "JavaFX",
      "MATLAB",
      "JSON",
      "Gradle (Kotlin DSL)",
      "Launch4j",
      "TeamCity CI",
      "JUnit",
      "Mockito",
      "TestFX",
      "Design Patterns",
      "PlantUML",
      "Bitbucket",
      "FogBugz (Agile)",
    ],
    linksNote: "No public links. This is proprietary company code.",
    problem:
      "Medical device software recorded user interaction data during clinical procedures, but no one could practically analyze it. Loading a single procedure took more than 10 minutes, and there was no way to query across procedures.",
    approach: [
      "Integrated UI event extraction and cached JSON output into a legacy, company-wide MATLAB–Java system with more than 300 data types, each handled differently and with no existing pattern to follow.",
      "Built a JavaFX analytics app with a loader that reads either raw logs or cached JSON, letting users query multiple procedures at once, filter by data type, and export the results as JSON for further analysis.",
      "Independently identified and designed a filtering approach based on composable Java predicates, built with the Builder pattern, so users could combine multiple filters to find exactly the events they needed.",
      "Wrote the software requirements specification (SRS) based on requirements from four teams, including UML class diagrams of the architecture and sequence diagrams showing how components interact during data loading.",
      "Introduced the team’s first automated UI tests with TestFX, extending test coverage from business logic to the interface, alongside a JUnit and Mockito suite covering every class.",
      "Solved a JavaFX packaging limitation so the app could run as a standalone Windows executable: a reusable approach the DevOps team lead considered the best option short of refactoring the entire system.",
    ],
    diagram: {
      sources: [
        { title: "Raw logs", text: "Recorded during procedures" },
        { title: "JSON cache", text: "Events extracted from raw logs and cached" },
      ],
      hub: { title: "Loader", text: "Reads either source through one interface" },
      output: { title: "Analytics UI", text: "Query, filter, and export" },
      note: "A simplified and generic overview",
    },
    results: [
      { value: "10+ min → seconds", label: "Load time per procedure" },
      { value: "3 teams", label: "Use it to query, filter, and export data" },
      { value: "10,000+", label: "Events per procedure" },
      { value: "3 demos", label: "Presented live to technical and non-technical audiences" },
    ],
    learned: [
      "Applying design patterns (MVVM, Builder, Strategy, Observer, Singleton) and good coding practices while designing and building the app.",
      "Getting up to speed on an unfamiliar system owned by another team.",
      "Debugging across team boundaries: tracing duplicate data points to a shared Java extraction step, proposing fixes to the team that owned it, and choosing the more efficient one.",
    ],
  },
  {
    slug: "pac-hot-lunch-helper",
    title: "PAC Hot Lunch Helper",
    category: "Community",
    status: "In progress",
    period: "Dec 2026 – Present",
    role: "Volunteer software developer",
    links: { prototype: "https://velvety-sawine-ec1e79.netlify.app/#en-0" },
    summary:
      "A community software project to streamline hot lunch administration for a school Parent Advisory Council (PAC).",
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "After volunteering with the PAC for about a month, I noticed inefficiencies in the manual processes for managing hot lunch orders and student absences. Having experienced these workflows firsthand, I saw an opportunity to simplify them with software and came up with the idea for this application.",
        ],
      },
      {
        title: "What it aims to do",
        paragraphs: [
          "The application aims to help PAC volunteers process uploaded lunch order spreadsheets and match student absence lists against existing orders, making it easier to identify affected orders and handle changes accurately.",
        ],
      },
      {
        title: "Working with the PAC",
        paragraphs: [
          "I am working with PAC members to understand their needs, gather requirements, and develop a solution that fits their actual workflows.",
        ],
      },
    ],
    progress: [
      { name: "Requirements Gathering", status: "done" },
      { name: "Prototyping", status: "current" },
      { name: "Design", status: "upcoming" },
      { name: "Development", status: "upcoming" },
      { name: "Testing", status: "upcoming" },
      { name: "Deployment", status: "upcoming" },
    ],
  },
  {
    slug: "travel-with-tots",
    title: "Travel with Tots",
    category: "Personal",
    summary:
      "A personal project exploring how technology can help families plan and organize travel with young children.",
    featured: true,
    period: "Jul 2026 – Present",
    role: "Solo developer",
    roleNote: "Built through the BYAI-4 program",
    tech: [
      "Python",
      "Flask",
      "JavaScript",
      "Jinja2",
      "SQLite",
      "PostgreSQL",
      "Supabase",
      "LangGraph",
      "OpenAI / OpenRouter APIs",
      "RAG",
      "ONNX Runtime",
      "Google Maps Platform",
      "OpenStreetMap / Overpass",
      "Tavily Search API",
      "Leaflet",
      "Gunicorn",
      "Render",
    ],
    links: {
      demo: "https://travel-with-tots.onrender.com/",
      github: "https://github.com/yingyulam/travel-with-tots",
    },
    // Free Render apps sleep when idle, so the first visit can take a while to load.
    linksNote: "The live demo may take up to a minute to wake up on the first visit.",
    images: [
      {
        src: "/projects/travel-with-tots/home.jpg",
        alt: "Travel with Tots home page: an illustrated airport scene of a family with a stroller behind the tagline “Stress-free itineraries for parents adventuring with children 0-5” and a Plan my day button, above three feature cards: Built around your baby, Find places nearby, and Replan on the go.",
        caption: "Home page",
        width: 1600,
        height: 857,
      },
    ],
    problem:
      "Parents of young children have to plan each day around nap windows, venue opening hours, and travel time, and often need to adjust their plans on the go. General-purpose trip planners ignore all of that.",
    approach: [
      "Built a rule-based core planner, using an LLM to interpret free-text requests and refine plans rather than generate them.",
      "Checked every edit against nap windows, opening hours, and travel time, with support for replanning on the go.",
      "Designed a single ReAct agent that routes chat requests either to source-cited RAG answers or to four guided workflows, with a safeguard that strips unsupported citations.",
      "Built a data pipeline for a venue database designed to grow, currently about 270 venues from four sources: City of Vancouver open data (including business licences), OpenStreetMap, geocoding, and Tavily web search.",
      "Kept a human in the loop: I review both LLM-drafted venue records and parent submissions as admin before they go live.",
      "Implemented nearby search that ranks venues within reach of each transport mode and falls back to live web search.",
    ],
    learned: [
      "While building with AI tools, I found that the guided workflows and the agent’s tool calling duplicated each other, so I redesigned the system around a single workflow registry.",
      "Not every problem needs AI: when a deterministic planner can do the job, it is the better choice.",
    ],
  },
]
