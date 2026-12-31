export const profile = {
  name: 'Shawn Ryan C. Nacario',
  location: 'Lapu-Lapu City, Cebu, Philippines',
  email: 'shawnryannacario@gmail.com',
  resumeUrl: `${import.meta.env.BASE_URL}ShawnRyan_Nacario_Resume.pdf`,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shawn-ryan-nacario-091092333' },
    { label: 'GitHub', href: 'https://github.com/AquaDarknessMegumin' },
  ],
}

export type Project = {
  slug: string
  name: string
  featured: boolean
  category: string
  stack: string
  /** Page colour and text colour while this project is on screen. */
  color: string
  ink: string
  highlight: string
  contributions: string[]
  screenshots?: { src: string; alt: string }[]
  demoUrl?: string
  repositoryUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'g-events',
    name: 'G-Events',
    featured: true,
    category: 'Event Coordination Platform',
    stack: 'Next.js, React, TypeScript, Tailwind CSS, Supabase',
    color: 'var(--color-flame)',
    ink: 'var(--color-bark)',
    highlight: 'A modern event planning and coordination web application designed to simplify booking, organizing, and managing events seamlessly.',
    contributions: [
      'Collaborated on an event platform with dynamic registration forms, TipTap rich-text editing, venue maps, and automated emails.',
      'Implemented QR code generation and in-browser scanning, with attendance tracked in Supabase.',
      'Contributed to analytics with Recharts and CSV, PDF, and Excel exports. Supported quality checks with Vitest, Cloudflare Turnstile, and Semgrep.',
    ],
    screenshots: [
      { src: `${import.meta.env.BASE_URL}g-events.webp`, alt: 'G-Events event registration and QR check-in interface' },
    ],
    demoUrl: 'https://g-events-phi.vercel.app/login?next=%2Fdashboard',
  },
  {
    slug: 'lightwork',
    name: 'Lightwork',
    featured: true,
    category: 'Gym & Fitness Mobile App',
    stack: 'React Native, Expo, TypeScript, Supabase',
    color: 'var(--color-sun)',
    ink: 'var(--color-bark)',
    highlight: 'A comprehensive workout and fitness tracking mobile application built with React Native and Expo. It features exercise logging, history tracking with an interactive calendar, and personalized progress dashboard.',
    contributions: [
      'Collaborated on a mobile fitness app built with React Native and Expo, using React Navigation and React Context.',
      'Built quick-start workouts, custom and saved routines, a daily summary, and an interactive workout calendar.',
      'Built weekly charts for duration, volume, and calories, and integrated Supabase and AsyncStorage for sessions, profiles, and workout history.',
    ],
    screenshots: [
      { src: `${import.meta.env.BASE_URL}lightwork-android.webp`, alt: 'Lightwork Android fitness tracking app interface' },
    ],
    repositoryUrl: 'https://github.com/AquaDarknessMegumin/Gym-Mobile-App',
  },
  {
    slug: 'dentease',
    name: 'DentEase',
    featured: true,
    category: 'Dental Booking App',
    stack: 'React, Vite, Material UI, Node.js, Express.js, MySQL',
    color: 'var(--color-mist)',
    ink: 'var(--color-canopy)',
    highlight: 'A dental appointment booking application that streamlines the process of scheduling and managing dental visits. Built as a final project for Application Development.',
    contributions: [
      'Collaborated on a dental appointment web app using Material UI and Yup form validation.',
      'Developed REST endpoints backed by a normalized MySQL schema and implemented authentication with JWT and bcrypt.',
      'Built patient booking and profile views, plus an admin workflow for managing appointment statuses.',
    ],
    screenshots: [
      { src: `${import.meta.env.BASE_URL}dentease.webp`, alt: 'DentEase dental appointment booking interface' },
    ],
    repositoryUrl: 'https://github.com/AquaDarknessMegumin/AppDev_FinalProj_Dentease',
  },
  {
    slug: 'portfolio-site',
    name: 'Portfolio site',
    featured: false,
    category: 'Creative Personal Portfolio',
    stack: 'React, TypeScript, Tailwind CSS, Vite, GSAP, WebGL',
    color: 'var(--color-sky)',
    ink: 'var(--color-canopy)',
    highlight: 'A premium personal portfolio website showcasing software engineering craft, clean design, and smooth animations. Optimized for fast rendering and fluid navigation.',
    contributions: [
      'Designed and built a scroll-led portfolio around one idea: a talisay leaf that falls through every section.',
      'Created custom inline SVG skill logos and hover-preview certificates linked to verified Credly badges.',
      'Implemented WebGL leaves, scroll-driven transitions, and responsive layouts with a reduced-motion version.',
    ],
    screenshots: [
      { src: `${import.meta.env.BASE_URL}portfolio.webp`, alt: 'Creative Personal Portfolio homepage screenshot' },
    ],
    demoUrl: 'https://shawnryan.vercel.app/',
  },
]

