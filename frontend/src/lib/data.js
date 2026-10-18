// Elegant placeholder content — kept intentionally restrained.
export const NAV_LINKS = [
  { label: "Work", href: "#projects", slug: "work" },
  { label: "Hackathons", href: "#hackathons", slug: "hackathons" },
  { label: "About", href: "#about", slug: "about" },
  { label: "Experience", href: "#experience", slug: "experience" },
  { label: "Contact", href: "#contact", slug: "contact" },
];

export const SKILLS = [
  "Frontend Engineering",
  "Backend Development",
  "React · Next.js",
  "API Development",
  "TypeScript",
  "Database Design",
  "Authentication",
  "Cloud Deployment",
  "Git & Collaboration",
  "Tailwind · CSS",
  "Performance",
  "Problem Solving",
];

export const PROJECTS = [
  {
    index: "01",
    title: "Fluxfolio",
    category: "FRONTEND · AWWWARDS",
    year: "2025",
    summary:
      "Interactive Awwwards-inspired website built with GSAP and Locomotive Scroll..",
    url: "https://github.com/chintu-codes/fluxfolio",
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1600&q=85",
    ratio: "4/5",
  },
  {
    index: "02",
    title: "Krishi Sahay",
    category: "Software · AI-CV",
    year: "2025",
    summary: "Developed a responsive smart farming assistant web platform.",
    url: "https://github.com/chintu-codes/krishi-sahay",
    image:
      "https://images.unsplash.com/photo-1614851099175-e5b30eb6f696?auto=format&fit=crop&w=1600&q=85",
    ratio: "4/5",
  },
  {
    index: "03",
    title: "LeetMetric",
    category: "Product · Motion",
    year: "2024",
    summary: "Engineered a dynamic LeetCode statistics dashboard",
    url: "https://github.com/chintu-codes/LeetMetrics",
    image:
      "https://images.pexels.com/photos/7505924/pexels-photo-7505924.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ratio: "16/10",
  },
];












