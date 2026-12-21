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
  blog: "https://420morganjason.hashnode.dev/",
  socials: {
    github: "https://github.com/MorganJason420",
    linkedin: "https://www.linkedin.com/in/morganjason",
  },
};

/* -------------------------------------------------------------------------
   PROJECTS
   group:    "venture" (co-founded) | "collab" (collaborated websites)
             | "personal" (built on my own). Sets the section on projects.html.
   role:     my role, shown on the card (e.g. "Co-founder & CTO")
   tag:      short label shown on the card (uppercase looks best)
   theme:    card background: "lavender" | "lime" | "ink" | "mist" | "peach"
   image:    screenshot path. Leave out to show a typographic card instead
             (fill in `graphic` for that).
   imageSize:[width, height] of the screenshot (default 960 x 481)
   status:   the small line under the description
   featured: true = also shown on the home page (first 4 featured are used)
   ------------------------------------------------------------------------- */
const PROJECTS = [
  {
    title: "MarketPilot AI",
    group: "venture",
    role: "Co-founder & CTO",
    tag: "AI MARKETING PLATFORM",
    theme: "peach",
    image: "Images/Projects/MarketPilot.webp",
    imageSize: [960, 600],
    alt: "MarketPilot AI home page: The Agentic Platform for Digital Teams & Agencies",
    description:
      "The agentic marketing platform for digital teams and agencies. An AI Marketing Director plans the work across every brand and client, and the team approves anything it publishes or spends.",
    status: "Live · co-founded, I lead the technology",
    url: "https://marketpilot.io/",
    featured: true,
  },
  {
    title: "Central Bank of Kenya",
    group: "collab",
    role: "Software Engineer · Collaboration",
    tag: "CENTRAL BANKING",
    theme: "mist",
    image: "Images/Projects/CentralBankKenya.webp",
    imageSize: [960, 600],
    alt: "Central Bank of Kenya home page with exchange rates and Treasury bonds",
    description:
      "The official website of the Central Bank of Kenya: monetary policy, daily exchange rates, Treasury bills and bonds, bank supervision and statistics.",
    status: "Live · collaborated website",
    url: "https://centralbank.go.ke/",
    featured: true,
  },
  {
    title: "Communications Authority of Kenya",
    group: "collab",
    role: "Software Engineer · Collaboration",
    tag: "REGULATOR",
    theme: "lavender",
    image: "Images/Projects/CommunicationsAuthority.webp",
    imageSize: [960, 600],
    alt: "Communications Authority of Kenya home page: Building a sustainable digital society",
    description:
      "The official website of Kenya's communications regulator, covering licensing, consumer protection, regulations, tenders and media.",
    status: "Live · collaborated website",
    url: "https://ca.go.ke/",
    featured: true,
  },
  {
    title: "Garment International Foundation",
    group: "collab",
    role: "Collaboration",
    tag: "NONPROFIT",
    theme: "lime",
    image: "Images/Projects/GarmentInternational.webp",
    imageSize: [960, 600],
    alt: "Garment International Foundation home page: Restoring dignity. Transforming lives. Inspiring hope.",
    description:
      "A humanitarian organisation serving children, young people, women, families and communities across Kenya. Donations, programmes and volunteering in one place.",
    status: "Live · collaborated website",
    url: "https://garmentinternationalfoundation.com/",
    featured: true,
  },
  {
    title: "IReporter",
    group: "personal",
    tag: "CIVIC TECH",
    theme: "lavender",
    image: "Images/Projects/Ireporter.webp",
    alt: "IReporter home page with the headline Stop Corruption",
    description:
      "Report corruption and community issues, then follow each report until something is done about it.",
    status: "Live · explore the project",
    url: "https://ireporter-full-app.onrender.com/",
    featured: false,
  },
  {
    title: "PrimeRide Connect",
    group: "personal",
    tag: "MOBILITY",
    theme: "lime",
    image: "Images/Projects/PrimerideConnect.webp",
    alt: "PrimeRide Connect booking form next to an orange SUV",
    description:
      "Book rides or hire premium vehicles by distance, by the hour or at a flat rate.",
    status: "Live · explore the project",
    url: "https://primeride-connect-project.vercel.app/",
    featured: false,
  },
  {
    title: "Let's Connect",
    group: "personal",
    tag: "SOCIAL",
    theme: "ink",
    image: "Images/Projects/Letsconnect.webp",
    alt: "Let's Connect landing page with two hands reaching for each other",
    description:
      "A modern dating platform that helps people meet, match and build real connections.",
    status: "Live · explore the project",
    url: "https://let-s-connect.vercel.app/",
    featured: false,
  },
  {
    title: "Reliant Carriers",
    group: "personal",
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
    featured: false,
  },
];

/* -------------------------------------------------------------------------
   ARTICLES (from https://420morganjason.hashnode.dev/)
   To add one: copy an entry, paste it at the top and edit it.
   topic:   used by the filter buttons on the articles page
   cover:   cover image (optional). Save it in Images/Articles/
   The newest article (by date) is shown as the big featured card.
   ------------------------------------------------------------------------- */
const ARTICLES = [
  {
    title: "From Login to Live: Debugging a Django + Reflux Deployment, One Error at a Time",
    excerpt:
      "How one login button took me through Python environments, Git branches, Neon PostgreSQL, CSRF cookies and an empty production database.",
    topic: "Deployment",
    date: "2026-12-06",
    readTime: "9 min read",
    cover: "Images/Articles/django-reflux-deployment.webp",
    url: "https://420morganjason.hashnode.dev/from-login-to-live-debugging-a-django-reflux-deployment-one-error-at-a-time",
  },
  {
    title: "Leaving the Landlord: How I Moved Our App Off Lovable and Built Our Own CI/CD Pipeline",
    excerpt:
      "A plain-English guide to self-hosting with Coolify, Supabase and GitHub, with the 11 mistakes that will save you hours.",
    topic: "Deployment",
    date: "2026-11-15",
    readTime: "9 min read",
    cover: "Images/Articles/leaving-lovable-ci-cd.webp",
    url: "https://420morganjason.hashnode.dev/leaving-the-landlord-how-i-moved-our-app-off-lovable-and-built-our-own-ci-cd-pipeline",
  },
  {
    title: "The Complete Field Guide to Passing Meta App Review",
    excerpt:
      "A step-by-step guide to passing Meta App Review: screencast rules, a submission notes template, and the real reasons permissions get denied.",
    topic: "API approvals",
    date: "2026-09-06",
    readTime: "16 min read",
    cover: "Images/Articles/meta-app-review.webp",
    url: "https://420morganjason.hashnode.dev/the-complete-field-guide-to-passing-meta-app-review",
  },
  {
    title: "I Needed a Google API: Here's How I Applied and Got Approved",
    excerpt:
      "How I got Google API access approved for MarketPilot AI: the application, the review and what got it over the line.",
    topic: "API approvals",
    date: "2026-08-29",
    readTime: "6 min read",
    cover: "Images/Articles/google-api-approval.webp",
    url: "https://420morganjason.hashnode.dev/i-needed-a-google-api-here-s-how-i-applied-and-got-approved",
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
