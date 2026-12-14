/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & CONTENT DATA (EDITABLE SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Update your personal info, social URLs, education, skills, projects,
 * unlimited certificates, and experience timeline right here.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    initials: "MR", // Shown in Loading Screen, Navbar, and Footer badges
    fullName: "moin rathod",
    handle: "@moin.dev",
    title: "Web Developer | MCA Student | Freelancer",
    statusText: "Open to Internships, Full-Time Roles & Freelance",
    heroIntro:
      "Passionate about building fast, visually refined, and scalable web applications. Combining strong computer applications foundations with modern UI engineering to turn ambitious ideas into polished digital products.",
    profileImage: "assets/photo.jpg",
    location: "Bengaluru / Remote, India",
    email: "moin.rathod.dev@example.com",
    availability: "Available for Internships & Freelance",
    statProjects: "12+ Projects",
    statDegree: "MCA Candidate",
    typingRoles: [
      "Web Developer",
      "Frontend Developer",
      "PHP Developer",
      "Creative Problem Solver"
    ]
  },

  socials: {
    linkedin: "https://linkedin.com/in/your-profile",
    github: "https://github.com/your-username",
    instagram: "https://instagram.com/your-handle",
    email: "mailto:moin.rathod.dev@example.com"
  },

  about: {
    miniStats: [
      { value: "MCA", label: "Currently Pursuing" },
      { value: "12+", label: "Web Projects" },
      { value: "11+", label: "Core Tech Stack" },
      { value: "100%", label: "Client Commitment" }
    ],
    professionalIntro:
      "I am a dedicated Master of Computer Applications (MCA) student and freelance web developer who enjoys crafting high-impact web interfaces and dependable backend systems using HTML5, CSS3, JavaScript, React JS, PHP, and MySQL.",
    careerObjective:
      "To join an innovative software engineering or product team where I can apply my full-stack web development expertise, contribute to clean and maintainable architectures, and grow into a versatile software engineer.",
    interests: [
      "Full-Stack Web Architecture",
      "Interactive UI/UX & Motion Design",
      "REST APIs & Database Optimization",
      "Open-Source Contributions",
      "Cloud Deployment & DevTools"
    ],
    goals:
      "Build production-grade SaaS and community platforms that solve real local and business problems, master scalable React + backend workflows, and mentor junior BCA/CS peers along the way.",
    personalInfo: [
      { label: "Full Name", value: "moin rathod (Editable)" },
      { label: "Academic Status", value: "MCA – Currently Pursuing" },
      { label: "Location", value: "kalol,Gujrat, India" },
      { label: "Languages", value: "English, Hindi,Gujrati" },
      { label: "Email", value: "sipaimoinkhan02@gmail.com" },
      { label: "Freelance", value: "Available for Projects" }
    ]
  },

  education: [
    {
      level: "MCA – Currently Pursuing",
      status: "In Progress",
      isCurrent: true,
      institution: "[G T U / K I M], Master of computer application",
      period: "2026 – 2028 (Expected)",
      score: "CGPA: 8.8 / 10 (Current)",
      description:
        "Specializing in Full-Stack Web Technologies, Data Structures & Algorithms, Database Management Systems, Software Engineering, and Cloud Computing.",
      highlights: ["Web Engineering", "DBMS & SQL", "Java & Python", "Cloud Systems"]
    },
    {
      level: "BCA – Completed",
      status: "Completed",
      isCurrent: false,
      institution: "[college of computer management study vadu], Affiliated to [ HNGU]",
      period: "2022 – 2025",
      score: "CGPA / Percentage: 8.6 / 10 (84.5%)",
      description:
        "Built strong fundamentals in C Programming, Object-Oriented Java, PHP & MySQL Web Development, Operating Systems, and Computer Networks.",
      highlights: ["C Programming", "PHP & MySQL", "OOP with Java", "Final Year Capstone"]
    },
    {
      level: "Class 12 Education (Higher Secondary)",
      status: "Completed",
      isCurrent: false,
      institution: "[Sanket international school]",
      period: "2020 – 2022",
      score: "Percentage: 55.4% | Stream: Science / Commerce with CS",
      description:
        "Completed senior secondary education with strong analytical focus on Mathematics, Computer Science, and logical problem solving.",
      highlights: ["Computer Science", "Mathematics", "Board: CBSE / State Board"]
    },
    {
      level: "Class 10 Education (Secondary)",
      status: "Completed",
      isCurrent: false,
      institution: "[ DR Nakadar insitute of knolage]",
      period: "2018 – 2020",
      score: "Percentage: 60.2%",
      description:
        "Developed early interest in computing, web fundamentals, and academic excellence across core STEM subjects.",
      highlights: ["Mathematics", "Science", "Board: CBSE / State Board"]
    }
  ],

  technicalSkills: {
    // Featured top circular indicators
    circular: [
      { name: "HTML5 & CSS3", level: 95, subtitle: "Semantic UI & Motion" },
      { name: "JavaScript", level: 90, subtitle: "ES6+ & DOM Engineering" },
      { name: "PHP & MySQL", level: 88, subtitle: "Server-Side & RDBMS" },
      { name: "React JS", level: 84, subtitle: "Modern Component UI" },
      { name: "Git & GitHub", level: 89, subtitle: "Version Control & CI" }
    ],
    // Complete interactive skill cards (all 11 required skills)
    items: [
      { name: "HTML5", code: "H5", category: "frontend", level: 96 },
      { name: "CSS3", code: "C3", category: "frontend", level: 94 },
      { name: "JavaScript", code: "JS", category: "frontend", level: 90 },
      { name: "React JS", code: "RE", category: "frontend", level: 84 },
      { name: "Bootstrap", code: "BS", category: "frontend", level: 90 },
      { name: "PHP", code: "PHP", category: "backend", level: 88 },
      { name: "MySQL", code: "SQL", category: "backend", level: 87 },
      { name: "Python", code: "PY", category: "languages", level: 85 },
      { name: "Java", code: "JV", category: "languages", level: 83 },
      { name: "C Programming", code: "C", category: "languages", level: 86 },
      { name: "Git and GitHub", code: "GIT", category: "languages", level: 89 }
    ]
  },

  softSkills: [
    {
      name: "Communication",
      icon: "message",
      description: "Translating complex technical trade-offs into clear updates for clients, peers, and stakeholders."
    },
    {
      name: "Teamwork",
      icon: "users",
      description: "Collaborating smoothly across Git workflows, code reviews, and agile college & freelance sprints."
    },
    {
      name: "Leadership",
      icon: "compass",
      description: "Guiding project teams from wireframing and task breakdown through final deployment."
    },
    {
      name: "Problem Solving",
      icon: "cpu",
      description: "Diagnosing UI, logic, and database bottlenecks methodically to deliver reliable fixes."
    },
    {
      name: "Time Management",
      icon: "clock",
      description: "Balancing MCA coursework, freelance deliverables, and skill upskilling with disciplined milestones."
    },
    {
      name: "Creativity",
      icon: "sparkles",
      description: "Designing memorable dark-glass interfaces, micro-interactions, and clean user flows."
    },
    {
      name: "Adaptability",
      icon: "refresh",
      description: "Switching fluidly across frontend frameworks, PHP backends, and evolving project requirements."
    },
    {
      name: "Quick Learning",
      icon: "zap",
      description: "Picking up new APIs, libraries, and engineering best practices rapidly through hands-on building."
    }
  ],

  projects: [
    {
      id: "yummy-food",
      name: "Yummy Food Delivery Website",
      badge: "Featured · Full Stack",
      category: "fullstack php",
      image: "assets/project-yummy.svg",
      description:
        "A dynamic online food ordering and delivery platform featuring interactive menu browsing, smart cart management, coupon calculation, order tracking status, and an admin dashboard for restaurant updates.",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Bootstrap"],
      liveUrl: "https://your-demo-link.example.com/yummy",
      githubUrl: "https://github.com/your-username/yummy-food-delivery"
    },
    {
      id: "event-epass",
      name: "Event Management and E-Pass System",
      badge: "QR Verification · PHP/MySQL",
      category: "fullstack php",
      image: "assets/project-eventpass.jpg",
      description:
        "End-to-end event registration and digital E-Pass generator that issues unique QR-coded entry passes, validates attendees in real time, and tracks seat capacity and check-in analytics.",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "QR API"],
      liveUrl: "https://your-demo-link.example.com/event-epass",
      githubUrl: "https://github.com/your-username/event-management-epass"
    },
    {
      id: "village-website",
      name: "Village Website",
      badge: "Civic Portal · Responsive",
      category: "frontend php",
      image: "assets/project-village.jpg",
      description:
        "A modern community information portal built for rural digital outreach — showcasing public notices, gram panchayat services directory, local heritage gallery, emergency contacts, and citizen feedback.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "MySQL"],
      liveUrl: "https://your-demo-link.example.com/village-portal",
      githubUrl: "https://github.com/your-username/smart-village-website"
    },
    {
      id: "other-projects",
      name: "Other Web Development Projects",
      badge: "React & UI Collection",
      category: "frontend fullstack",
      image: "assets/project-other.svg",
      description:
        "A curated suite of web utilities and client builds including a React Task & Study Tracker, Student Result Analytics Portal, Weather Pulse SPA, and custom responsive landing pages.",
      technologies: ["React JS", "JavaScript", "CSS3", "Python", "REST APIs", "Git"],
      liveUrl: "https://your-demo-link.example.com/projects-suite",
      githubUrl: "https://github.com/your-username?tab=repositories"
    }
  ],

  /**
   * UNLIMITED CERTIFICATES SUPPORT:
   * Simply copy any object below and append a new entry to add as many
   * certificates as you want. The grid, filters, and zoom lightbox update automatically!
   */
  certificates: [
    {
      id: "cert-webdev",
      title: "Full-Stack Web Development Specialization",
      organization: "Coursera / Meta",
      date: "August 2025",
      category: "Web Development",
      credentialId: "META-FSWD-2025-8841",
      image: "assets/cert-webdev.svg",
      verifyUrl: "https://coursera.org/verify/example-webdev"
    },
    {
      id: "certificate.jpg.pdf",
      title: "PHP & MySQL Backend Engineering",
      organization: "Udemy / TechAcademy",
      date: "May 2025",
      category: "Backend",
      credentialId: "UC-PHP-MYSQL-4920",
      image: "assets/certificate.jpg.pdf",
      verifyUrl: "file:///C:/portfoliyo/assets/certificate.jpg.pdf"
    },
    {
      id: "cert-react",
      title: "React JS & Modern Frontend Architecture",
      organization: "freeCodeCamp",
      date: "February 2025",
      category: "Frontend",
      credentialId: "FCC-REACT-2025-1190",
      image: "assets/cert-react.jpg",
      verifyUrl: "https://freecodecamp.org/certification/example-react"
    },
    {
      id: "cert-python",
      title: "Python & Data Structures Mastery",
      organization: "NPTEL / HackerRank",
      date: "November 2024",
      category: "Programming",
      credentialId: "NPTEL-PY-DSA-7732",
      image: "assets/cert-python.jpg",
      verifyUrl: "https://hackerrank.com/certificates/example-python"
    }
  ],

  experience: [
    {
      type: "Internship",
      badgeStyle: "is-live",
      role: "Web Development Intern",
      organization: "[Company / Tech Studio Name] (Editable)",
      period: "May 2025 – August 2025",
      description:
        "Built responsive frontend modules with HTML5, CSS3, JavaScript, and Bootstrap, and collaborated on PHP/MySQL REST endpoints that reduced page load latency and streamlined admin workflows.",
      tags: ["HTML5 & CSS3", "JavaScript", "PHP & MySQL", "Git Workflow"]
    },
    {
      type: "Freelancing",
      badgeStyle: "is-purple",
      role: "Freelance Full-Stack Web Developer",
      organization: "Independent Clients & Local Businesses",
      period: "2024 – Present",
      description:
        "Designed, developed, and deployed custom business websites, food ordering interfaces, and civic/community portals tailored to client branding, SEO best practices, and mobile responsiveness.",
      tags: ["UI/UX Design", "Client Delivery", "Responsive Web", "SEO"]
    },
    {
      type: "Training Program",
      badgeStyle: "",
      role: "Full-Stack Web & React JS Intensive Bootcamp",
      organization: "[Training Institute / Online Academy]",
      period: "January 2025 – March 2025",
      description:
        "Completed 180+ hours of hands-on lab work covering component-driven React JS, relational database design in MySQL, authentication security, and Git branching strategies.",
      tags: ["React JS", "MySQL Design", "API Integration", "Deployment"]
    },
    {
      type: "Achievement",
      badgeStyle: "is-purple",
      role: "Best Web Application & Hackathon Finalist",
      organization: "Inter-Collegiate Tech Fest / BCA Capstone",
      period: "2024",
      description:
        "Recognized for architecting the Event Management & E-Pass QR Verification System with an intuitive dark dashboard and rapid attendee validation flow.",
      tags: ["Top Finalist", "Team Lead", "QR E-Pass", "System Design"]
    }
  ]
};
