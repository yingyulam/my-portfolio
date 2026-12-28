import type { Flow } from "@/components/FlowDiagram"
import type { Stage } from "@/components/ProgressTracker"

export const personalInfo = {
  name: "Yingyu Lin",
  title: "Software Developer · MSCS Student",
  nickname: "Rain",
  email: "yingyu.rain.lin@gmail.com",
  github: "https://github.com/yingyulam/",
  linkedin: "https://www.linkedin.com/in/yingyulin1/",
  location: "Vancouver, BC",
  school: "Northeastern University",
  degree: "MSCS",
  seeking: "Seeking junior and entry-level Software Developer opportunities in 2027.",
  intro:
    "With an interdisciplinary background in computer science and biotechnology research, I enjoy building practical software, solving problems, and exploring how technology can make everyday tasks easier. Outside of coding, I enjoy creative projects, discovering new places whenever I get the chance, and finding ways to contribute to my community.",
}

// ----- About page -----

// About page intro. Each string is one paragraph.
export const aboutBio: string[] = [
  "My background spans both science and software development. I earned a thesis-based MS in Plant Sciences at the University of Alberta, and then worked as a research associate at a biotech company.",
  "I then returned to school to pursue an MS in Computer Science at Northeastern University. During my software developer co-op at Kardium, I designed and built a JavaFX application that helps teams explore clinician interaction data from medical device procedures. Today, I’m focused on building practical software and looking for junior and entry-level software developer opportunities in 2027.",
]

// About page story sections, shown under the intro. Each string is one paragraph.
export const aboutStory: { title: string; paragraphs: string[] }[] = [
  {
    title: "My journey into computer science",
    paragraphs: [
      "My interest in computer science started unexpectedly, during a molecular biology course that introduced me to bioinformatics. I didn’t think much of it at the time, but the curiosity resurfaced during a career break, when I began exploring computer science through online courses. I discovered how much I enjoyed solving problems, and eventually decided to make a career change into tech.",
      "Looking back, I’m grateful for how this path unfolded. Years ago, I wouldn’t have imagined I’d be pursuing a career in software development today. I’m also grateful for my years as a full-time parent, when my family relocated several times and I had the chance to spend precious time with my little one.",
    ],
  },
  {
    title: "What I enjoy about building software",
    paragraphs: [
      "I enjoy the full process of turning a problem into a working solution: understanding the problem, exploring different approaches, designing a solution, writing the code, and finally seeing the finished product come to life.",
      "What excites me most is building software that serves a purpose, solves real problems, and makes people’s lives or work a little easier.",
    ],
  },
  {
    title: "Beyond the code",
    paragraphs: [
      "Outside of work and school, I’m a mom of two who enjoys clay handbuilding, exploring cultural events, and spending time outdoors with my family. I also love travelling, although trips take a little more planning with young children!",
      "Community involvement has been part of my life since my undergraduate days. Today, I volunteer at my daughter’s school, including helping with its weekly hot lunch program. After volunteering for a month, I noticed how much time volunteers spent identifying lunch orders for absent students and coordinating the distribution of those meals. I came up with the idea of streamlining this process with software and started developing a solution. It’s been really encouraging to see how much the PAC community appreciates the idea and how helpful they think it could be.",
    ],
  },
]

// ----- Highlights (Home page) -----
// Articles and features about me. Each one is a card that opens the link in a new tab.

export type Highlight = {
  title: string
  /** Who published it, e.g. "Northeastern University Vancouver" */
  source: string
  /** e.g. "Dec 11, 2026" */
  date: string
  href: string
  summary: string
  /** Optional short quote of mine from the article */
  quote?: string
}

export const highlights: Highlight[] = [
  {
    title: "Co-op Chronicles: Students Share Their Journeys in Industry",
    source: "Northeastern University Vancouver",
    date: "Dec 11, 2026",
    href: "https://vancouver.northeastern.edu/co-op-chronicles-dec-2026/",
    summary:
      "Featured in the December edition of Co-op Chronicles, sharing my experience as a Software Developer Co-op on Kardium’s Medical Device Software UI Team.",
    quote: "I discovered that communication was one of my strengths, something my supervisor pointed out more than once.",
  },
]

