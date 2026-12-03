export type ProjectCategory = 'Full Stack' | 'Frontend' | 'Backend' | 'Mobile';

export type ProjectStatus = 'in_development' | 'planned' | 'completed';

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusLabel: {
    ar: string;
    en: string;
  };
  shortDescription: {
    ar: string;
    en: string;
  };
  overview: {
    ar: string;
    en: string;
  };
  features: {
    ar: string[];
    en: string[];
  };
  challenges: {
    ar: string[];
    en: string[];
  };
  techStack: string[];
  accentColor: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'foodverse',
    name: 'FoodVerse',
    category: 'Full Stack',
    status: 'in_development',
    statusLabel: {
      ar: 'قيد التطوير',
      en: 'In Development',
    },
    shortDescription: {
      ar: 'منصة تفاعلية تتيح للمستخدمين تخصيص وجباتهم بطريقة مرئية وتفاعلية.',
      en: 'An interactive platform that allows users to customize their meals visually and dynamically.',
    },
    overview: {
      ar: 'منصة ويب متكاملة تركز على تجربة طلب طعام مرنة، حيث يمكن للمستخدم اختيار المكونات وتعديلها بشكل مرئي فوري مع حساب السعر والسعرات تلقائياً.',
      en: 'A full-stack web platform focused on flexible meal ordering, enabling users to visually pick and customize ingredients in real time with automatic pricing and nutrition calculation.',
    },
    features: {
      ar: [
        'محرر وجبات تفاعلي لتخصيص المكونات والإضافات',
        'حساب فوري للتكلفة الإجمالية وتحديث حالة الطلب',
        'لوحة تحكم لإدارة القوائم والمكونات والطلبات',
      ],
      en: [
        'Interactive visual meal builder for ingredients and add-ons',
        'Real-time price calculation and order state updates',
        'Admin dashboard for managing menus, ingredients, and orders',
      ],
    },
    challenges: {
      ar: [
        'مزامنة حالة التخصيص المعقدة في الواجهة الأمامية مع التحقق في الخلفية',
        'تصميم هيكل قاعدة بيانات مرن لدعم المكونات المتغيرة والأسعار',
      ],
      en: [
        'Synchronizing complex customization state on the frontend with backend validation',
        'Designing a flexible relational schema for dynamic ingredients and pricing rules',
      ],
    },
    techStack: ['Laravel', 'React', 'MySQL', 'Tailwind CSS'],
    accentColor: '#22C55E',
  },
  {
    id: 'url-shortener',
    name: 'URL Shortener',
    category: 'Full Stack',
    status: 'in_development',
    statusLabel: {
      ar: 'قيد التطوير',
      en: 'In Development',
    },
    shortDescription: {
      ar: 'مشروع لتقصير الروابط وإدارة الروابط وتحليل الزيارات وإنشاء رموز QR.',
      en: 'A link shortening platform with link management, visit analytics, and QR code generation.',
    },
    overview: {
      ar: 'أداة عملية لإدارة الروابط المختصرة مع تتبع إحصائيات الزيارات، تصنيف الروابط، وتوليد رموز QR قابلة للتنزيل بسهولة.',
      en: 'A practical link management system featuring custom short slugs, click analytics tracking, link organization, and downloadable QR code generation.',
    },
    features: {
      ar: [
        'توليد روابط مختصرة مخصصة أو عشوائية بسرعة عالية',
        'تتبع عدد الزيارات ومصادر الدخول والأجهزة',
        'إنشاء وتحميل رموز QR لكل رابط مختصر',
      ],
      en: [
        'Fast generation of custom or randomized short URLs',
        'Tracking visit counts, referrers, and device breakdowns',
        'Instant QR code generation and export for every short link',
      ],
    },
    challenges: {
      ar: [
        'ضمان سرعة إعادة التوجيه مع تسجيل بيانات التحليلات دون تأخير المستخدم',
        'التحقق من الروابط ومنع الروابط الضارة أو المكررة',
      ],
      en: [
        'Keeping redirect latency minimal while recording visit analytics reliably',
        'Validating target URLs and preventing duplicate or abusive redirects',
      ],
    },
    techStack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    accentColor: '#3B82F6',
  },
  {
    id: 'ecommerce-marketplace',
    name: 'E-Commerce Marketplace',
    category: 'Full Stack',
    status: 'planned',
    statusLabel: {
      ar: 'قيد التخطيط',
      en: 'Planned',
    },
    shortDescription: {
      ar: 'تطبيق إلكتروني يتيح للمستخدمين نشر المنتجات والتواصل مع البائعين.',
      en: 'An online marketplace application enabling users to list products and communicate with sellers.',
    },
    overview: {
      ar: 'سوق إلكتروني متعدد البائعين يتيح نشر المنتجات مع الصور والتفاصيل، تصفح الأقسام، والتواصل المباشر بين المشتري والبائع.',
      en: 'A multi-vendor marketplace designed for listing products with rich details, browsing categories, and enabling direct communication between buyers and sellers.',
    },
    features: {
      ar: [
        'نظام حسابات للبائعين والمشترين مع إدارة الإعلانات',
        'بحث وتصفية متقدمة حسب الفئة والسعر',
        'نظام تواصل فوري بين المستخدمين حول المنتجات',
      ],
      en: [
        'Buyer and seller accounts with listing management',
        'Search and filtering by category, price, and condition',
        'Direct messaging between buyers and sellers',
      ],
    },
    challenges: {
      ar: [
        'تنظيم صلاحيات البائعين والمشترين وحماية البيانات',
        'تحسين تحميل صور المنتجات وتجربة التصفح على الأجهزة المحمولة',
      ],
      en: [
        'Structuring role permissions and securing user-generated listings',
        'Optimizing product image delivery and mobile browsing performance',
      ],
    },
    techStack: ['Laravel', 'React', 'MySQL', 'WebSockets'],
    accentColor: '#F59E0B',
  },
];
