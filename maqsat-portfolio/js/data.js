/* =====================================================================
   САЙТТЫҢ БАРЛЫҚ МӘТІНІ ОСЫ ФАЙЛДА. Тек осыны өзгертсең жеткілікті.

   Ережелер:
   1) Тырнақша " " ішіндегі мәтінді өзгерт, сыртындағы атауларға тиіспе.
   2) Тізімдегі әр элементтен кейін үтір ( , ) қой.
   3) Бос қалдырсаң ( "" ), сол батырма/сілтеме сайтта көрінбейді.
   4) Сақта (Ctrl+S) да, браузерде бетті жаңарт (F5).
   ===================================================================== */

window.SITE = {

  /* ---------- Жалпы ---------- */
  brand: "Portfolio",
  surname: "Nauanuly",      // басты бетте жоғарғы жол
  firstName: "Maksat",      // басты бетте көк жол

  /* ---------- Басты бет ---------- */
  hello: "Hello, I'm",
  role: "Software Engineering Student at AITU",
  tagline: "",   // қосымша жол керек болса, осында жаз
  // Басты беттегі қысқа "About Me"
  aboutShort: "Second-year Software Engineering student at AITU. I build web projects and databases, and right now I'm learning Next.js and Firebase.",

  /* ---------- About беті ---------- */
  aboutTitle: "About me",
  aboutText: [
    "Hi, I'm Nauanuly Maksat, a second-year Software Engineering student at Astana IT University in Astana, Kazakhstan.",
    "I got into programming through Java and databases, and I like turning an idea into something people can actually open and use. At university I study OOP, algorithms and data structures, databases, web technologies and design patterns, and I put them into practice in my own projects: CampusSwap, Trip to Japan, and a website for a nail studio.",
    "Right now I'm doing an internship at Documentolog, where I work on real product tasks, including mobile page layout. It's my first experience working on a real product, and it's teaching me how code, design and deadlines fit together in a team.",
    "Outside of code I'm interested in AI, UI/UX design, 3D, smart homes and software architecture. Anime and Japan inspire me a lot, and I'm learning Japanese from scratch."
  ],
  // Суретің болса: assets/img/ ішіне сал да, мысалы "assets/img/me.jpg" деп жаз
  photo: "",

  // Оқу және тәжірибе (жаңасын жоғарыға қос)
  journey: [
    { title: "Intern", place: "Documentolog", time: "Now", text: "Working on real product tasks, including mobile page layout." },
    { title: "Software Engineering, Bachelor", place: "Astana IT University", time: "2nd year", text: "OOP, algorithms and data structures, databases, web technologies and design patterns." }
  ],

  languages: [
    { name: "Kazakh", level: "Native" },
    { name: "Russian", level: "Fluent" },
    { name: "English", level: "B1" }
  ],

  interests: ["AI", "Web design", "UI/UX", "3D", "Smart home", "Software architecture", "Anime"],

  /* ---------- Мақсаттар (About бетіндегі "My Goals") ---------- */
  goalsTitle: "My Goals",
  goals: [
    "Get better at modern web development: Next.js, Firebase and deploying projects on Vercel",
    "Grow from a student into a developer who can finish a product from idea to launch",
    "Build projects at the intersection of AI, smart homes and good UI/UX",
    "Continue learning Japanese and take part in research or internships in Japan",
    "Get more hands-on practice and gain real experience on team projects"
  
  ],
  // тізім астындағы шағын белгілер ("What I want to learn")
  learnNext: ["Next.js", "Firebase", "Deploying on Vercel", "Software architecture"],

  /* ---------- Скиллдер ---------- */
  // Басты беттегі "Skills" карточкасы (5 дана жақсы сыяды)
  // icon: эмодзи, 1-3 әріп немесе сурет жолы ("assets/img/python.png")
  // learning: true  -> "үйреніп жүрмін" стилі
  homeSkills: [
    { name: "Python",            icon: "🐍" },
    { name: "Java",              icon: "☕" },
    { name: "SQL",               icon: "🗄️" },
    { name: "JavaScript",        icon: "JS", color: "#a66f00" },
    { name: "Learning: Next.js", icon: "N",  learning: true }
  ],

  // Skills бетіндегі толық тізім (skills.html)
  skillsTitle: "My skills",
  skillGroups: [
    { title: "Languages",   items: ["Java", "Python", "C++", "SQL", "HTML", "CSS", "JavaScript"] },
    { title: "Databases",   items: ["PostgreSQL", "pgAdmin", "ER diagrams"] },
    { title: "Tools",       items: ["Git", "GitHub", "IntelliJ IDEA", "AI tools (Claude Code)","Linux"] },
    { title: "Foundations", items: ["OOP", "Algorithms", "Data structures"] },
    { title: "Currently learning", learning: true, items: ["Next.js", "React", "Firebase"] }
  ],

  /* ---------- Проекттер ----------
     Алғашқы 4 проект басты бетте шығады.
     art:   дайын пиксель сурет: "market", "japan", "home", "nails", "sort", "airport"
     image: сурет сілтемесі ("https://...") немесе файл ("assets/img/campusswap.png").
            Сурет жүктелмесе, art суреті автоматты шығады.
     badge: суреттің бұрышындағы белгі, мысалы "Concept" ("" болса көрінбейді)
     link:  "View site" батырмасы (суретті басса да ашылады)
     code:  "GitHub" батырмасы
            "#" = әзірге бос батырма, "" = батырма көрінбейді
  */
  projects: [
    {
      title: "Trip to Japan", category: "Travel", art: "japan", badge: "",
      image: "https://static.tildacdn.com/tild3936-3138-4237-b130-366630616465/8.jpg",
      text: "A travel website about Japan, made for a Web Technologies assignment.",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "https://triptojapannn.netlify.app",
      code: "https://github.com/MaqsatCR7/FINAL-TRIP-TO-JAPAN"
    },
    {
      title: "AIDANA NAIL-MASTER", category: "Website", art: "nails", badge: "",
      image: "https://img.magnific.com/premium-psd/nails-design-mockup_23-2151411538.jpg?semt=ais_hybrid&w=740&q=80",
      text: "A website for a manicure and pedicure studio, with a booking form.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      link: "https://aidana-nail-master.netlify.app/",
      code: "https://github.com/MaqsatCR7/AIDANA-STUDIO-"
    },
    {
      title: "CampusSwap", category: "Web App", art: "market", badge: "",
      image: "https://images.unsplash.com/photo-1762512346988-045f4d5ad2b3?auto=format&fit=crop&w=1200&q=70",
      text: "A marketplace for students, with the database designed around listings and users.",
      tags: ["SQL", "ER diagrams", "Database design"],
      link: "#", code: "#"
    },
    {
      title: "AI Smart Home", category: "AI • IoT", art: "home", badge: "Concept",
      image: "https://images.unsplash.com/photo-1519558260268-cde7e03a0152?auto=format&fit=crop&w=1200&q=70",
      text: "A smart home concept that brings AI and connected devices together.",
      tags: ["AI", "IoT"],
      link: "#", code: "#"
    },
    {
      title: "Sorting & Searching System", category: "Java", art: "sort", badge: "",
      image: "https://images.unsplash.com/photo-1639507986194-48ef61205b61?auto=format&fit=crop&w=1200&q=70",
      text: "An academic project that implements sorting and searching algorithms.",
      tags: ["Java", "Algorithms", "OOP"],
      link: "#", code: "#"
    },
    {
      title: "Airport Database System", category: "Database", art: "airport", badge: "",
      image: "https://images.unsplash.com/photo-1532968682779-218bea4f06c3?auto=format&fit=crop&w=1200&q=70",
      text: "A PostgreSQL database for managing airport data.",
      tags: ["PostgreSQL", "SQL"],
      link: "#", code: "#"
    }
  ],

  /* ---------- Байланыс ---------- */
  contactTitle: "Let's talk",
  contactText: "Have an idea, a project or an internship opportunity? Send me a message.",
  // "Let's Talk" батырмасы да осы Telegram сілтемесін ашады
  telegram: "https://t.me/Q4self",
  telegramHandle: "@Q4self",
  whatsapp: "https://wa.me/77079435228",
  whatsappNumber: "+7 707 943 5228",
  email: "maksatnauan@gmail.com",
  github: "https://github.com/MaqsatCR7",   // басқа адрес болса, осында ауыстыр
  location: "Astana, Kazakhstan",
  // қосымша сілтемелер (url бос болса көрінбейді)
  socials: [
    { name: "LinkedIn",  url: "" },
    { name: "Instagram", url: "" }
  ],
  // Хабарлама тікелей поштаңа келсін десең: formspree.io сайтынан тегін форма
  // ашып, адресін осында қой. Бос болса, пошта қосымшасы ашылады.
  formEndpoint: "",

  /* ---------- Анимация мен кейіпкер ---------- */
  world: {
    wind: 1,            // желдің күші: 0 = жоқ, 1 = қалыпты, 2 = қатты
    birds: true,
    butterflies: true,
    leaves: true,
    hero: true,         // пиксель кейіпкер
    heroSays: ["Hi! 👋", "Let's build!", "Check my projects", "Yahoo!"],
    // кейіпкердің түстері
    heroColors: { hoodie: "#3a5bf0", pants: "#1d2744", hair: "#161320", skin: "#f1c39b", shoes: "#ffffff" }
  }
};