// ----- Beyond Code page -----

export type Photo = {
  /** Stored in public/beyond-code/… */
  src: string
  /** Describes the photo for screen readers */
  alt: string
  /** Short line shown under the photo (optional) */
  caption?: string
  /** The image's pixel size */
  width: number
  height: number
}

/** Clay handbuilding gallery. Photos appear in this order. */
export const clayGallery: { title: string; intro: string; photos: Photo[] } = {
  title: "Clay handbuilding",
  intro: "A few of my handbuilt clay pieces.",
  photos: [
    {
      src: "/beyond-code/clay/flower-pot.jpg",
      alt: "A yellow footed pot with a large pink flower and a green leaf on the front.",
      caption: "Flower pot",
      width: 768,
      height: 1024,
    },
    {
      src: "/beyond-code/clay/monster.jpg",
      alt: "A pale blue clay monster with white horns, a toothy grin, and a cream belly patch, standing on a turntable.",
      caption: "Hygge Monster",
      width: 768,
      height: 1024,
    },
    {
      src: "/beyond-code/clay/christmas-tree-light.jpg",
      alt: "A white glazed clay Christmas tree light with a yellow star on top, cut-out windows, and a small green gift beside its brown trunk.",
      caption: "Christmas tree light",
      width: 360,
      height: 480,
    },
    {
      src: "/beyond-code/clay/cat-mug.jpg",
      alt: "A purple handbuilt mug held up outdoors, with a small orange cat and a stacked blue, green, and yellow shape set into a hollow in its side.",
      caption: "A cup of all sorts",
      width: 768,
      height: 1024,
    },
    {
      src: "/beyond-code/clay/bunnies.jpg",
      alt: "Three glazed clay bunnies sitting in a row: a white one, a brown one, and a white one wearing a carrot necklace.",
      caption: "Blob bunnies with co-workers",
      width: 1024,
      height: 768,
    },
    {
      src: "/beyond-code/clay/ghosts.jpg",
      alt: "Two clay ghosts on a turntable: a white ghost with a pumpkin on its head, and a yellow ghost wearing a pink witch hat.",
      caption: "Pumpkin and witch-hat ghosts",
      width: 480,
      height: 360,
    },
    {
      src: "/beyond-code/clay/hedgehog-mug.jpg",
      alt: "A speckled white hedgehog mug with a brown rim and handle, little arms and feet on the front.",
      caption: "Hedgehog mug",
      width: 480,
      height: 360,
    },
    {
      src: "/beyond-code/clay/bunny-cup.jpg",
      alt: "A handbuilt pen holder held in a hand, glazed light blue outside and white with blue polka dots inside, with a small grey bunny with pink ears perched on the rim.",
      caption: "Polka-dot pen holder with a bunny",
      width: 768,
      height: 1024,
    },
  ],
}

export const outdoorsGallery: { title: string; intro: string; photos: Photo[] } = {
  title: "Outdoors with family",
  intro: "Snowy days in the mountains with my family.",
  photos: [
    {
      src: "/beyond-code/outdoors/grouse-mountain-evening.jpg",
      alt: "Snow-covered evergreens at night on Grouse Mountain, with the city lights of Vancouver spread out below.",
      caption: "Grouse Mountain at night",
      width: 1024,
      height: 768,
    },
    {
      src: "/beyond-code/outdoors/snowshoeing.jpg",
      alt: "A small child in a blue jacket snowshoeing along a snowy forest trail, seen from behind.",
      caption: "Snowshoeing",
      width: 768,
      height: 1024,
    },
    {
      src: "/beyond-code/outdoors/grouse-mountain-light.jpg",
      alt: "A snowy clearing at dusk with pink-lit trees, a small cabin, and glowing rings of light hanging among the trees.",
      caption: "Grouse Mountain lights",
      width: 480,
      height: 360,
    },
  ],
}

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "JavaScript", "Python", "SQL", "HTML/CSS", "C", "MATLAB", "R"] },
  {
    group: "Frameworks, libraries & AI",
    items: ["React", "Node.js", "Express", "JavaFX", "Flask", "D3.js", "pandas", "LangGraph", "RAG", "OpenAI APIs"],
  },
  {
    group: "Testing, CI/CD & tools",
    items: ["JUnit", "Mockito", "TestFX", "Gradle", "TeamCity", "Git", "GitHub", "Bitbucket", "Claude Code"],
  },
  {
    group: "Databases & cloud",
    items: ["PostgreSQL", "SQLite", "MongoDB Atlas", "Supabase", "Render", "Vercel", "Cloudinary"],
  },
]