export const HACKATHONS = [

  //sih25
  {
    index: "01",
    event: "Smart India Hackathon'25",
    role: "Frontend Developer",
    focus: "Prototyping & Production",
    note: "Krishi-Sahay : KrishiSahay is a modern smart farming platform built with React that delivers weather insights, crop guidance, disease support, and an AI-powered agri assistant to make farming decisions smarter and easier.",

    images: [
      "/assets/smart-india-hackathon-25.jpg",
    ],
    team: "Codio-Tex",
    location: "Haridwar University . Roorkee ",
    problem: "SIH1654: Smart Crop Advisory Systems And Marginal Farmers",
    stack: "React . Tailwind CSS . Vite . Firebase . Google Gemini API",
    outcome: "Software shipped and presented to the jury.",
    url: "https://github.com/chintu-codes/krishi-sahay",
  },

  //shivalik jalsetu
  {
    index: "02",
    event: "Hackathon 1.0",
    role: "Frontend Developer & Data Integration",

    note: "JAL-SETU : AI-powered IoT system for real-time environmental monitoring, early hazard detection, and proactive disaster response.",
    images: [
      "/assets/hackathon-1-0-project.jpg",
      "/assets/hackathon-1-0-system.jpg",
    ],
    team: "Codio-Tex",
    location: "Shivalik University · Dehradun",
    problem:
      "Lack of timely environmental monitoring makes early hazard detection and response difficult.",
    stack: "ESP32 . IoT . LoRaWAN . Python AI/ML . React.js . Android",
    outcome: "Enables early hazard detection and proactive disaster response.",
    url: "https://github.com/sidaimbot/JAL-SETU",
  },

  // hu pharma 1st prize
  {
    index: "03",
    event: "Biz-Tech Tech Exibition",
    
    note: "Krishi-Sahay : KrishiSahay is a modern smart farming platform built with React that delivers weather insights, crop guidance, disease support, and an AI-powered agri assistant to make farming decisions smarter and easier.",
 outcome:
      "Ranked First place in Tech Exibition",
    location: "Haridwar University, Roorkee",
    
    url: "https://github.com/chintu-codes/krishi-sahay",
  },

{
    index: "04",
    event: "Tech Wizard 2.0",
    
    note: "JAL-SETU : AI-powered IoT system for real-time environmental monitoring, early hazard detection, and proactive disaster response.",

    images: [
      "/assets/tech-wizard-jal-setu.png",
      "/assets/tech-wizard-disaster-detection.png",
    ],

    outcome:
      "Finshed in top 10 in internal round of Hackathon",
    url: "https://drive.google.com/drive/folders/1cLH6zbXYw8vUinkdnDyLvXvnW3XsGuqf?usp=sharing",
  },

  //sih 26 jal2.0
  {
    index: "05",
    event: "Smart India Hackathon'26",
    role: "Development",
    focus: "Edge Intelligence & System Architecture",
    note: "Jal Setu 2.0 : An AI-powered resilient environmental early-warning network designed for multi-hazard monitoring, combining IoT sensors, edge processing, LoRa/LoRaWAN, AI/ML, GIS intelligence, offline resilience, risk scoring, and actionable alerts.",

   

    team: "Codio-Tex",
    location: "Haridwar University . Roorkee",
    problem:
      "SIH2678: Resilient AI-powered environmental monitoring and early-warning network",
    stack:
      "ESP32 . IoT Sensors . LoRa/LoRaWAN . MQTT . AWS IoT Core . AWS Lambda . DynamoDB . S3 . Python . AI/ML . GIS . React.js",
    outcome:
      "Jal Setu V2 expanded the original disaster detection concept into a multi-hazard early-warning and response platform.",
    url: "https://docs.google.com/presentation/d/1v2nH_m7TvaecCOlf1Q-wad976QJcDJ6x/edit?usp=sharing&ouid=115901374695746129195&rtpof=true&sd=true",
  },

  //iitm janakpuri mine
  {
    index: "06",
    event: "NexHack 2.0 by NexVerse IITM '26",
    role: "FrontEnd Development",
    focus: "AI Intelligence & Mine Safety Architecture",
    note: "Mine Sentinel — AI Mine Safety Copilot. An AI-powered mine safety platform for real-time hazard detection, risk monitoring, smart ventilation, water management, and automated emergency responses.",

    team: "CodioTex",
    location: "Online",
    stack:
      "ReactJS . TypeScript . Node.js . NestJS . Python . AI/ML . ESP32 . IoT Sensors . MQTT . PostgreSQL . Docker",
    outcome:
      "Improved mine safety through early hazard detection, intelligent risk monitoring, optimized ventilation, and automated responses.",
    url: "https://drive.google.com/file/d/115T4FPiDJx8CUhXcIP2ccrVjMxwYx4_V/view?usp=sharing",
  },

  //mine senital tulas
  {
    index: "07",
    event: "Hack the Future 3.0",
    role: "Full Stack & AI/ML Developer",
    focus: "AI Intelligence & Mine Safety Architecture",
    note: "Mine Sentinel is an AI-powered mine safety platform designed for real-time hazard detection and risk monitoring, combining IoT sensors, edge computing, and AI/ML to improve worker safety, optimize ventilation, manage water levels, and enable predictive maintenance with automated alerts and responses.",

    images: ["/assets/hack-the-future-3-0.jpg"],
    team: "CodioTex",
    location: "Tulas University, Dehradun",
    
    stack:
      "ReactJS . TypeScript . Vite . Tailwind CSS . Node.js . NestJS . REST APIs . Python . LLM API . Recommendation Engine . ESP32 . IoT Sensors . MQTT . PostgreSQL . TimescaleDB . Vercel . Docker",
    outcome:
      "AI-powered mine safety platform enabling early hazard detection, real-time risk monitoring, smart ventilation and water management, predictive maintenance, and automated emergency responses for safer and more efficient mining operations.",
    url: "https://docs.google.com/presentation/d/1lueEfHLEZxJ5M_faLuSguM5GuMKcdfC2/edit?usp=sharing&ouid=116957740599271248471&rtpof=true&sd=true",
  },

  //online ey
  {
    index: "08",
    event: "EY Techathon 6.0",
    
    url: "https://github.com/chintu-codes",
  },
];

export const EXPERIENCE = [
  {
    role: "Full Stack Developer Intern",
    company: "Vefytech",
    period: "Nov 2025 – May 2026",
    location: "(Remote)",
    note: "Built React & TypeScript features, integrated Firebase (Firestore & RTDB), and implemented API and Razorpay payment integrations.",
    certificateUrl:
      "https://drive.google.com/file/d/1RwrTHkibsDo1nrC6dk96bBXz8_IP41iy/view?usp=sharing",
  },
  {
    role: "Frontend Developer | Team Lead ",
    company: "Haridwar University",
    period: "Jan 2026 — Feb 2026",
    location: "(Remote)",
    note: "Built a Lead Management System using React and PHP with lead tracking, automated follow-ups, dashboards, analytics, and API integrations while leading a student development team.",
    certificateUrl: "https://drive.google.com/",
  },
];

export const ABOUT_META = [
  { k: "based", label: "Based", value: "India " },
  { k: "focus", label: "Focus", value: "Full Stack Development" },
  { k: "since", label: "Practice", value: "Building Production Projects" },
  {
    k: "available",
    label: "Availability",
    value: "Available for Freelance & Full-Time",
  },
];

export const SOCIAL = [
  { k: "github", label: "GitHub", href: "https://github.com/chintu-codes" },
  {
    k: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/chintucodes",
  },
  {
    k: "resume",
    label: "Resume",
    href: "https://drive.google.com/file/d/1Dtp59cgSYlyhVBHzGIuIGvDtk7gWCNOl/view?usp=sharing",
  },
];
