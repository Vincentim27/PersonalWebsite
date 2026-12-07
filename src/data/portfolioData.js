/**
 * portfolioData.js
 *
 * Centralized data store containing Vincent's verified CV details,
 * career timeline narrative, featured project (AutoBurse AI), and contact links.
 * Keeping data separate from UI components makes React code cleaner and easier to maintain.
 */

export const PROFILE_DATA = {
  brandName: 'Vincentim27',
  firstName: 'Vincent',
  fullName: 'Vincent Timothy Djaja',
  roleTitle: 'Data Scientist · Business Analyst · AI Solutions',
  location: 'Bandung, Indonesia (Remote-ready)',
  profileImage: '/profile.jpg',
  badge: 'Available for Full Stack & AI Projects',
  headline: 'Bridging Business Strategy, Data Intelligence, and Modern Web Engineering.',
  subHeadline:
    'Starting from understanding business needs as a Consultant & Digital Marketer, teaching data logic as a Data Science Instructor, to building digital solutions powered by Python, React, and AI.',
  storyQuoteTop: 'This isn’t just a timeline of roles I’ve held.',
  storyQuoteBottom: 'It’s how business, data, and engineering merged into one craft.',
  ctaPrimary: 'View Career Journey',
  ctaSecondary: 'Explore Projects',
};

export const CONTACT_DATA = {
  email: 'vincenttimothydjaja@gmail.com',
  emailHref: 'mailto:vincenttimothydjaja@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/vincent-timothy-d-91718a81/',
  githubUrl: 'https://github.com/Vincentim27',
  whatsapp: '+62 899-781-7817',
  closingTitle: 'Let’s build something meaningful together.',
  closingText:
    'Open to collaborating on AI-powered products, full-stack web applications, and data-driven business solutions. Feel free to reach out anytime.',
};

export const CHAPTER_LINKS = [
  { id: 'intro', label: 'Introduction' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'projects', label: 'Project' },
  { id: 'contact', label: 'Connect' },
];


/**
 * 4 Interactive Career Phases grounded strictly in CV_Vincent.pdf.
 * Clicking any phase highlights its key skills, company details, and verified achievements.
 */
export const CAREER_PHASES = [
  {
    id: 'phase-1',
    phaseNumber: '01',
    title: 'Business Consultant',
    period: 'Jan 2018 – Jul 2019',
    company: 'PT Bina Analisindo Semesta',
    location: 'Jakarta, Indonesia',
    roleDetail: 'Finance & Accounting Junior Consultant',
    story:
      'Solved operational problems and designed business growth strategies from the stakeholder’s perspective.',
    achievements: [
      'Prepared profit & loss, balance sheet, cash flow, and consolidation reports, presenting financial findings to the Board of Directors.',
      'Documented workflows as process flowcharts, analyzed organizational structure and job descriptions, and executed stock & cash opname across 5 clients.',
      'Extended client advisory experience at Vision Allianz (Aug 2019 – Dec 2021) as Business Executive & Partner—promoted within 1 year and named a two-time Shangrila Contest winner.',
    ],
    keySkills: ['Problem Solving', 'Business Analysis', 'Client Communication'],
  },
  {
    id: 'phase-2',
    phaseNumber: '02',
    title: 'Digital Marketing Specialist',
    period: 'Sep 2017 – Jun 2023',
    company: 'Handuk.id',
    location: 'Bandung, Indonesia',
    roleDetail: 'Digital Marketing Manager',
    story:
      'Turned strategy into metric-driven execution—learning firsthand how user behavior, funnels, and conversion determine the success of a digital product.',
    achievements: [
      'Built a conversion-focused sales funnel landing page alongside promotional videos and product photography to drive buyer acquisition.',
      'Analyzed sales performance reports to plan and allocate marketing budgets effectively across each period.',
      'Reached Tokopedia Gold reputation level (2023), achieved 105% of the annual sales target (2021), and grew Instagram to 1,000 organic followers in a single month.',
    ],
    keySkills: ['Growth Strategy', 'User Funnel', 'Data-Driven Marketing'],
  },
  {
    id: 'phase-3',
    phaseNumber: '03',
    title: 'Data Science Instructor',
    period: 'Jul 2023 – Dec 2026',
    company: 'PT Hacktivate Teknologi Indonesia (Hacktiv8)',
    location: 'Tangerang, Indonesia',
    roleDetail: 'Data Science Instructor',
    story:
      'Immersed deeply in the data and Python ecosystem while sharpening the ability to simplify complex technical concepts so others can understand them clearly.',
    achievements: [
      'Taught data science fundamentals (Python, SQL, and data analytics) to bootcamp students coming from non-programming backgrounds for 3+ years.',
      'Mentored struggling students with hands-on debugging, structured guidance, and consistent encouragement.',
      'Graded technical assignments under tight deadlines and delivered actionable feedback to accelerate student progress.',
    ],
    keySkills: ['Python', 'Machine Learning', 'Data Storytelling', 'Public Speaking'],
  },
  {
    id: 'phase-4',
    phaseNumber: '04',
    title: 'Full Stack & AI Builder',
    period: '2026 – Present',
    company: 'Independent Builder',
    location: 'Bandung, Indonesia (Remote)',
    roleDetail: 'AI Solutions & Full Stack Web Developer',
    story:
      'Combining business foundations, marketing intuition, and data expertise to build complete web applications powered by the React ecosystem and artificial intelligence.',
    achievements: [
      'Developing AI-powered business software with Python, FastAPI, Supabase (PostgreSQL, Row Level Security, Storage), and multimodal Vision-LLM APIs.',
      'Building scalable full-stack web applications and interactive user interfaces using React, Tailwind CSS, and modern JavaScript ecosystem.',
      'Translating real-world financial and operational bottlenecks into automated, audit-ready full-stack web products.',
    ],
    keySkills: ['React', 'Tailwind CSS', 'Python Backend', 'AI Integration'],
  },
];