export type TimelineEntry = {
  title: string
  /** Organization, or a short descriptor */
  org?: string
  place?: string
  period: string
  highlights?: string[]
  /** Shown as a highlighted "Research topic" line under the organization */
  topic?: string
  /** Optional link: a page on this site (e.g. /projects/…) or a full https:// URL (opens in a new tab) */
  link?: { href: string; label: string }
  /** e.g. "In progress": shown as a small badge next to the title */
  status?: string
  /** Give this entry slightly more visual emphasis */
  featured?: boolean
}

export const experience: TimelineEntry[] = [
  {
    title: "Software Developer Co-op",
    org: "Kardium Inc.",
    place: "Burnaby, BC",
    period: "Sep 2025 – May 2026",
    highlights: [
      "Designed and developed a JavaFX application to query, filter, and export user interaction data across multiple clinical procedures (10,000+ events each), enabling UX design improvements and software debugging.",
      "Cut procedure data loading from 10+ minutes to a few seconds with a Java loader for raw logs and cached JSON.",
      "Introduced the team’s first automated UI testing with TestFX and wrote a JUnit/Mockito suite covering every class, extending test coverage from application logic to the interface.",
      "Enabled company-wide access to UI interaction data by extending a legacy MATLAB–Java system (300+ data types) with UI event extraction and an extensible JSON output.",
      "Ensured a smooth handoff by documenting 4 teams’ requirements, outlining the project’s architecture and data flow, and presenting the tool to technical and non-technical audiences.",
      "Resolved a JavaFX packaging limitation, enabling standalone Windows executables with a reusable approach.",
    ],
    link: { href: "/projects/kardium-ux-analytics", label: "View project" },
  },
  {
    title: "Career break",
    org: "Full-time parenting",
    period: "Jan 2019 – Aug 2021",
  },
  {
    title: "Research Associate",
    org: "Micropoint Bioscience Inc.",
    place: "Santa Clara, CA",
    period: "Jan 2017 – Dec 2018",
    highlights: [
      "Improved reagent production efficiency 5-fold by co-developing a new protein purification method.",
      "Supported reagent quality control and R&D decisions through blood sample testing and data analysis.",
    ],
  },
]

// Reverse chronological order (most recent first).
export const research: TimelineEntry[] = [
  {
    title: "Master’s Capstone Research",
    org: "Northeastern University",
    period: "Sep 2026 – Dec 2026",
    topic: "Robust Personalization in Python Learning",
    highlights: [
      "Cut the correlation between model confidence and model error by more than half (0.122 → 0.057) by designing a Beta-based confidence measure for the KT-IDEM knowledge tracing model.",
      "Trained and evaluated KT-IDEM on data from 215 students across 44 Python problems, benchmarking it against a teammate’s SSKT model.",
      "Designed the shared learner-state interface that lets both models run interchangeably in experiments and in the team’s Python learning platform.",
    ],
    link: { href: "/projects/robust-personalization-python-learning", label: "View project" },
  },
  {
    title: "Master’s Thesis Research",
    org: "University of Alberta",
    period: "2013 – 2016",
    topic: "Plant Patatin-like Phospholipases and Hydroxy Fatty Acids",
    highlights: [
      "Analyzed fatty acid profiles of 1,000+ transgenic seed samples using GC-MS and TLC, calculating means and standard deviations and testing statistical significance with two-tailed t-tests in Excel.",
      "Identified a gene associated with an average 17% reduction in hydroxy fatty acid content by screening six candidate genes across 20 transgenic lines each.",
      "Published two peer-reviewed papers, including a first-author featured article in Plant Molecular Biology, and presented research at three national and international conferences.",
    ],
    link: {
      href: "https://link.springer.com/article/10.1007/s11103-019-00915-w",
      label: "Selected publication: Plant Molecular Biology – Featured Research Article",
    },
  },
]