export const education = [
  { school: 'University of San Carlos', course: 'Bachelor of Science in Information Technology', dates: '2022–2027', distinction: 'Dean’s Lister' },
  { school: 'University of Cebu – Lapu-Lapu and Mandaue', course: 'Science, Technology, Engineering, and Mathematics', dates: '2020–2022', distinction: 'Graduated with Honors' },
]

export const certificates = [
  {
    name: 'Tech, AI & Career Readiness Program – Vietnam Immersion',
    issuer: 'Saigon Business School',
    date: 'May 2026',
    description: 'International immersion focused on applied AI workflows, tech industry readiness, and cross-cultural collaboration.',
    image: `${import.meta.env.BASE_URL}certificates/tech_ai_readiness_vietnam.webp`,
  },
  {
    name: 'AI Experience',
    issuer: 'Global City, Vietnam',
    date: 'May 2026',
    description: 'Hands-on AI workshop exploring modern generative AI tools, prompt engineering, and practical problem-solving.',
    image: `${import.meta.env.BASE_URL}certificates/ai_experience.webp`,
  },
  {
    name: 'CyberOps Associate',
    issuer: 'Cisco',
    date: 'October 2024',
    description: 'Covers security monitoring, threat detection, incident response, and network intrusion analysis in a SOC environment.',
    url: 'https://www.credly.com/badges/1fbfcbe8-e2a3-4915-abfc-8d8ac664a48d/public_url',
    image: `${import.meta.env.BASE_URL}certificates/CyberOpsAssoc.webp`,
  },
  {
    name: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco',
    date: 'September 2024',
    description: 'Focuses on VLANs, inter-VLAN routing, spanning tree, DHCP, and configuring secure enterprise wireless networks.',
    url: 'https://www.credly.com/badges/1ac62d18-80ef-427d-957c-de5f5bf633af/public_url',
    image: `${import.meta.env.BASE_URL}certificates/CCNASRWE__1_.webp`,
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    date: 'August 2024',
    description: 'Introduces core cybersecurity principles, common attack vectors, data protection, and defending organizational networks.',
    url: 'https://www.credly.com/badges/7523b54e-3903-4ee2-8848-60b6e66a0c67/public_url',
    image: `${import.meta.env.BASE_URL}certificates/I2CS__1_.webp`,
  },
  {
    name: 'Creative Web Design',
    issuer: 'Call Center Academy',
    date: 'December 2023',
    description: 'Covers responsive layout fundamentals, HTML5, CSS3, visual hierarchy, and user-centered web design practices.',
    image: `${import.meta.env.BASE_URL}certificates/creative_web_design.webp`,
  },
]

export const skills = [
  { name: 'Front-End & Mobile', items: ['React', 'Next.js', 'React Native', 'Expo', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Bootstrap', 'Framer Motion'] },
  { name: 'Back End & Security', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'bcrypt', 'Yup', 'Nodemailer', 'Cloudflare Turnstile'] },
  { name: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase'] },
  { name: 'Programming Languages', items: ['JavaScript', 'TypeScript', 'PHP', 'Python', 'Java', 'C', 'C#'] },
  { name: 'Tools, Testing & Platforms', items: ['Git', 'GitHub', 'GitLab', 'Vercel', 'VS Code', 'ESLint', 'Postman', 'Vitest', 'Semgrep'] },
  { name: 'AI Tools', items: ['ChatGPT', 'Gemini', 'Claude', 'Microsoft Copilot', 'Perplexity', 'DeepSeek', 'Grok'] },
]

export const experiences = [
  {
    title: 'IT Support Specialist Intern',
    company: 'MedSpecialized, Inc.',
    location: 'Cebu City, Philippines',
    dates: 'August 2026 – December 2026',
    contributions: [
      'Provided help desk support for hardware, software, Microsoft 365, printers, and connectivity while documenting support tickets.',
      'Installed and configured Windows, device drivers, and applications; upgraded RAM and storage and performed preventive maintenance.',
      'Assisted with LAN cabling, RJ45 crimping, Ethernet testing, and basic network troubleshooting.',
      'Tracked IT assets using Equipment Tracker and Google Sheets and prepared or relocated employee workstations.',
      'Explored Microsoft Azure fundamentals and how cloud services support IT operations.',
    ],
  },
]

export const focusAreas = [
  { title: 'Full-stack web and mobile', text: 'React, Next.js, TypeScript, and React Native apps built for real workflows.' },
  { title: 'APIs and data modeling', text: 'Clean REST endpoints, authentication, and relational or cloud databases.' },
  { title: 'AI-assisted workflows', text: 'Integrating modern AI tools to build smarter, faster user experiences.' },
]

export const languages = ['English', 'Filipino', 'Cebuano']

export const supportAreas = ['Help desk', 'Microsoft 365', 'Hardware upgrades', 'LAN and cabling', 'Asset tracking', 'Azure basics']