/**
 * Featured Project Showcase (Single Project Card as requested).
 * Project name revised from EasyBurse to AutoBurse per user instructions.
 */
export const FEATURED_PROJECT = {
  title: 'AutoBurse — Expense Reimbursement Automation',
  date: 'Nov 2026',
  category: 'Full Stack & Multimodal AI',
  summary:
    'An end-to-end reimbursement automation platform that transforms raw receipt photos into structured, audit-ready accounting records.',
  highlights: [
    'Turns a receipt photo into structured, audit-ready expense data (merchant, date, line items, VAT/PB1, service charge, total, COA category) using a multimodal Vision-LLM with a strict JSON schema.',
    'Built a validation engine featuring arithmetic checks, duplicate detection (SHA-256 image hash + merchant/date/amount), and per-category spending limits to route claims to auto-approval or flagged review.',
    'Designed a decoupled REST API (FastAPI) and Supabase PostgreSQL schema with Row Level Security, audit log, and private receipt storage; approved claims export to CSV for accounting software.',
  ],
  techStack: ['Python', 'FastAPI', 'Supabase', 'Vision-LLM', 'React'],
  previewImage: '/AutoBurse.png',
  videoId: '3eiY-AqP3D8', // YouTube demo video (shows as click-to-play instead of previewImage)
  githubUrl: 'https://github.com/Vincentim27/AutoBurse',
  liveDemoUrl:
      'https://auto-burse.vercel.app/',
    liveDemoLabel: 'Live Demo',
};

/**
 * Secondary Projects for the stacked 2-column (preview + info) layout below AutoBurse AI.
 */
export const SECONDARY_PROJECTS = [
  // {
  // id: 'automated-sentiment-orchestrator',
  // title: 'SentiPulse: Automated Sentiment & Executive Insight Pipeline',
  // date: 'Dec 2026',
  // category: 'AI Engineering & Data Pipeline',
  // summary:
  //   'End-to-end weekly pipeline that collects public user feedback, classifies sentiment with a custom Keras ANN trained on labeled data, clusters negative comments into complaint themes with K-Means, and turns the results into a structured executive action plan via Gemini and Langflow. Includes a live dashboard and a stateless playground for testing any text.',
  // techStack: [
  //   'Python',
  //   'TensorFlow / Keras (ANN)',
  //   'scikit-learn (TF-IDF, K-Means)',
  //   'Gemini API',
  //   'Langflow',
  //   'Prefect',
  //   'GitHub Actions',
  //   'Supabase',
  //   'FastAPI',
  //   'React',
  //   'Vercel',
  // ],
  // previewImage: null,
  // liveDemoUrl: 'https://vercel.app', // Replace with your real demo link
  // liveDemoLabel: 'Live Dashboard',
  // githubUrl: 'https://github.com/Vincentim27/SentiPulse',
  // },

  {
    id: 'superstore-business-report',
    title: 'Superstore Business Report',
    date: 'Dec 2022',
    category: 'Business Intelligence & Analytics',
    summary:
      'Interactive Looker Studio sales dashboard tracking 2.3M in total sales, 286.4K total profit, and 37.9K units sold across 17 product types—featuring date and region filters, category and segment breakdowns, city-level profit mapping, top products by quantity, regional profit comparison, and period trends.',
    techStack: ['Statistics', 'Data Analytics', 'Looker Studio'],
    previewImage: '/Superstore.png',
    liveDemoUrl:
      'https://datastudio.google.com/reporting/2fe864d4-6dd9-46f6-8c65-9b73728dcb89/page/vDHBG',
    liveDemoLabel: 'Live Demo',
  },
];