export const volunteer: TimelineEntry[] = [
  {
    title: "Volunteer Software Developer",
    org: "Local public elementary school – Parent Advisory Council (PAC)",
    period: "Nov 2026 – Present",
    status: "In progress",
    featured: true,
    highlights: [
      "Initiated a community software project to automate absence-related hot lunch order management for PAC volunteers.",
    ],
    link: { href: "/projects/pac-hot-lunch-helper", label: "View project" },
  },
  {
    title: "Parent Volunteer",
    org: "Local public elementary school",
    period: "Sep 2024 – Present",
    highlights: [
      "Volunteer at classroom and school events, including mystery reading, field trips, and the year-end carnival.",
      "Support the school’s weekly hot lunch program through PAC volunteering (since Nov 2026).",
    ],
  },
  {
    title: "Open House Volunteer",
    org: "Minoru Centre for Active Living, City of Richmond",
    period: "Sep 2022",
    highlights: ["Supported the centre’s open house event."],
  },
  {
    title: "Conference Coordinator",
    org: "11th International Symposium on Biocatalysis and Agricultural Biotechnology & 2015 Phytola Science Meeting",
    period: "Sep 2015",
    highlights: ["Coordinated two scientific conferences."],
  },
  {
    title: "Cultural Information Specialist",
    org: "Guangzhou Asian Games Organizing Committee",
    period: "Nov 2009 – Dec 2010",
    highlights: [
      "Selected from over 2,000 applicants as one of four Cultural Information Specialists in Guangzhou’s inaugural cohort of 76 pilot service station volunteers for the 16th Asian Games.",
      "Promoted Lingnan culture （岭南文化） through cultural activity planning, bilingual visitor outreach, event photography, and newsletter writing.",
    ],
  },
]

export const education: TimelineEntry[] = [
  {
    title: "MS in Computer Science",
    org: "Northeastern University",
    place: "Vancouver, BC",
    period: "Sep 2021 – Expected May 2027",
    highlights: ["GPA 4.0/4.0", "Parental leave: May 2023 – Dec 2024"],
  },
  {
    title: "MS in Plant Sciences (thesis-based)",
    org: "University of Alberta",
    place: "Edmonton, AB",
    period: "Jun 2016",
  },
]

