import type { Landing, ProjectSummary, SiteSettings } from "@/lib/cms";

export const fallbackSite: SiteSettings = {
  site_name: "Ryoko",
  tagline: "Full Stack + Security",
  description:
    "Sitio personal de Ricardo Reyes Gómez (Ryoko): proyectos full stack, seguridad y notas técnicas.",
  url: "https://temporal-portfolio-web.vercel.app",
  locale: "es-MX",
  author: {
    name: "Ricardo Reyes Gómez",
    alias: "Ryoko",
    avatar: null,
    bio: "Estudiante de ITID en UPChiapas. Full stack con enfoque en seguridad.",
    github_url: "https://github.com/RyuheiRG",
    linkedin_url: "https://www.linkedin.com/in/ryuhei-rg/",
  },
  socials: [
    { label: "GitHub", url: "https://github.com/RyuheiRG", icon: "github" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ryuhei-rg/",
      icon: "linkedin",
    },
    { label: "Email", url: "mailto:hola@ryuheirg.dev", icon: "email" },
  ],
  nav: [
    { label: "Blog", href: "/blog" },
    { label: "Proyectos", href: "/proyectos" },
    { label: "Sobre mí", href: "/sobre-mi" },
  ],
  footer: {
    note: "Construido con intención.",
    links: [
      { label: "GitHub", href: "https://github.com/RyuheiRG" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ryuhei-rg/" },
      { label: "Privacidad", href: "/privacidad" },
    ],
  },
  seo_defaults: {
    title: "Ryoko — Ricardo Reyes Gómez | Full Stack + Security",
    description:
      "Proyectos full stack, seguridad y notas técnicas de Ricardo Reyes Gómez, estudiante de ITID en UPChiapas.",
    og_image: "/og.png",
    canonical_url: null,
    noindex: false,
  },
  features: { ads_enabled: false },
};

export const fallbackLanding: Landing = {
  hero: {
    eyebrow: "Ricardo Reyes Gómez / Full Stack + Security",
    title: "Ricardo Reyes Gómez",
    alias: "Ryoko",
    statement: "Desarrollador full stack. Estudiante. Zero Trust.",
    primary_cta: { label: "Ver proyectos", href: "/proyectos" },
    secondary_cta: { label: "Leer el blog", href: "/blog" },
    portrait: null,
  },
  about: {
    title: "Sobre mí",
    body_md:
      "Soy Ricardo Reyes Gómez, estudiante de Ingeniería en Tecnologías de la Información e Innovación Digital en la Universidad Politécnica de Chiapas.",
    photo: null,
    highlights: ["Full stack", "Security first", "Clean code"],
    facts: [],
    timeline: [],
  },
  stack: [
    {
      category: "Lenguajes",
      items: [
        { name: "JavaScript", icon: "javascript" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Python", icon: "python" },
        { name: "C++", icon: "cpp" },
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css3" },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React", icon: "react" },
        { name: "Vite.js", icon: "vite" },
        { name: "Astro", icon: "astro" },
        { name: "Tailwind CSS", icon: "tailwind" },
      ],
    },
    {
      category: "Backend y datos",
      items: [
        { name: "Node.js", icon: "node" },
        { name: "Express", icon: "express" },
        { name: "MySQL", icon: "mysql" },
        { name: "Redis", icon: "redis" },
      ],
    },
    {
      category: "Seguridad y DevOps",
      items: [
        { name: "Docker", icon: "docker" },
        { name: "Nginx", icon: "nginx" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "Linux", icon: "linux" },
        { name: "Ubuntu", icon: "ubuntu" },
        { name: "Postman", icon: "postman" },
      ],
    },
    {
      category: "Herramientas",
      items: [
        { name: "Jest", icon: "jest" },
        { name: "VS Code", icon: "vscode" },
        { name: "Vercel", icon: "vercel" },
        { name: "Figma", icon: "figma" },
      ],
    },
  ],
  certifications: [
    {
      title: "Operating Systems Support",
      issuer: "Cisco",
      date: "2026-03-23",
      url: null,
    },
    {
      title: "Operating Systems Basics",
      issuer: "Cisco",
      date: "2026-02-13",
      url: null,
    },
    {
      title: "AWS Academy Graduate - Cloud Foundations",
      issuer: "Amazon Web Services Training and Certification",
      date: "2025-11-21",
      url: null,
    },
    {
      title: "Introduction to IoT",
      issuer: "Cisco",
      date: "2025-11-19",
      url: null,
    },
    {
      title: "Networking Basics",
      issuer: "Cisco",
      date: "2025-10-26",
      url: null,
    },
  ],
  contact: {
    title: "Hablemos",
    body: "¿Tienes una idea, una pregunta o una oportunidad? Escríbeme.",
    email: "hola@ryuheirg.dev",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/ryuhei-rg/",
        icon: "linkedin",
      },
      {
        label: "GitHub",
        url: "https://github.com/RyuheiRG",
        icon: "github",
      },
    ],
  },
};

export const fallbackProjects: ProjectSummary[] = [
  {
    slug: "frame-data-bayes",
    title: "frame-data-bayes",
    summary:
      "Desarrollé Frame-Data-Bayes, un motor de análisis probabilístico y clasificación estadística desarrollado bajo estándares de Clean Code y mentalidad Zero Trust. El sistema trata cada dataset como un entorno hostil: valida superficies de entrada, detecta tipos de datos de forma determinística y aplica inferencia bayesiana para predecir eventos anómalos.",
    cover: null,
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-Learn",
      "Streamlit",
      "Matplotlib",
      "Seaborn",
    ],
    year: 2026,
    featured: true,
    repo_url: "https://github.com/RyuheiRG/frame-data-bayes",
    demo_url: null,
    sort_order: 1,
    publish_status: "published",
  },
  {
    slug: "event-manager-vite",
    title: "Event-Manager-Vite",
    summary:
      "Migré una app creada con CRA a Vite. Event Manager es una aplicación para la gestión de eventos, desarrollada en React con TypeScript. Permite a los usuarios agregar, visualizar y eliminar eventos, mostrando detalles como nombre, fecha, hora y descripción del evento.",
    cover: null,
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "MUI",
      "Formik",
      "Yup",
    ],
    year: 2026,
    featured: true,
    repo_url: "https://github.com/RyuheiRG/Event-Manager-Vite",
    demo_url: null,
    sort_order: 2,
    publish_status: "published",
  },
  {
    slug: "api-rest-cyber-linkuei",
    title: "API-Rest-Cyber_LinKuei",
    summary: "Desarrollé una API Rest de los Cyber Lin Kuei.",
    cover: null,
    stack: ["Node.js", "TypeScript", "Express.js"],
    year: 2026,
    featured: true,
    repo_url: "https://github.com/RyuheiRG/API-Rest-Cyber_LinKuei",
    demo_url: null,
    sort_order: 3,
    publish_status: "published",
  },
];
