/* =========================================================================
   SITE CONTENT
   Everything the pages show lives here. To add a project, article or job,
   copy one of the existing entries, paste it at the top of its list and
   edit the text. No other file needs to change.
   ========================================================================= */

const SITE = {
  name: "Morgan Jason Otieno",
  shortName: "Morgan",
  role: "Full-stack Software Engineer",
  location: "Nairobi, Kenya",
  email: "morgan420jason@gmail.com",
  cv: "assets/docs/Morgan-Otieno-CV.pdf",
  socials: {
    github: "https://github.com/MorganJason420",
    linkedin: "https://www.linkedin.com/in/morganjason",
  },
};

/* -------------------------------------------------------------------------
   PROJECTS
   tag:      short label shown on the card (uppercase looks best)
   theme:    card background: "lavender" | "lime" | "ink" | "mist" | "peach"
   image:    screenshot path. Leave out to show a typographic card instead
             (fill in `graphic` for that).
   status:   the small line under the description
   featured: true = also shown on the home page (first 4 featured are used)
   ------------------------------------------------------------------------- */
const PROJECTS = [
  {
    title: "IReporter",
    tag: "CIVIC TECH",
    theme: "lavender",
    image: "Images/Projects/Ireporter.webp",
    alt: "IReporter home page with the headline Stop Corruption",
    description:
      "Report corruption and community issues, then follow each report until something is done about it.",
    status: "Live · explore the project",
    url: "https://ireporter-full-app.onrender.com/",
    featured: true,
  },
  {
    title: "PrimeRide Connect",
    tag: "MOBILITY",
    theme: "lime",
    image: "Images/Projects/PrimerideConnect.webp",
    alt: "PrimeRide Connect booking form next to an orange SUV",
    description:
      "Book rides or hire premium vehicles by distance, by the hour or at a flat rate.",
    status: "Live · explore the project",
    url: "https://primeride-connect-project.vercel.app/",
    featured: true,
  },
  {
    title: "Let's Connect",
    tag: "SOCIAL",
    theme: "ink",
    image: "Images/Projects/Letsconnect.webp",
    alt: "Let's Connect landing page with two hands reaching for each other",
    description:
      "A modern dating platform that helps people meet, match and build real connections.",
    status: "Live · explore the project",
    url: "https://let-s-connect.vercel.app/",
    featured: true,
  },
  {
    title: "Reliant Carriers",
    tag: "LOGISTICS",
    theme: "mist",
    graphic: {
      kicker: "IN THE WORKSHOP",
      line: "Moving goods.",
      em: "Building trust.",
      foot: "REAL-TIME TRACKING<br>DIGITAL ELD LOGS",
    },
    description:
      "A logistics platform for trucks, trips and cargo, with real-time tracking and digital driver logs that work from any device.",
    status: "In development · coming soon",
    url: "",
    featured: true,
  },
];

/* -------------------------------------------------------------------------
   ARTICLES
   The entries marked `sample: true` are placeholders so you can see the
   layout. They show a "Sample" badge. Replace them with your real articles
   (title, excerpt, topic, date, read time and the link to where it lives)
   and delete the `sample` line.
   ------------------------------------------------------------------------- */
const ARTICLES = [
  {
    title: "What a trucker tracking app taught me about real-time data",
    excerpt:
      "Location pings, flaky networks and drivers who need the app to just work. Notes from building live goods tracking.",
    topic: "Engineering",
    date: "2026-11-20",
    readTime: "7 min read",
    url: "#",
    sample: true,
  },
  {
    title: "From trainee to lead in a year",
    excerpt:
      "The habits that moved me from Moringa School to leading a company website rebuild.",
    topic: "Career",
    date: "2026-10-02",
    readTime: "5 min read",
    url: "#",
    sample: true,
  },
  {
    title: "Choosing tools for fit, not hype",
    excerpt:
      "How I decide between Flask and Django, or plain CSS and Tailwind, on a real client project.",
    topic: "Craft",
    date: "2026-08-14",
    readTime: "6 min read",
    url: "#",
    sample: true,
  },
  {
    title: "Replacing an estate's Excel sheet with a payments app",
    excerpt:
      "Pesapal, downloadable reports and an 80% lighter workload for the treasurer.",
    topic: "Engineering",
    date: "2026-06-30",
    readTime: "8 min read",
    url: "#",
    sample: true,
  },
  {
    title: "Calisthenics and code: the same muscle",
    excerpt:
      "Progressions, consistency and showing up on the days it's hard.",
    topic: "Life",
    date: "2026-05-11",
    readTime: "4 min read",
    url: "#",
    sample: true,
  },
];

/* -------------------------------------------------------------------------
   EXPERIENCE (newest first)
   icon: a Material Symbols name (https://fonts.google.com/icons)
   tech: devicon names (https://devicon.dev) — "label:icon-path"
   ------------------------------------------------------------------------- */
