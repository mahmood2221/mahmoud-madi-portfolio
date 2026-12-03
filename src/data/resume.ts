export type ResumeSectionKey =
  | 'experience'
  | 'education'
  | 'courses'
  | 'certificates'
  | 'milestones'
  | 'projects';

export interface ResumeEntry {
  id: string;
  period: {
    ar: string;
    en: string;
  };
  title: {
    ar: string;
    en: string;
  };
  organization?: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
}

export type ResumeDataMap = Record<ResumeSectionKey, ResumeEntry[]>;

/**
 * Populate only verified, real entries.
 * Any section with an empty array [] is automatically hidden in the UI.
 */
export const resumeData: ResumeDataMap = {
  experience: [],
  education: [
    {
      id: 'edu-1',
      period: {
        ar: 'بكالوريوس',
        en: "Bachelor's Degree",
      },
      title: {
        ar: 'الحوسبة المتنقلة وتطبيقات الأجهزة الذكية',
        en: 'Mobile Computing & Smart Device Applications',
      },
      organization: {
        ar: 'الجامعة الإسلامية بغزة — كلية تكنولوجيا المعلومات',
        en: 'Islamic University of Gaza — Faculty of Information Technology',
      },
      description: {
        ar: 'تخصص في تطوير تطبيقات الأجهزة الذكية والحوسبة المتنقلة، إلى جانب هندسة البرمجيات وتطوير تطبيقات الويب المتكاملة.',
        en: 'Specialized in mobile computing and smart device applications, alongside software engineering and full-stack web development.',
      },
    },
  ],
  courses: [],
  certificates: [],
  milestones: [
    {
      id: 'milestone-1',
      period: {
        ar: 'المرحلة الحالية',
        en: 'Current Focus',
      },
      title: {
        ar: 'بناء مشاريع ويب متكاملة وأنظمة قابلة للتوسع',
        en: 'Building Full Stack Products & Scalable Systems',
      },
      description: {
        ar: 'التركيز على تحويل الأفكار إلى منتجات رقمية عملية مثل FoodVerse وURL Shortener مع تطبيق معايير الكود النظيف.',
        en: 'Focused on turning ideas into practical digital products such as FoodVerse and URL Shortener with clean engineering standards.',
      },
    },
  ],
  projects: [
    {
      id: 'res-proj-1',
      period: {
        ar: 'قيد التطوير',
        en: 'In Development',
      },
      title: {
        ar: 'FoodVerse',
        en: 'FoodVerse',
      },
      organization: {
        ar: 'Laravel · React · MySQL · Tailwind CSS',
        en: 'Laravel · React · MySQL · Tailwind CSS',
      },
      description: {
        ar: 'منصة تفاعلية لتخصيص الوجبات بطريقة مرئية مع حساب فوري للتكلفة.',
        en: 'Interactive visual meal customization platform with real-time pricing.',
      },
    },
    {
      id: 'res-proj-2',
      period: {
        ar: 'قيد التطوير',
        en: 'In Development',
      },
      title: {
        ar: 'URL Shortener',
        en: 'URL Shortener',
      },
      organization: {
        ar: 'Laravel · PHP · MySQL · JavaScript',
        en: 'Laravel · PHP · MySQL · JavaScript',
      },
      description: {
        ar: 'نظام لتقصير وإدارة الروابط مع تحليل الزيارات وتوليد رموز QR.',
        en: 'Link shortening and management system with visit analytics and QR generation.',
      },
    },
  ],
};
