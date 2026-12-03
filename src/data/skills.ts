export interface SkillItem {
  id: string;
  icon:
    | 'layout'
    | 'server'
    | 'layers'
    | 'database'
    | 'plug'
    | 'smartphone'
    | 'boxes'
    | 'lightbulb'
    | 'sparkles'
    | 'gauge';
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
}

export const skillsData: SkillItem[] = [
  {
    id: 'frontend-dev',
    icon: 'layout',
    title: {
      ar: 'Frontend Development',
      en: 'Frontend Development',
    },
    description: {
      ar: 'بناء واجهات مستخدم حديثة وتفاعلية باستخدام React وTypeScript وTailwind CSS.',
      en: 'Building modern, interactive user interfaces with React, TypeScript, and Tailwind CSS.',
    },
  },
  {
    id: 'backend-dev',
    icon: 'server',
    title: {
      ar: 'Backend Development',
      en: 'Backend Development',
    },
    description: {
      ar: 'تطوير الأنظمة الخلفية ومنطق الأعمال الآمن باستخدام Laravel وPHP وNode.js.',
      en: 'Developing secure server-side architectures and business logic with Laravel, PHP, and Node.js.',
    },
  },
  {
    id: 'fullstack-dev',
    icon: 'layers',
    title: {
      ar: 'Full Stack Development',
      en: 'Full Stack Development',
    },
    description: {
      ar: 'ربط الواجهة الأمامية بالخلفية وقواعد البيانات لتقديم تطبيقات ويب متكاملة.',
      en: 'Connecting frontend interfaces with backend services and databases into cohesive web apps.',
    },
  },
  {
    id: 'database-design',
    icon: 'database',
    title: {
      ar: 'Database Design',
      en: 'Database Design',
    },
    description: {
      ar: 'تصميم مخططات قواعد البيانات العلائقية في MySQL وتحسين الاستعلامات.',
      en: 'Designing normalized relational schemas in MySQL and optimizing query performance.',
    },
  },
  {
    id: 'api-dev',
    icon: 'plug',
    title: {
      ar: 'API Development',
      en: 'API Development',
    },
    description: {
      ar: 'تصميم وتوثيق واجهات REST APIs النظيفة والموثوقة مع دعم التحديث الفوري.',
      en: 'Designing and documenting clean, reliable REST APIs with real-time WebSocket support.',
    },
  },
  {
    id: 'responsive-design',
    icon: 'smartphone',
    title: {
      ar: 'Responsive Web Design',
      en: 'Responsive Web Design',
    },
    description: {
      ar: 'تطبيقات متجاوبة تعمل بسلاسة على الهواتف والأجهزة اللوحية والشاشات الكبيرة.',
      en: 'Mobile-first layouts that adapt cleanly across phones, tablets, and desktop screens.',
    },
  },
  {
    id: 'software-arch',
    icon: 'boxes',
    title: {
      ar: 'Software Architecture',
      en: 'Software Architecture',
    },
    description: {
      ar: 'هيكلة المشاريع بطريقة منظمة ومستقلة تسهل الصيانة والتوسع المستقبلي.',
      en: 'Structuring codebases into modular, maintainable layers ready for future growth.',
    },
  },
  {
    id: 'problem-solving',
    icon: 'lightbulb',
    title: {
      ar: 'Problem Solving',
      en: 'Problem Solving',
    },
    description: {
      ar: 'تحليل المشكلات التقنية وتفكيكها إلى خطوات عملية قابلة للتنفيذ.',
      en: 'Analyzing complex technical requirements and breaking them into practical solutions.',
    },
  },
  {
    id: 'ui-ux-impl',
    icon: 'sparkles',
    title: {
      ar: 'UI/UX Implementation',
      en: 'UI/UX Implementation',
    },
    description: {
      ar: 'تحويل التصاميم من Figma إلى واجهات دقيقة تحترم المسافات والخطوط وسهولة الاستخدام.',
      en: 'Translating Figma designs into pixel-accurate interfaces with strong typography and clarity.',
    },
  },
  {
    id: 'performance-opt',
    icon: 'gauge',
    title: {
      ar: 'Performance Optimization',
      en: 'Performance Optimization',
    },
    description: {
      ar: 'تحسين سرعة التحميل وتقليل حجم الحزم البرمجية وتجربة التصفح.',
      en: 'Optimizing load times, bundle sizes, asset delivery, and runtime responsiveness.',
    },
  },
];