const EXPERIENCE = [
  {
    role: "Software Consultant",
    company: "Independent",
    period: "Mar 2025 – Present",
    location: "Remote · Nairobi, Kenya",
    icon: "person_raised_hand",
    points: [
      "Built the frontend of a web-based point-of-sale app, making it easier to use, better looking and more accessible for small businesses.",
      "Developed a trucker logistics platform that monitors goods in real time, improving security and trust for long-distance traders.",
      "Implemented digital ELD (Electronic Logging Device) logs that drivers can update from any device.",
      "Delivered an estate payment system with Pesapal that replaced Excel record keeping and cut the treasurer's workload by over 80%.",
    ],
    tech: ["HTML:html5/html5-original", "CSS:css3/css3-original", "JavaScript:javascript/javascript-original", "React:react/react-original", "Node.js:nodejs/nodejs-original", "Python:python/python-original", "Django:django/django-plain", "PostgreSQL:postgresql/postgresql-original", "GitHub:github/github-original"],
  },
  {
    role: "Frontend Developer",
    company: "Independent Contracts",
    period: "Aug 2025 – Jan 2026",
    location: "Hybrid · Nairobi, Kenya",
    icon: "dashboard",
    points: [
      "Worked with designers on interfaces that meet user needs and brand guidelines.",
      "Built and maintained a responsive admin dashboard with MudBlazor.",
    ],
    tech: ["Blazor:blazor/blazor-original", "C#:csharp/csharp-original", "HTML:html5/html5-original", "CSS:css3/css3-original", "Figma:figma/figma-original", "GitHub:github/github-original"],
  },
  {
    role: "Lead Software Developer",
    company: "Lobster Kreatives",
    period: "Jan 2024 – Jan 2025",
    location: "On-site · Nairobi, Kenya",
    icon: "work",
    points: [
      "Led the design and build of a new company website, improving user management and performance by 50%.",
      "Implemented secure authentication, reducing unauthorized access and protecting user data.",
      "Designed an e-commerce platform that increased online sales by 35%.",
      "Cut page load times by 3 seconds and integrated the Google Maps API for location-based services.",
    ],
    tech: ["HTML:html5/html5-original", "CSS:css3/css3-original", "Tailwind:tailwindcss/tailwindcss-original", "JavaScript:javascript/javascript-original", "Python:python/python-original", "Django:django/django-plain"],
  },
  {
    role: "Frontend Developer · Open Source",
    company: "Elewa",
    period: "Sep 2023 – Nov 2023",
    location: "On-site · Nairobi, Kenya",
    icon: "diversity_3",
    points: [
      "Helped modernize Elewa's website as part of an open-source initiative.",
      "Worked through GitHub flow: branches, pull requests, reviews and issue tracking.",
      "Shipped features and bug fixes with contributors across teams.",
    ],
    tech: ["HTML:html5/html5-original", "CSS:css3/css3-original", "JavaScript:javascript/javascript-original", "GitHub:github/github-original"],
  },
  {
    role: "Junior Software Developer (Trainee)",
    company: "Moringa School",
    period: "Feb 2023 – Aug 2023",
    location: "Hybrid · Nairobi, Kenya",
    icon: "terminal",
    points: [
      "Completed intensive full-stack training in Python (Flask), JavaScript (React) and databases.",
      "Built three complete web applications, including a news-reporting platform.",
      "Built and deployed apps with RESTful APIs, speeding up data exchange between frontend and backend.",
    ],
    tech: ["HTML:html5/html5-original", "CSS:css3/css3-original", "JavaScript:javascript/javascript-original", "React:react/react-original", "Python:python/python-original", "Flask:flask/flask-original", "PostgreSQL:postgresql/postgresql-original"],
  },
];

/* -------------------------------------------------------------------------
   TECHNOLOGIES (the scrolling strip)
   ------------------------------------------------------------------------- */
const TECH = [
  ["HTML — Frontend", "html5/html5-original"],
  ["CSS — Frontend", "css3/css3-original"],
  ["Tailwind CSS — Frontend", "tailwindcss/tailwindcss-original"],
  ["JavaScript — Frontend & Backend", "javascript/javascript-original"],
  ["React — Frontend", "react/react-original"],
  ["Node.js — Backend", "nodejs/nodejs-original"],
  ["Python — Backend", "python/python-original"],
  ["Flask — Backend framework", "flask/flask-original"],
  ["Django — Backend framework", "django/django-plain"],
  ["Django REST — APIs", "djangorest/djangorest-original"],
  ["Blazor — Frontend", "blazor/blazor-original"],
  ["PostgreSQL — Database", "postgresql/postgresql-original"],
  ["MySQL — Database", "mysql/mysql-original"],
  ["AWS — Cloud", "amazonwebservices/amazonwebservices-original"],
  ["GitHub — Version control", "github/github-original"],
  ["Figma — Design & planning", "figma/figma-original"],
];
