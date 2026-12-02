import type { Locale } from "@/lib/locale";
import type { ProjectCategory, SectionId } from "./types";

export interface UiCopy {
  nav: Record<SectionId, string> & {
    switchLanguage: string;
    menuLabel: string;
    audioOn: string;
    audioOff: string;
    playAudio: string;
    muteAudio: string;
  };
  hero: {
    viewProjects: string;
    contactMe: string;
    scrollHint: string;
  };
  about: {
    timelineTitle: string;
    experienceTab: string;
    educationTab: string;
    allTab: string;
    honorsTitle: string;
    certificationsTitle: string;
    honorsLabel: string;
    certificationsLabel: string;
    verifyCredential: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    description: string;
    filterAll: string;
    categories: Record<ProjectCategory, string>;
    viewDetails: string;
    closeModal: string;
    highlightsTitle: string;
    techStackTitle: string;
    roleLabel: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    directTitle: string;
    copy: string;
    copied: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    successDelivered: string;
    successFallback: string;
    openEmailClient: string;
    errorGeneric: string;
  };
  footer: {
    rights: string;
  };
}

export const uiCopy: Record<Locale, UiCopy> = {
  en: {
    nav: {
      hero: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      switchLanguage: "فارسی",
      menuLabel: "Toggle navigation menu",
      audioOn: "Sound",
      audioOff: "Muted",
      playAudio: "Play ambient music",
      muteAudio: "Mute ambient music",
    },
    hero: {
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      scrollHint: "Scroll down",
    },
    about: {
      timelineTitle: "Experience & Education",
      allTab: "All",
      experienceTab: "Experience",
      educationTab: "Education",
      honorsTitle: "Honors & Awards",
      certificationsTitle: "Licenses & Certifications",
      honorsLabel: "Honor",
      certificationsLabel: "Certification",
      verifyCredential: "View Credential",
    },
    skills: {
      eyebrow: "Skills",
      heading: "Technical Skills & Tools",
      description:
        "Petroleum engineering workflows, reservoir simulators, Python, and software development tools used across my field and coding projects.",
    },
    projects: {
      eyebrow: "Portfolio",
      heading: "Projects",
      description:
        "Selected petroleum engineering software, reservoir research, and full-stack web applications. Select any card for full details and links.",
      filterAll: "All Projects",
      categories: {
        "engineering-software": "Engineering Software",
        "ai-web": "AI Software Engineering & Web",
        "reservoir-research": "Reservoir & Research",
      },
      viewDetails: "Project Details",
      closeModal: "Close",
      highlightsTitle: "Key Highlights",
      techStackTitle: "Technologies & Tools",
      roleLabel: "Role",
    },
    contact: {
      eyebrow: "Contact",
      heading: "Get in Touch",
      description:
        "Reach out for petroleum engineering roles, software engineering collaborations, or technical inquiries.",
      directTitle: "Direct Channels",
      copy: "Copy",
      copied: "Copied",
      formTitle: "Send a Message",
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "name@company.com",
      subjectLabel: "Subject (optional)",
      subjectPlaceholder: "Petroleum Engineering / Software Collaboration",
      messageLabel: "Message",
      messagePlaceholder: "Write your message here...",
      submit: "Send Message",
      sending: "Sending...",
      successDelivered: "Message sent. I will get back to you soon.",
      successFallback:
        "Your message is ready. Click below to open it in your email app.",
      openEmailClient: "Open Email App",
      errorGeneric: "Please check the highlighted fields and try again.",
    },
    footer: {
      rights: "Jamil Zarei",
    },
  },
  fa: {
    nav: {
      hero: "خانه",
      about: "درباره من",
      skills: "مهارت‌ها",
      projects: "پروژه‌ها",
      contact: "تماس",
      switchLanguage: "EN",
      menuLabel: "باز و بسته کردن منو",
      audioOn: "موسیقی",
      audioOff: "بی‌صدا",
      playAudio: "پخش موسیقی آرامش‌بخش",
      muteAudio: "قطع موسیقی پس‌زمینه",
    },
    hero: {
      viewProjects: "مشاهده پروژه‌ها",
      contactMe: "ارتباط با من",
      scrollHint: "اسکرول به پایین",
    },
    about: {
      timelineTitle: "سوابق کاری و تحصیلی",
      allTab: "همه",
      experienceTab: "سوابق کاری",
      educationTab: "تحصیلات",
      honorsTitle: "افتخارات",
      certificationsTitle: "گواهینامه‌های تخصصی",
      honorsLabel: "افتخار",
      certificationsLabel: "گواهینامه",
      verifyCredential: "مشاهده مدرک",
    },
    skills: {
      eyebrow: "مهارت‌ها",
      heading: "مهارت‌ها و ابزارهای فنی",
      description:
        "مهارت‌ها، نرم‌افزارهای شبیه‌سازی مخزن و ابزارهای برنامه‌نویسی که در پروژه‌های مهندسی نفت و توسعه نرم‌افزار استفاده می‌کنم.",
    },
    projects: {
      eyebrow: "نمونه‌کارها",
      heading: "پروژه‌ها",
      description:
        "گزیده‌ای از نرم‌افزارهای مهندسی، پژوهش‌های مخزنی و پروژه‌های وب؛ برای دیدن جزئیات و لینک سورس‌کد روی هر کارت کلیک کنید.",
      filterAll: "همه پروژه‌ها",
      categories: {
        "engineering-software": "نرم‌افزار مهندسی",
        "ai-web": "وب و AI Software Engineering",
        "reservoir-research": "مخزن و پژوهش",
      },
      viewDetails: "جزئیات پروژه",
      closeModal: "بستن",
      highlightsTitle: "نکات کلیدی",
      techStackTitle: "تکنولوژی‌ها و ابزارها",
      roleLabel: "نقش",
    },
    contact: {
      eyebrow: "تماس با من",
      heading: "در ارتباط باشیم",
      description:
        "برای فرصت‌های شغلی مهندسی نفت، پروژه‌های AI Software Engineering یا گفت‌وگوی فنی می‌توانید از راه‌های زیر در تماس باشید.",
      directTitle: "راه‌های ارتباطی مستقیم",
      copy: "کپی",
      copied: "کپی شد",
      formTitle: "ارسال پیام",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "نام شما",
      emailLabel: "ایمیل",
      emailPlaceholder: "name@company.com",
      subjectLabel: "موضوع (اختیاری)",
      subjectPlaceholder: "همکاری در مهندسی نفت یا AI Software Engineering",
      messageLabel: "پیام",
      messagePlaceholder: "پیام خود را اینجا بنویسید...",
      submit: "ارسال پیام",
      sending: "در حال ارسال...",
      successDelivered: "پیام شما ارسال شد. به‌زودی پاسخ می‌دهم.",
      successFallback:
        "پیام شما آماده است. برای ارسال از طریق برنامه ایمیل روی دکمه زیر کلیک کنید.",
      openEmailClient: "باز کردن برنامه ایمیل",
      errorGeneric: "لطفاً فیلدهای مشخص‌شده را بررسی کرده و دوباره تلاش کنید.",
    },
    footer: {
      rights: "جمیل زارعی",
    },
  },
};