export type ProjectCategory = "Professional" | "Academic" | "Personal" | "Hackathon" | "Community"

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
  links?: {
    github?: string
    demo?: string
    prototype?: string
    /** Any other links, shown as extra buttons, e.g. { label: "Observable notebook", href: "…" } */
    other?: { label: string; href: string }[]
  }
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
  images?: {
    src: string
    alt: string
    caption?: string
    width: number
    height: number
    /** "photo" shows the image without the browser-style frame */
    kind?: "screenshot" | "photo"
  }[]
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
  {
    slug: "robust-personalization-python-learning",
    title: "Robust Personalization in Python Learning",
    category: "Academic",
    summary:
      "A team research capstone on learner modelling and knowledge tracing, studying how learner-model errors affect personalization decisions in Python learning and how the system recovers from them.",
    period: "Sep 2026 – Dec 2026",
    role: "Student researcher, team of four",
    roleNote: "CS 7980 Research Capstone, Khoury College of Computer Sciences, Northeastern University",
    tech: ["Python", "Jupyter Notebook", "Knowledge tracing (KT-IDEM)"],
    images: [
      {
        src: "/projects/robust-personalization/poster.jpg",
        alt: "Research poster titled “Robust Personalization in Python Learning: Learner-Model Error Propagation, Confidence, and Recovery”, with sections for Motivation, Objective, Prototype Overview, Methodology, Evaluation Plan, Experimental Results, Future Work, and References.",
        caption: "Our poster at the Khoury student showcase",
        width: 1800,
        height: 1270,
        kind: "photo",
      },
    ],
    problem:
      "Personalized learning systems use learner models to estimate students’ knowledge and guide learning decisions. When these estimates are wrong, especially when the model is highly confident in a wrong estimate, students may receive inappropriate learning recommendations.",
    approach: [
      "Implemented, trained, and evaluated the KT-IDEM knowledge tracing model on the ProgFeed dataset (215 students, 44 Python programming problems), and compared it with a teammate’s SSKT model trained on the same data.",
      "Designed a Beta-based confidence representation for KT-IDEM, kept separate from mastery, with a disagreement rule that lowers confidence when observed answers contradict the model’s predictions.",
      "Designed the shared learner-state interface that lets KT-IDEM and SSKT run interchangeably in experiments and in the team’s Python learning platform.",
      "Co-developed the personalization policy that decides when learners progress.",
      "Presented the project in a poster at the Khoury student showcase and wrote the KT-IDEM sections of the research report.",
    ],
    results: [
      { value: "0.122 → 0.057", label: "Correlation between confidence and model error on held-out validation data" },
      { value: "215 students", label: "44 Python programming problems in the ProgFeed dataset" },
    ],
  },
  {
    slug: "at-home-or-adrift",
    title: "At Home or Adrift",
    category: "Academic",
    summary:
      "An interactive data story that lets users explore Canadian health survey data and draw their own insights about how location, weather, sense of belonging, age, income, and education relate to immigrants’ mental health.",
    period: "Mar – Apr 2025",
    role: "Team of two",
    roleNote: "Course project for CS 7250 Information Visualization",
    tech: ["JavaScript", "D3.js", "Observable", "React", "Vite", "Python (pandas)", "Vercel"],
    links: {
      demo: "https://mental-health-canada.vercel.app/",
      github: "https://github.com/yingyulam/mental-health",
      other: [
        { label: "Observable notebook", href: "https://observablehq.com/@learning-visualization/at-home-or-adrift" },
      ],
    },
    images: [
      {
        src: "/projects/at-home-or-adrift/choropleth.jpg",
        alt: "Choropleth map of Canada titled “Map of Canadian Self-rated Mental Health”, with dropdowns set to Immigrant and Excellent. Provinces are shaded from pale yellow to dark blue by the share of immigrants reporting excellent mental health, from about 30% to 36%.",
        caption: "Choropleth map, filtered by immigration status and mental health level",
        width: 1600,
        height: 1380,
        kind: "photo",
      },
    ],
    problem:
      "Which factors relate to immigrants’ mental health in Canada, and how do immigrants compare with non-immigrants? The survey data that could answer this is large and hard to explore. Rather than hand users one conclusion, we wanted them to explore the data and reach their own.",
    approach: [
      "Processed the Canadian Community Health Survey (130,000 respondents), climate, and map data into 10 chart-ready datasets with Python and pandas.",
      "Compared groups by percentage, since non-immigrant respondents outnumber immigrants about five to one.",
      "Built 5 of the 8 interactive D3.js charts: the choropleth map, icon arrays, scatterplot, hexbin map with click-to-pie, and grouped bar chart.",
      "Let users explore on their own with dropdown and radio filters, click-to-drill-down, and tooltips.",
      "Designed for accessibility: a colour-blind-friendly palette, a hexbin map that gives small provinces equal weight, and icon arrays that show percentages as people.",
      "Migrated the Observable notebook on my own to a React and Vite app on Vercel.",
    ],
    results: [
      { value: "130,000", label: "Survey respondents made explorable" },
      { value: "8", label: "Interactive D3.js visualizations, 5 built by me" },
      { value: "3", label: "Public data sources combined" },
      { value: "32.0% vs. 27.3%", label: "Immigrants vs. non-immigrants reporting excellent mental health" },
    ],
    outcome: [
      "Immigrants report excellent mental health more often (32.0% vs. 27.3%), the largest gap between the groups.",
      "A very strong sense of belonging appears to benefit immigrants more.",
      "Immigrants start with higher scores when young, dip in middle age, and converge with non-immigrants later in life.",
      "Contrary to our assumption, cold weather showed little link to mental health.",
    ],
  },
  {
    slug: "once-upon-a-furniture",
    title: "Once Upon A Furniture",
    category: "Academic",
    summary:
      "A full-stack marketplace for buying and selling used furniture, with photo listings, maps, search and filters, and wish lists.",
    period: "May – Aug 2022",
    role: "Team of two",
    roleNote: "Course project for CS 5610 Web Development",
    tech: [
      "React",
      "React Router",
      "React-Bootstrap",
      "axios",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Cloudinary",
      "Google OAuth",
      "Google Maps & Places",
      "Vercel",
      "Render",
    ],
    links: {
      demo: "https://furniture-frontend-weld.vercel.app/",
      other: [
        { label: "Frontend code", href: "https://github.com/yingyulam/furniture_frontend" },
        { label: "Backend code", href: "https://github.com/yingyulam/furniture_backend" },
      ],
    },
    linksNote: "The live demo may take up to a minute to load on the first visit while the server wakes up.",
    problem:
      "Used furniture is bulky and awkward to sell, so buyers need clear photos, location, and search to find pieces nearby. As a course project, the goal was to build and deploy a complete full-stack marketplace around those needs.",
    approach: [
      "Built a layered Express REST API (routes, controllers, data access) with 11 endpoints, backed by MongoDB Atlas.",
      "Added full-text search, category and condition filters, sorting, and pagination.",
      "Uploaded photos straight from the browser to Cloudinary, keeping large files off the server.",
      "Added Google sign-in, location autocomplete, and a map on each listing.",
      "Built drag-and-drop wish lists and editable seller profiles.",
      "Made data loading resilient with automatic request retries and loading states.",
    ],
    outcome: [
      "Shipped a complete, deployed full-stack app, with the React frontend on Vercel and the Express backend on Render (migrated from Heroku).",
    ],
  },
  {
    slug: "overhacked",
    title: "Overhacked!",
    category: "Hackathon",
    summary:
      "My first hackathon project: a team-built web game where players solve coding mini-games, with AI agents generating adaptive object-oriented programming questions and hints.",
    period: "Jan 2026",
    role: "Frontend developer, team of four",
    roleNote: "nwHacks 2026, my first hackathon (700+ participants)",
    tech: ["React", "Phaser.js", "Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "CrewAI", "OpenAI API"],
    links: {
      github: "https://github.com/yingyulam/overhacked",
      other: [{ label: "Devpost", href: "https://devpost.com/software/overhacked" }],
    },
    images: [
      {
        src: "/projects/overhacked/drag-and-drop.jpg",
        alt: "Overhacked! drag-and-drop mini-game in a pixel-art style: the prompt asks for a Java Rectangle class, shuffled code chunks sit on the left, a Drop here area in the middle, and a mentor character offering hints on the right.",
        caption: "The drag-and-drop mini-game I built",
        width: 1600,
        height: 1062,
      },
    ],
    sections: [
      {
        title: "The game",
        paragraphs: [
          "Players walk around a 2D hackathon room and talk to teammates to launch coding mini-games: multiple-choice questions and drag-and-drop challenges on object-oriented programming. Each correct answer fills a progress bar, and the goal is to fill it before the two-minute timer runs out.",
          "CrewAI agents, powered by OpenAI models, generate each question and its hints, adapting them to the player’s experience level and favourite programming language.",
        ],
      },
    ],
    approach: [
      "Built the user registration form, which collects each player’s experience level and favourite language so the AI agents can tailor questions.",
      "Built the drag-and-drop mini-game in React and Phaser.js, where players reorder code chunks into the correct solution.",
      "Picked up Phaser.js during the hackathon; the game engine was new to the whole team.",
    ],
    learned: [
      "Working alongside teammates on the AI side sparked my interest in agentic AI, which I went on to explore in [Travel with Tots](/projects/travel-with-tots).",
    ],
  },
]
