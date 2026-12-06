import type { PortfolioContent } from "./types";

export const portfolioContent: PortfolioContent = {
  profile: {
    name: {
      en: "Jamil Zarei",
      fa: "جمیل زارعی",
    },
    headline: {
      en: "Petroleum Engineer",
      fa: "مهندس نفت",
    },
    subheadline: {
      en: "Petroleum Engineer with field and research experience in oil and gas reservoirs, passionate about building engineering and general-purpose software using programming and AI.",
      fa: "مهندس نفت با تجربه میدانی و پژوهشی در مخازن نفت و گاز؛ علاقه‌مند به توسعه نرم‌افزارهای مهندسی و عمومی با بهره‌گیری از مهارت‌های برنامه‌نویسی و هوش مصنوعی.",
    },
    location: {
      en: "Tehran, Iran · Open to On-Site & Remote Roles",
      fa: "تهران، ایران · آماده همکاری حضوری و ریموت",
    },
    availability: {
      en: "Petroleum Engineering & AI Software Engineering",
      fa: "مهندسی نفت و AI Software Engineering",
    },
    portraitPath: "/images/jamil-portrait.jpg",
    email: "jamilzarei@gmail.com",
    phone: "09156631753",
    linkedinUrl: "https://www.linkedin.com/in/jamilzarei/",
    githubUrl: "https://github.com/JamilZarei",
  },

  about: {
    eyebrow: {
      en: "About Me",
      fa: "درباره من",
    },
    heading: {
      en: "Background & Engineering Experience",
      fa: "مسیر تحصیلی و حرفه‌ای",
    },
    paragraphs: {
      en: [
        "I am a Petroleum Engineer with an MSc from Sharif University of Technology (17.52/20) and a BSc from Petroleum University of Technology, where I graduated ranked 1st (18.35/20) and was recognized as a talent by Iran's National Elites Foundation.",
        "Across my work at Supervision on Hydrocarbon Resources and East Oil & Gas Production Company (EOGPC), I have focused on gas field production operations, well testing, nodal analysis, and water production studies in the Mozdouran reservoir using Petrel, Pipesim, Eclipse, IPM, Saphir, and StimCADE.",
      ],
      fa: [
        "مهندس نفت با مدرک کارشناسی ارشد از دانشگاه صنعتی شریف (معدل ۱۷.۵۲) و کارشناسی از دانشگاه صنعت نفت (رتبه اول با معدل ۱۸.۳۵) و برگزیده استعداد برتر بنیاد ملی نخبگان هستم.",
        "در طول فعالیت حرفه‌ای در نظارت بر منابع هیدروکربوری و شرکت بهره‌برداری نفت و گاز شرق (EOGPC)، به‌طور مستقیم روی عملیات بهره‌برداری میدان‌های گازی، چاه‌آزمایی، تحلیل گره‌ای و مطالعه تولید آب مخزن مزدوران با نرم‌افزارهای Petrel، Pipesim، Eclipse، IPM، Saphir و StimCADE کار کرده‌ام.",
      ],
    },
    learningPathHeading: {
      en: "Programming & AI Software Engineering",
      fa: "برنامه‌نویسی و AI Software Engineering",
    },
    learningPathBody: {
      en: "Alongside petroleum engineering, I build software for technical and general workflows. Starting from OpenFOAM CFD simulations and Python/VBA engineering tools, I completed the AI Software Engineering Pro Bootcamp at Starcoach and develop full-stack applications with Next.js, FastAPI, PostgreSQL, and Docker.",
      fa: "در کنار مهندسی نفت، روی توسعه نرم‌افزار برای مسائل فنی و عمومی کار می‌کنم. این مسیر را با شبیه‌سازی عددی در OpenFOAM و ساخت ابزارهای مهندسی با Python و VBA شروع کردم و پس از گذراندن دوره AI Software Engineering در استارکوچ، اپلیکیشن‌های وب و بک‌اند را با Next.js، FastAPI، PostgreSQL و Docker پیاده‌سازی می‌کنم.",
    },
  },

  milestones: [
    {
      id: "supervision-hydrocarbon",
      kind: "experience",
      title: {
        en: "Production Engineering Specialist",
        fa: "کارشناس مهندسی نفت (نظارت بر تولید)",
      },
      organization: {
        en: "Supervision on Hydrocarbon Resources",
        fa: "نظارت بر منابع هیدروکربوری",
      },
      period: {
        en: "Feb 2024 – Present",
        fa: "بهمن ۱۴۰۲ – اکنون",
      },
      location: {
        en: "Tehran, Iran · Full-time",
        fa: "تهران، ایران · تمام‌وقت",
      },
      summary: {
        en: "Evaluating hydrocarbon production performance, well integrity, and technical optimization plans across operational fields.",
        fa: "پایش و ارزیابی عملکرد تولید هیدروکربور، سلامت چاه‌ها و برنامه‌های بهینه‌سازی فنی در میدان‌های عملیاتی.",
      },
      highlights: {
        en: [
          "Technical supervision of production metrics and well performance reviews.",
          "Data analysis and reporting automation for engineering evaluations.",
        ],
        fa: [
          "نظارت فنی بر شاخص‌های تولید و بررسی عملکرد چاه‌ها.",
          "تحلیل داده و خودکارسازی گزارش‌های ارزیابی مهندسی.",
        ],
      },
      tags: ["Production Supervision", "Well Performance", "Nodal Analysis", "Data Analytics"],
    },
    {
      id: "eogpc-research",
      kind: "experience",
      title: {
        en: "Research Assistant (Elite Soldier) & Petroleum Engineer",
        fa: "دستیار پژوهشی (سرباز نخبه) و مهندس نفت",
      },
      organization: {
        en: "East Oil & Gas Production Company (EOGPC)",
        fa: "شرکت بهره‌برداری نفت و گاز شرق (EOGPC)",
      },
      period: {
        en: "Jun 2022 – Aug 2023",
        fa: "خرداد ۱۴۰۱ – مرداد ۱۴۰۲",
      },
      location: {
        en: "Mashhad & Khangiran Gas Field, Iran",
        fa: "مشهد و میدان گازی خانگیران، ایران",
      },
      summary: {
        en: "Studied water production causes, remedies, and well forecasting in the Mozdouran gas reservoir alongside field operations in Khangiran.",
        fa: "پژوهش روی علل تولید آب، راهکارهای کنترلی و پیش‌بینی چاه‌های مسئله‌دار مخزن گازی مزدوران همراه با حضور میدانی در خانگیران.",
      },
      highlights: {
        en: [
          "Reservoir and wellbore modeling using Petrel Re, Pipesim, IPM (MBAL, PROSPER, GAP), Eclipse 100 & 300, Saphir, and StimCADE.",
          "Field participation in gas well PI flow, static/dynamic well tests, wireline setup, and production safety inspections.",
        ],
        fa: [
          "مدل‌سازی مخزن و چاه با نرم‌افزارهای Petrel Re، Pipesim، بسته IPM، Eclipse 100 & 300، Saphir و StimCADE",
          "حضور میدانی در عملیات PI چاه گازی، آزمایش‌های استاتیک و دینامیک، راه‌اندازی Wireline و بازرسی ایمنی و تولید",
        ],
      },
      tags: ["Petrel Re", "Pipesim", "Eclipse 100/300", "IPM Package", "Saphir", "StimCADE"],
    },
    {
      id: "sharif-msc",
      kind: "education",
      title: {
        en: "MSc in Petroleum Engineering",
        fa: "کارشناسی ارشد مهندسی نفت",
      },
      organization: {
        en: "Sharif University of Technology",
        fa: "دانشگاه صنعتی شریف",
      },
      period: {
        en: "2019 – 2021",
        fa: "۱۳۹۸ – ۱۴۰۰",
      },
      location: {
        en: "Tehran, Iran · GPA: 17.52 / 20",
        fa: "تهران، ایران · معدل: ۱۷.۵۲ از ۲۰",
      },
      summary: {
        en: "Thesis: Modeling of Reactive Flow in Carbonate Rocks with Continuum Approach from Pore Scale to Core Scale using OpenFOAM.",
        fa: "پایان‌نامه: مدل‌سازی جریان واکنشی در سنگ‌های کربناته با رویکرد پیوسته از مقیاس حفره تا مقیاس مغزه با OpenFOAM.",
      },
      highlights: {
        en: [
          "Continuum reactive-transport modeling from pore scale to core scale for carbonate acidizing.",
          "Applied simulations with OpenFOAM, Saphir, Pipesim, StimCADE, and IPM.",
        ],
        fa: [
          "مدل‌سازی انتقال واکنشی از مقیاس حفره تا مغزه برای شبیه‌سازی اسیدکاری کربناته.",
          "کار تخصصی با OpenFOAM، Saphir، Pipesim، StimCADE و بسته IPM.",
        ],
      },
      tags: ["OpenFOAM", "Reactive Flow", "Matrix Acidizing", "Sharif University"],
    },
    {
      id: "put-bsc",
      kind: "education",
      title: {
        en: "BSc in Petroleum Exploration Engineering (Rank 1st)",
        fa: "کارشناسی مهندسی اکتشاف نفت (رتبه اول)",
      },
      organization: {
        en: "Petroleum University of Technology (PUT)",
        fa: "دانشگاه صنعت نفت (دانشکده نفت آبادان)",
      },
      period: {
        en: "2015 – 2019",
        fa: "۱۳۹۴ – ۱۳۹۸",
      },
      location: {
        en: "Abadan, Iran · GPA: 18.35 / 20",
        fa: "آبادان، ایران · معدل: ۱۸.۳۵ از ۲۰",
      },
      summary: {
        en: "Ranked 1st among 23 petroleum engineering students; Editor in Chief of Blackgold Journal and intern at NISOC and RIPI (SCAL Lab).",
        fa: "رتبه اول در میان ۲۳ دانشجوی مهندسی نفت؛ سردبیر نشریه Blackgold و کارآموز در NISOC و آزمایشگاه SCAL پژوهشگاه صنعت نفت (RIPI).",
      },
      highlights: {
        en: [
          "Graduated with the highest GPA in class (18.35/20).",
          "Editor in Chief at Blackgold Journal (2017–2018); internships at NISOC Gachsaran & RIPI SCAL Lab.",
        ],
        fa: [
          "فارغ‌التحصیل رتبه اول ورودی با معدل ۱۸.۳۵ از ۲۰.",
          "سردبیر نشریه تخصصی Blackgold (۹۶–۹۷) و کارآموزی در شرکت نفت و گاز گچساران و واحد SCAL پژوهشگاه صنعت نفت.",
        ],
      },
      tags: ["Rank #1", "SCAL Lab", "NISOC", "Blackgold Journal"],
    },
  ],

  credentials: [
    {
      id: "national-elites",
      kind: "honor",
      title: {
        en: "Iran's National Elites Foundation Talent",
        fa: "استعداد برتر بنیاد ملی نخبگان",
      },
      issuer: {
        en: "Iran's National Elites Foundation",
        fa: "بنیاد ملی نخبگان ایران",
      },
      date: { en: "Dec 2021", fa: "آذر ۱۴۰۰" },
      detail: {
        en: "Recognized as a national talent, paired with elite research service at EOGPC.",
        fa: "برگزیده به‌عنوان استعداد برتر علمی و پژوهشی کشور همراه با دوره پژوهشی سرباز نخبه در شرکت نفت و گاز شرق",
      },
    },
    {
      id: "highest-gpa",
      kind: "honor",
      title: {
        en: "Graduated With the Highest GPA (Rank 1st)",
        fa: "فارغ‌التحصیل با بالاترین معدل (رتبه اول)",
      },
      issuer: {
        en: "Petroleum University of Technology",
        fa: "دانشگاه صنعت نفت",
      },
      date: { en: "Sep 2019", fa: "شهریور ۱۳۹۸" },
      detail: {
        en: "18.35 / 20 — 1st place among petroleum engineering graduating class at Abadan Faculty.",
        fa: "معدل ۱۸.۳۵ از ۲۰ — نفر اول ورودی مهندسی نفت دانشکده نفت آبادان.",
      },
    },
    {
      id: "starcoach-ai",
      kind: "certification",
      title: {
        en: "AI Software Engineering Pro Bootcamp",
        fa: "دوره تخصصی AI Software Engineering",
      },
      issuer: { en: "Starcoach", fa: "استارکوچ (Starcoach)" },
      date: { en: "Nov 2026", fa: "آبان ۱۴۰۵" },
      detail: {
        en: "Product Design, Next.js, FastAPI, MongoDB, Git, Docker & Application Deployment.",
        fa: "طراحی محصول، Next.js، FastAPI، MongoDB، Git، Docker و استقرار اپلیکیشن.",
      },
      url: "https://starcoach.ir/certificate/STC20274332",
    },
    {
      id: "iran-oil-job-2",
      kind: "certification",
      title: {
        en: "Production Engineering & Operations (Parts 1 & 2)",
        fa: "مهندسی و عملیات بهره‌برداری نفت (بخش ۱ و ۲)",
      },
      issuer: { en: "Iran Oil Job", fa: "Iran Oil Job" },
      date: { en: "Oct – Dec 2025", fa: "مهر تا آذر ۱۴۰۴" },
      detail: {
        en: "PLT, Matrix Acidizing, Well Testing, Coiled Tubing, Wireline, Perforation & Nodal Analysis.",
        fa: "نمودارگیری تولید (PLT)، اسیدکاری، چاه‌آزمایی، لوله مغزی سیار، Wireline، مشبک‌کاری و تحلیل گره‌ای.",
      },
      url: "https://api.iranoiljob.com/certs/01955eb7-39f3-4a2a-8db0-ce51e23563bbcert.pdf",
    },
    {
      id: "petrel-sharif",
      kind: "certification",
      title: {
        en: "Petrel Reservoir Modeling",
        fa: "مدل‌سازی مخزن با Petrel",
      },
      issuer: {
        en: "Sharif University of Technology",
        fa: "دانشگاه صنعتی شریف",
      },
      date: { en: "Dec 2023", fa: "آذر ۱۴۰۲" },
      detail: {
        en: "Static and dynamic reservoir modeling workflows in Petrel.",
        fa: "مدل‌سازی استاتیک و دینامیک مخزن با نرم‌افزار Petrel.",
      },
    },
    {
      id: "comptia-a-plus",
      kind: "certification",
      title: { en: "CompTIA A+", fa: "گواهینامه CompTIA A+" },
      issuer: { en: "TOSINSO", fa: "توسینسو (TOSINSO)" },
      date: { en: "Sep 2025", fa: "شهریور ۱۴۰۴" },
      detail: {
        en: "IT infrastructure, hardware, operating systems, and troubleshooting fundamentals.",
        fa: "مبانی سخت‌افزار، سیستم‌عامل‌ها، شبکه و عیب‌یابی سیستم‌های کامپیوتری.",
      },
    },
    {
      id: "powerbi-desktop",
      kind: "certification",
      title: {
        en: "Power BI Desktop",
        fa: "Power BI Desktop",
      },
      issuer: {
        en: "LinkedIn Learning",
        fa: "LinkedIn Learning",
      },
      date: { en: "Nov 2023", fa: "آبان ۱۴۰۲" },
      detail: {
        en: "Power Query transformations, interactive dashboards, filters, and visual reporting.",
        fa: "آماده‌سازی داده با Power Query، طراحی داشبورد تعاملی و گزارش‌سازی تحلیلی.",
      },
      url: "https://www.linkedin.com/learning/certificates/108b7d5faa02586ba1ef6c498c82cf20f5123edfe728db00543521d8db4b53c8/",
    },
    {
      id: "excel-vba",
      kind: "certification",
      title: {
        en: "Excel VBA & Applied Excel",
        fa: "Excel VBA و اکسل کاربردی",
      },
      issuer: {
        en: "LinkedIn Learning & Maktabkhooneh",
        fa: "LinkedIn Learning و مکتب‌خونه",
      },
      date: { en: "Nov 2023", fa: "آبان ۱۴۰۲" },
      detail: {
        en: "VBA macros, PowerPivot, engineering spreadsheets, and automation workflows.",
        fa: "ماکرونویسی VBA، PowerPivot، مدل‌سازی مهندسی در اکسل و خودکارسازی محاسبات.",
      },
      url: "https://maktabkhooneh.org/certificates/MK-GP3HGJ/",
    },
  ],

  skillGroups: [
    {
      id: "petroleum-production",
      title: {
        en: "Petroleum Engineering & Operations",
        fa: "مهندسی نفت و عملیات میدانی",
      },
      subtitle: {
        en: "Well performance, field diagnostics, and stimulation operations",
        fa: "ارزیابی عملکرد چاه، عیب‌یابی میدانی و عملیات انگیزش",
      },
      accent: "gold",
      skills: [
        { name: "Production Engineering", featured: true },
        { name: "Nodal Analysis", featured: true },
        { name: "Matrix Acidizing", featured: true },
        { name: "Production Logging Tool (PLT)", featured: true },
        { name: "Well Testing" },
        { name: "Water Production Control" },
        { name: "Coiled Tubing" },
        { name: "Wireline Operations" },
        { name: "Perforation & SCAL" },
      ],
    },
    {
      id: "simulation-data",
      title: {
        en: "Reservoir Simulation & Analytics",
        fa: "شبیه‌سازی مخزن و تحلیل داده",
      },
      subtitle: {
        en: "Industry modeling suites, CFD solvers, and reporting tools",
        fa: "نرم‌افزارهای شبیه‌سازی مخزن، مدل‌سازی جریان و تحلیل داده",
      },
      accent: "cyan",
      skills: [
        { name: "Petrel Re", featured: true },
        { name: "Pipesim", featured: true },
        { name: "Eclipse 100 & 300", featured: true },
        { name: "IPM (MBAL, PROSPER, GAP)", featured: true },
        { name: "Saphir" },
        { name: "StimCADE" },
        { name: "OpenFOAM (CFD)" },
        { name: "Power BI & Power Query" },
        { name: "Data Visualization" },
      ],
    },
    {
      id: "software-ai",
      title: {
        en: "AI Software Engineering & Python",
        fa: "AI Software Engineering و Python",
      },
      subtitle: {
        en: "Engineering automation, backend APIs, and full-stack web apps",
        fa: "خودکارسازی محاسبات مهندسی، توسعه وب و سرویس‌های سمت سرور",
      },
      accent: "indigo",
      skills: [
        { name: "Python (NumPy, Pandas, scikit-learn)", featured: true },
        { name: "AI Software Engineering", featured: true },
        { name: "Next.js & TypeScript", featured: true },
        { name: "FastAPI & PostgreSQL", featured: true },
        { name: "Excel VBA & xlwings" },
        { name: "Prisma & MongoDB" },
        { name: "Docker & Git" },
        { name: "Tailwind CSS" },
        { name: "REST API Design" },
      ],
    },
  ],

  projects: [
    {
      id: "flash-calculation-python-vba",
      category: "engineering-software",
      featured: true,
      title: {
        en: "Python–VBA Flash Calculation Software",
        fa: "نرم‌افزار محاسبات Flash با Python و VBA",
      },
      tagline: {
        en: "Excel GUI coupled with Python thermodynamic libraries (xlwings & Thermo)",
        fa: "رابط کاربری اکسل متصل به موتور محاسبات ترمودینامیکی پایتون (xlwings و Thermo)",
      },
      period: { en: "Dec 2023", fa: "آذر ۱۴۰۲" },
      role: {
        en: "Creator & Petroleum Software Developer",
        fa: "طراح و توسعه‌دهنده نرم‌افزار مهندسی",
      },
      summary: {
        en: "Combines Excel's practical engineering interface with Python's thermodynamic calculation libraries to run multi-component hydrocarbon flash calculations accurately and quickly.",
        fa: "ترکیب رابط کاربری آشنای اکسل با توان محاسباتی کتابخانه‌های ترمودینامیکی پایتون برای انجام دقیق و سریع محاسبات Flash چندجزئی هیدروکربوری.",
      },
      highlights: {
        en: [
          "Coupled Python (xlwings, Thermo) with VBA macros for smooth engineering input and output.",
          "Published in the Minilessons-Minicodes #3 series along with a 14-page technical presentation.",
        ],
        fa: [
          "اتصال مستقیم Python (xlwings و Thermo) به ماکروهای VBA برای ورود و نمایش سریع داده‌ها.",
          "منتشرشده در مجموعه Minilessons-Minicodes #3 همراه با جزوه فنی ۱۴ صفحه‌ای.",
        ],
      },
      techStack: ["Python", "xlwings", "Thermo", "Excel VBA", "Thermodynamics"],
      links: [
        {
          kind: "github",
          label: { en: "Source Code", fa: "سورس کد گیت‌هاب" },
          url: "https://github.com/JamilZarei/MiniLessons_MiniCodes-No.3",
        },
      ],
      accent: "cyan",
    },
    {
      id: "carbonate-acidizing-simulator",
      category: "engineering-software",
      featured: true,
      title: {
        en: "Multi-Layer Carbonate Acidizing Simulator",
        fa: "شبیه‌ساز اسیدکاری کربناته چندلایه",
      },
      tagline: {
        en: "Desktop GUI simulator for multi-zone carbonate matrix acidizing design",
        fa: "نرم‌افزار دسکتاپ با رابط گرافیکی برای طراحی اسیدکاری ماتریسی چندلایه",
      },
      period: { en: "Nov 2023", fa: "آبان ۱۴۰۲" },
      role: {
        en: "Creator & Simulation Developer",
        fa: "طراح و توسعه‌دهنده شبیه‌ساز",
      },
      summary: {
        en: "A custom VBA GUI engineering tool modeling acid placement and skin evolution across multi-layer carbonate formations, accompanied by a 13-page technical slide deck.",
        fa: "ابزار مهندسی با رابط گرافیکی اختصاصی در VBA برای مدل‌سازی توزیع اسید و تغییرات پوسته در لایه‌های ناهمگن کربناته، همراه با اسلاید فنی ۱۳ صفحه‌ای.",
      },
      highlights: {
        en: [
          "Models multi-layer injection profiles and stimulation efficiency in carbonate reservoirs.",
          "Open-sourced as Minilessons-Minicodes #2 for petroleum engineers.",
        ],
        fa: [
          "مدل‌سازی پروفیل تزریق چندلایه و کارایی انگیزش در مخازن کربناته.",
          "منتشرشده به‌صورت متن‌باز در مجموعه Minilessons-Minicodes #2 برای مهندسان نفت.",
        ],
      },
      techStack: ["Excel VBA", "GUI Design", "Matrix Acidizing", "Petroleum Engineering"],
      links: [
        {
          kind: "github",
          label: { en: "Source Code", fa: "سورس کد گیت‌هاب" },
          url: "https://github.com/JamilZarei/MiniLessons_MiniCodes-No.2",
        },
      ],
      accent: "gold",
    },
    {
      id: "dfit-test-analysis",
      category: "engineering-software",
      title: {
        en: "DFIT Test Analysis Software",
        fa: "نرم‌افزار تحلیل آزمون DFIT (شکاف هیدرولیکی)",
      },
      tagline: {
        en: "Diagnostic Fracture Injection Test analysis GUI built in Excel VBA",
        fa: "نرم‌افزار گرافیکی تحلیل آزمون تشخیصی تزریق شکستگی (DFIT) در اکسل",
      },
      period: { en: "Nov 2023", fa: "آبان ۱۴۰۲" },
      role: {
        en: "Creator & Petroleum Software Developer",
        fa: "طراح و توسعه‌دهنده",
      },
      summary: {
        en: "Automates Diagnostic Fracture Injection Test (DFIT) closure-pressure and reservoir parameter interpretation through an Excel 2021 VBA interface.",
        fa: "خودکارسازی تحلیل فشار بسته‌شدن شکاف و پارامترهای مخزنی در آزمون DFIT از طریق رابط کاربری گرافیکی VBA، همراه با ارائه ۱۴ صفحه‌ای.",
      },
      highlights: {
        en: [
          "Streamlines G-function and pressure-decline diagnostics for hydraulic fracturing jobs.",
          "Open-sourced as Minilessons-Minicodes #1 with technical documentation.",
        ],
        fa: [
          "ساده‌سازی تحلیل افت فشار و تابع G در عملیات شکاف هیدرولیکی.",
          "منتشرشده به‌صورت متن‌باز در مجموعه Minilessons-Minicodes #1 همراه با مستندات.",
        ],
      },
      techStack: ["Excel VBA", "Hydraulic Fracturing", "DFIT", "Well Testing"],
      links: [
        {
          kind: "github",
          label: { en: "Source Code", fa: "سورس کد گیت‌هاب" },
          url: "https://github.com/JamilZarei/MiniLessons_MiniCodes-No.1",
        },
      ],
      accent: "gold",
    },
    {
      id: "mozdouran-water-production",
      category: "reservoir-research",
      featured: true,
      title: {
        en: "Mozdouran Gas Reservoir Water Production Study",
        fa: "مطالعه و پیش‌بینی تولید آب مخزن گازی مزدوران",
      },
      tagline: {
        en: "Industrial field research at EOGPC diagnosing water breakthrough & remedies",
        fa: "پژوهش صنعتی در شرکت نفت و گاز شرق برای عیب‌یابی و پیش‌بینی چاه‌های آب‌ده",
      },
      period: { en: "Jun 2022 – Aug 2023", fa: "خرداد ۱۴۰۱ – مرداد ۱۴۰۲" },
      role: {
        en: "Research Assistant (National Elites Program) · EOGPC",
        fa: "دستیار پژوهشی (سرباز نخبه) · شرکت نفت و گاز شرق",
      },
      summary: {
        en: "Reservoir-to-wellbore study on the Mozdouran gas reservoir identifying water production root causes, forecasting at-risk gas wells, and delivering practical field recommendations.",
        fa: "مطالعه جامع مخزن تا چاه روی میدان گازی مزدوران برای شناسایی علل تولید آب، پیش‌بینی چاه‌های مستعد آب‌دهی و ارائه راهکارهای اجرایی به شرکت بهره‌برداری نفت و گاز شرق.",
      },
      highlights: {
        en: [
          "Integrated static, dynamic, and nodal workflows across Petrel Re, Eclipse 100/300, Pipesim, IPM, Saphir, and StimCADE.",
          "Completed and delivered engineering recommendations to EOGPC in August 2023.",
        ],
        fa: [
          "یکپارچه‌سازی مدل‌های استاتیک، دینامیک و گره‌ای در Petrel Re، Eclipse، Pipesim، IPM، Saphir و StimCADE.",
          "ارائه گزارش و راهکارهای نهایی مورد تایید شرکت بهره‌برداری نفت و گاز شرق.",
        ],
      },
      techStack: ["Petrel Re", "Eclipse 100/300", "Pipesim", "IPM Package", "Saphir", "StimCADE"],
      links: [
        {
          kind: "external",
          label: { en: "LinkedIn Details", fa: "جزئیات در لینکدین" },
          url: "https://www.linkedin.com/in/jamilzarei/",
        },
      ],
      accent: "gold",
    },
    {
      id: "sharif-reactive-flow-thesis",
      category: "reservoir-research",
      title: {
        en: "Reactive Flow Modeling in Carbonate Rocks (MSc Thesis)",
        fa: "مدل‌سازی جریان واکنشی در سنگ‌های کربناته (پایان‌نامه ارشد شریف)",
      },
      tagline: {
        en: "Continuum-approach pore-to-core scale CFD simulation in OpenFOAM",
        fa: "شبیه‌سازی CFD با رویکرد پیوسته از مقیاس حفره تا مغزه در OpenFOAM",
      },
      period: { en: "2020 – 2021", fa: "۱۳۹۹ – ۱۴۰۰" },
      role: {
        en: "MSc Researcher · Sharif University of Technology",
        fa: "پژوهشگر کارشناسی ارشد · دانشگاه صنعتی شریف",
      },
      summary: {
        en: "Developed a continuum reactive-transport model connecting pore-scale dissolution physics to core-scale wormhole propagation in carbonate rocks during acidizing.",
        fa: "توسعه مدل انتقال واکنشی پیوسته برای پیوند فیزیک انحلال در مقیاس حفره به رشد کرم‌چاله (Wormhole) در مقیاس مغزه در سنگ‌های کربناته هنگام اسیدکاری.",
      },
      highlights: {
        en: [
          "Implemented numerical simulations in OpenFOAM across multiple acid injection regimes.",
          "Completed as part of MSc degree (GPA 17.52/20) at Sharif University of Technology.",
        ],
        fa: [
          "پیاده‌سازی شبیه‌سازی‌های عددی در OpenFOAM برای رژیم‌های مختلف تزریق اسید.",
          "بخشی از دوره کارشناسی ارشد دانشگاه صنعتی شریف با معدل کل ۱۷.۵۲.",
        ],
      },
      techStack: ["OpenFOAM", "CFD", "Reactive Transport", "Carbonate Acidizing", "Python"],
      links: [
        {
          kind: "external",
          label: { en: "Academic Profile", fa: "پروفایل دانشگاهی" },
          url: "https://www.linkedin.com/in/jamilzarei/",
        },
      ],
      accent: "cyan",
    },
    {
      id: "ham-madar-crm",
      category: "ai-web",
      featured: true,
      title: {
        en: "Ham-Madar CRM",
        fa: "هم‌مدار (Ham-Madar CRM)",
      },
      tagline: {
        en: "Persian RTL CRM with sales pipeline automation built with Next.js & Prisma",
        fa: "سیستم مدیریت ارتباط با مشتری (CRM) فارسی و راست‌چین با اتوماسیون فروش",
      },
      period: { en: "Nov 2026", fa: "آبان ۱۴۰۵" },
      role: {
        en: "Full-Stack Developer",
        fa: "توسعه‌دهنده فول‌استک",
      },
      summary: {
        en: "A Persian RTL Customer Relationship Management application with automated sales pipeline workflows, relational PostgreSQL schema via Prisma, and a Next.js TypeScript codebase.",
        fa: "سیستم CRM کاملاً فارسی و راست‌چین با پایپ‌لاین اتوماسیون فروش، پایگاه‌داده PostgreSQL با Prisma و معماری TypeScript روی Next.js.",
      },
      highlights: {
        en: [
          "Full-stack architecture built with Next.js App Router, TypeScript, Prisma, and PostgreSQL.",
          "Native RTL layout with structured customer and sales pipeline management.",
        ],
        fa: [
          "معماری فول‌استک با Next.js App Router، TypeScript، Prisma و PostgreSQL.",
          "طراحی بومی راست‌چین با مدیریت ساختاریافته مشتریان و مراحل فروش.",
        ],
      },
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      links: [
        {
          kind: "github",
          label: { en: "Source Code", fa: "سورس کد گیت‌هاب" },
          url: "https://github.com/JamilZarei/ham-madar-crm",
        },
      ],
      accent: "indigo",
    },
    {
      id: "kolbe-booking-platform",
      category: "ai-web",
      featured: true,
      title: {
        en: "Kolbe — Nationwide Accommodation Booking",
        fa: "کلبه — پلتفرم رزرو اقامتگاه در سراسر ایران",
      },
      tagline: {
        en: "Full-stack booking app: Next.js 16 + shadcn/ui frontend & FastAPI + PostgreSQL backend",
        fa: "پلتفرم فول‌استک رزرو اقامتگاه با Next.js 16 و بک‌اند FastAPI + PostgreSQL",
      },
      period: { en: "Nov 2026", fa: "آبان ۱۴۰۵" },
      role: {
        en: "Full-Stack Developer",
        fa: "توسعه‌دهنده فول‌استک",
      },
      summary: {
        en: "An accommodation booking web application across Iran pairing a Next.js 16 + shadcn/ui frontend with a dedicated FastAPI & PostgreSQL REST backend.",
        fa: "اپلیکیشن کامل رزرو اقامتگاه در سراسر ایران با فرانت‌اند Next.js 16 و shadcn/ui متصل به سرویس بک‌اند اختصاصی FastAPI و PostgreSQL.",
      },
      highlights: {
        en: [
          "Deployed live on Vercel alongside a separate Python FastAPI + PostgreSQL booking API repository.",
          "Responsive RTL interface built with Tailwind CSS and shadcn/ui components.",
        ],
        fa: [
          "دیپلوی‌شده روی Vercel همراه با ریپوزیتوری مجزای بک‌اند FastAPI و PostgreSQL.",
          "رابط کاربری واکنش‌گرا با Tailwind CSS و کامپوننت‌های shadcn/ui.",
        ],
      },
      techStack: ["Next.js 16", "TypeScript", "FastAPI", "PostgreSQL", "shadcn/ui", "Tailwind CSS"],
      links: [
        {
          kind: "live",
          label: { en: "Live Demo", fa: "مشاهده دمو" },
          url: "https://kolbe-ir.vercel.app",
        },
        {
          kind: "github",
          label: { en: "Frontend Repo", fa: "ریپو فرانت‌اند" },
          url: "https://github.com/JamilZarei/kolbe",
        },
        {
          kind: "backend",
          label: { en: "Backend API", fa: "ریپو بک‌اند" },
          url: "https://github.com/JamilZarei/reserve-booking-api",
        },
      ],
      accent: "cyan",
    },
    {
      id: "sarvaragh-library",
      category: "ai-web",
      title: {
        en: "Sarvaragh — Digital Book Discovery Library",
        fa: "سرورق — کتابخانه دیجیتال کشف و جستجوی کتاب",
      },
      tagline: {
        en: "Persian book search and discovery web app built with Next.js & Open Library API",
        fa: "اپلیکیشن جستجو و کشف کتاب به زبان فارسی با Next.js و Open Library API",
      },
      period: { en: "Oct 2026", fa: "مهر ۱۴۰۵" },
      role: {
        en: "Frontend Developer",
        fa: "توسعه‌دهنده فرانت‌اند",
      },
      summary: {
        en: "A Persian digital library web app for searching, browsing, and discovering books using the Open Library API with responsive Next.js rendering.",
        fa: "کتابخانه دیجیتال فارسی برای جستجو، مرور و کشف کتاب‌ها با اتصال به Open Library API و طراحی واکنش‌گرا در Next.js.",
      },
      highlights: {
        en: [
          "Real-time book search and structured metadata browsing via Open Library.",
          "Deployed live on Vercel with clean Persian typography.",
        ],
        fa: [
          "جستجوی لحظه‌ای و مرور اطلاعات کتاب‌ها از طریق Open Library.",
          "دیپلوی زنده روی Vercel با رابط کاربری خوانا و روان.",
        ],
      },
      techStack: ["Next.js", "TypeScript", "Open Library API", "Tailwind CSS"],
      links: [
        {
          kind: "live",
          label: { en: "Live Demo", fa: "مشاهده دمو" },
          url: "https://sarvaragh.vercel.app",
        },
        {
          kind: "github",
          label: { en: "Source Code", fa: "سورس کد گیت‌هاب" },
          url: "https://github.com/JamilZarei/sarvaragh",
        },
      ],
      accent: "indigo",
    },
  ],

  contactChannels: [
    {
      id: "email",
      label: { en: "Email", fa: "ایمیل" },
      value: "jamilzarei@gmail.com",
      href: "mailto:jamilzarei@gmail.com",
      copyable: true,
    },
    {
      id: "phone",
      label: { en: "Phone", fa: "تلفن تماس" },
      value: "+98 915 663 1753",
      href: "tel:+989156631753",
      copyable: true,
    },
    {
      id: "linkedin",
      label: { en: "LinkedIn", fa: "لینکدین" },
      value: "linkedin.com/in/jamilzarei",
      href: "https://www.linkedin.com/in/jamilzarei/",
    },
    {
      id: "github",
      label: { en: "GitHub", fa: "گیت‌هاب" },
      value: "github.com/JamilZarei",
      href: "https://github.com/JamilZarei",
    },
  ],
};
