/**
 * ====================================================================
 * PORTFOLIO CONFIGURATION - PRAJAPATI YASH ARUNBHAI
 * Full Stack Developer Portfolio
 * ====================================================================
 * Synchronized with candidate's official resume.
 */

const PORTFOLIO_CONFIG = {
  personal: {
    fullName: "Prajapati Yash Arunbhai",
    shortName: "Yash Prajapati",
    monogram: "YP",
    title: "Full Stack Developer",
    subtitle: "Python & Django Developer • BCA Student",
    tagline: "Building a foundation in technology. A dedicated learner ready to contribute & grow.",
    careerObjective: "BCA student and Python/Django developer who has built and deployed two full-stack web applications. Seeking an entry-level web development role to build real-world products and keep growing. Building a foundation in technology. A dedicated learner ready to contribute & grow.",
    location: "At & Po - Chandarani, Ta-Himatnagar, Dist-S.K, 383001, Gujarat, India",
    shortLocation: "Himmatnagar, Gujarat, India",
    email: "pyash7571@gmail.com",
    phone: "+91 9023433407",
    experienceLevel: "Fresher",
    nationality: "Indian",
    languages: ["English", "Hindi", "Gujarati"],
    hobbies: ["Reading", "Travelling", "Art"],
    availability: "Open to Full Stack Developer Opportunities",
    isAvailable: true,
    
    // Verified Social & Contact links
    links: {
      email: "mailto:pyash7571@gmail.com",
      phone: "tel:+919023433407",
      whatsapp: "https://wa.me/919023433407?text=Hi%20Yash,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20a%20Full%20Stack%20Developer%20opportunity.",
      github: "https://github.com/yash5681",
      githubUsername: "yash5681",
      linkedin: "https://www.linkedin.com/in/yash-prajapati-40a936351",
      resumeFile: "assets/docs/resume.pdf?v=20261222"
    },

    stats: {
      liveProjects: 2,
      sscScore: "81.00%",
      hscScore: "73.00%",
      languagesCount: 3
    },

    coreStrengths: [
      "Built and deployed 2 full-stack Django web applications live on Render",
      "Wrote automated tests to verify key features such as applications and payments",
      "Quick learner, disciplined and team-oriented"
    ]
  },

  projects: [
    {
      id: "shopnex",
      name: "SHOPNEX – E-Commerce Platform",
      shortName: "SHOPNEX",
      category: "Full Stack E-Commerce Platform",
      liveUrl: "https://shopnex-ecommerce-c8bj.onrender.com/",
      githubUrl: "https://github.com/yash5681/shopnex-ecommerce",
      image: "assets/images/shopnex-mockup.svg",
      featured: true,
      badge: "LIVE DEMO",
      status: "Production on Render",
      summary: "Django store for Fashion, Electronics, Shoes and Accessories with live AJAX search, Razorpay & COD checkout, and a custom staff Admin Dashboard.",
      description: "SHOPNEX is a full-stack Django e-commerce store for Fashion, Electronics, Shoes and Accessories with live AJAX search. It supports cart, wishlist, promo coupons, product reviews, order tracking, invoice view, Razorpay payments and Cash on Delivery, a custom staff Admin Dashboard, and 20 automated tests covering auth, cart, orders, payments and permissions.",
      techStack: [
        { name: "Python", icon: "assets/icons/tech/python.svg" },
        { name: "Django 5.2", icon: "assets/icons/tech/django.svg" },
        { name: "PostgreSQL", icon: "assets/icons/tech/postgresql.svg" },
        { name: "Bootstrap 5", icon: "assets/icons/tech/bootstrap.svg" },
        { name: "Razorpay", icon: "assets/icons/tech/razorpay.svg" },
        { name: "Render", icon: "assets/icons/tech/render.svg" }
      ],
      highlights: [
        "Django store for Fashion, Electronics, Shoes and Accessories with live AJAX search",
        "Cart, wishlist, promo coupons, product reviews, order tracking and invoice view",
        "Razorpay payments and Cash on Delivery, plus a custom staff Admin Dashboard",
        "Wrote 20 automated tests covering auth, cart, orders, payments and permissions",
        "Live production deployment on Render"
      ],
      architectureNotes: "Django 5.2 backend with PostgreSQL, Bootstrap 5 storefront, live AJAX search, Razorpay & COD checkout, custom staff Admin Dashboard, 20 automated tests, and live deployment on Render."
    },
    {
      id: "careerhub",
      name: "CareerHub – Job Portal",
      shortName: "CareerHub",
      category: "Full Stack Web Application",
      liveUrl: "https://careerhub-yash.onrender.com",
      githubUrl: "https://github.com/yash5681/CareerHub",
      image: "assets/images/careerhub-mockup.svg",
      featured: true,
      badge: "LIVE DEMO",
      status: "Production on Render",
      summary: "Full-stack job portal with separate Job Seeker, Employer and Admin dashboards, deployed live on Render.",
      description: "CareerHub is a full-stack job portal with separate Job Seeker, Employer and Admin dashboards. It includes job search with filters, resume upload and builder, application tracking, interview scheduling, Razorpay payments (test mode), messaging, and English / Hindi / Gujarati support, backed by automated tests.",
      techStack: [
        { name: "Python", icon: "assets/icons/tech/python.svg" },
        { name: "Django 5.2", icon: "assets/icons/tech/django.svg" },
        { name: "PostgreSQL", icon: "assets/icons/tech/postgresql.svg" },
        { name: "Bootstrap 5", icon: "assets/icons/tech/bootstrap.svg" },
        { name: "JavaScript", icon: "assets/icons/tech/javascript.svg" },
        { name: "Razorpay", icon: "assets/icons/tech/razorpay.svg" },
        { name: "Render", icon: "assets/icons/tech/render.svg" }
      ],
      highlights: [
        "Full-stack job portal with separate Job Seeker, Employer and Admin dashboards",
        "Job search with filters, resume upload and builder, application tracking and interview scheduling",
        "Razorpay payments (test mode), messaging and English / Hindi / Gujarati support",
        "Wrote automated tests for registration, search, applications and payment verification",
        "Live production deployment on Render"
      ],
      architectureNotes: "Django 5.2 MVT architecture with PostgreSQL, Bootstrap 5, JavaScript, Razorpay payment verification (test mode), automated test coverage, and live deployment on Render."
    }
  ],

  skills: {
    categories: [
      {
        id: "frontend",
        name: "Frontend Development",
        icon: "monitor",
        description: "Responsive layouts, intuitive UI/UX, DOM manipulation & client-side interactivity",
        skills: [
          { name: "HTML5", level: "Semantic Markup", icon: "assets/icons/tech/html5.svg" },
          { name: "CSS3", level: "Modern Flex/Grid & Responsive", icon: "assets/icons/tech/css3.svg" },
          { name: "JavaScript", level: "ES6+, DOM Scripting & Async", icon: "assets/icons/tech/javascript.svg" },
          { name: "jQuery", level: "DOM Manipulation & AJAX", icon: "assets/icons/tech/jquery.svg" },
          { name: "Bootstrap", level: "Responsive Component Grid", icon: "assets/icons/tech/bootstrap.svg" }
        ]
      },
      {
        id: "backend",
        name: "Backend & Frameworks",
        icon: "server",
        description: "Server architecture, business logic, MVT pattern & RESTful endpoints",
        skills: [
          { name: "Python", level: "Core Programming & Algorithms", icon: "assets/icons/tech/python.svg" },
          { name: "OOP", level: "Object-Oriented Programming & Classes", icon: "assets/icons/tech/oop.svg" },
          { name: "Django", level: "MVT Architecture, ORM, Auth, Forms", icon: "assets/icons/tech/django.svg" },
          { name: "REST API", level: "Endpoint Design, JSON & Integration", icon: "assets/icons/tech/restapi.svg" }
        ]
      },
      {
        id: "database",
        name: "Databases & Storage",
        icon: "database",
        description: "Relational modeling, document stores & data persistence",
        skills: [
          { name: "MySQL", level: "Relational Queries & Schema Design", icon: "assets/icons/tech/mysql.svg" },
          { name: "PostgreSQL", level: "Advanced SQL & Relational Models", icon: "assets/icons/tech/postgresql.svg" },
          { name: "MongoDB", level: "NoSQL Collections & Documents", icon: "assets/icons/tech/mongodb.svg" }
        ]
      },
      {
        id: "tools",
        name: "Tools & Deployment",
        icon: "cloud",
        description: "Version control, IDE workflow, asset management & cloud hosting",
        skills: [
          { name: "Git", level: "Version Control & Commits", icon: "assets/icons/tech/git.svg" },
          { name: "GitHub", level: "Profile: yash5681", icon: "assets/icons/tech/github.svg" },
          { name: "VS Code", level: "Primary Development Environment", icon: "assets/icons/tech/vscode.svg" },
          { name: "MS Office", level: "Productivity & Documentation", icon: "assets/icons/tech/msoffice.svg" },
          { name: "Render", level: "Live Production Cloud Deployment", icon: "assets/icons/tech/render.svg" },
          { name: "Cloudinary", level: "Cloud Media Storage & Delivery", icon: "assets/icons/tech/cloudinary.svg" }
        ]
      }
    ]
  },

  // Full Verified Education History from Resume
  education: [
    {
      degree: "B.C.A (Pursuing)",
      field: "Bachelor of Computer Applications",
      institution: "Hemchandracharya North Gujarat University, Patan",
      location: "Patan, Gujarat",
      period: "2024 – Present",
      status: "Currently Pursuing",
      highlights: [
        "Hands-on full stack project development (CareerHub & SHOPNEX)",
        "Focus: Web Development, Python, Django, Databases & Algorithms",
        "Academic & practical software engineering coursework"
      ]
    },
    {
      degree: "H.S.C (12th)",
      field: "Higher Secondary Certificate",
      institution: "GSHSEB, Gandhinagar",
      location: "Gujarat, India",
      period: "2024",
      score: "73.00%",
      status: "Completed",
      highlights: [
        "Scored 73.00% in Gujarat Secondary and Higher Secondary Education Board (GSHSEB)",
        "Strong foundation in logic, reasoning, and mathematics"
      ]
    },
    {
      degree: "S.S.C (10th)",
      field: "Secondary School Certificate",
      institution: "GSHSEB, Gandhinagar",
      location: "Gujarat, India",
      period: "2022",
      score: "81.00%",
      status: "Completed",
      highlights: [
        "Achieved 81.00% distinction score in 10th Board examinations",
        "Consistent academic excellence and disciplined approach"
      ]
    }
  ]
};

// Export to window for global access
if (typeof window !== "undefined") {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
