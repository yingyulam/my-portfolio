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
    "I'm a software developer with an interdisciplinary background in computer science and research. I enjoy building practical software, solving problems, and exploring how technology can make everyday tasks easier. Outside of coding, I enjoy creative projects, travelling with my family, and learning new things.",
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
  /** One or two sentences, shown on cards */
  summary: string
  /** Show on the Home page */
  featured?: boolean
  // More fields (year, role, tech, links, images, write-up) come in the Projects step.
}

export const projects: Project[] = [
  {
    slug: "kardium-java-analytics-tool",
    title: "Kardium – Java Analytics Tool",
    category: "Professional",
    summary:
      "Built a Java-based desktop application to help teams explore, filter, and export user interaction data, improving their ability to investigate and understand software usability.",
    featured: true,
  },
  {
    slug: "travel-with-tots",
    title: "Travel with Tots",
    category: "Personal",
    summary:
      "A personal project exploring how technology can help families plan and organize travel with young children.",
    featured: true,
  },
]
