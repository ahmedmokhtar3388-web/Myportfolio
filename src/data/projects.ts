export type Lang = 'ar' | 'en';

export type ProjectCategoryKey = 'all' | 'medical' | 'realestate' | 'ai';

export type InquiryProjectTypeKey =
  | 'corporate'
  | 'medical'
  | 'realestate'
  | 'ai'
  | 'landing';

export interface ProjectItem {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  inquiryTypeKey: InquiryProjectTypeKey;
  shortDescription: string;
  shortDescriptionEn: string;
  features: string[];
  featuresEn: string[];
  liveUrl: string;
  image: string;
  fallbackSubtitle: string;
  accentTone: 'blue' | 'amber' | 'emerald';
  year: string;
  sectorLabel: string;
  sectorLabelEn: string;
  problem: string;
  problemEn: string;
  solution: string;
  solutionEn: string;
  outcome: string;
  outcomeEn: string;
  highlights: string[];
  highlightsEn: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  deliverable: string;
  deliverableEn: string;
  iconKey: 'globe' | 'bot' | 'calendar' | 'zap';
}

export interface ProcessStep {
  number: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
}

export const OWNER_INFO = {
  displayName: 'أحمد مختار | Ahmed Mokhtar',
  shortName: 'أحمد مختار',
  shortNameEn: 'Ahmed Mokhtar',
  brandMark: 'أحمد مختار | حلول الويب والذكاء الاصطناعي',
  brandMarkEn: 'Ahmed Mokhtar | Web & AI Solutions',
  fullName: 'أحمد مختار محمد محمد',
  fullNameEn: 'Ahmed Mokhtar Mohamed Mohamed',
  phoneDisplay: '+201001525754',
  phoneDigits: '201001525754',
  defaultWhatsAppMessage:
    'مرحباً مهندس أحمد، أرغب في الاستفسار عن تصميم موقع إلكتروني',
  directWhatsAppUrl:
    'https://wa.me/201001525754?text=مرحباً%20مهندس%20أحمد،%20أرغب%20في%20الاستفسار%20عن%20تصميم%20موقع%20إلكتروني',
  plainWhatsAppUrl: 'https://wa.me/201001525754',
  heroImage:
    '/assets/aistudio/WhatsApp_Image_2026-12-29_at_3.37.49_PM_5994330e.jpeg',
};

export const FILTER_CATEGORIES: Array<{
  key: ProjectCategoryKey;
  ar: string;
  en: string;
}> = [
  { key: 'all', ar: 'الكل', en: 'All' },
  { key: 'medical', ar: 'منصات طبية', en: 'Medical Platforms' },
  { key: 'realestate', ar: 'عقارات ومقاولات', en: 'Real Estate' },
  { key: 'ai', ar: 'خدمات وذكاء اصطناعي', en: 'Services & AI' },
];

export const PROJECT_TYPES: Array<{
  key: InquiryProjectTypeKey;
  ar: string;
  en: string;
}> = [
  { key: 'corporate', ar: 'موقع تعريفي لشركة', en: 'Corporate Website' },
  { key: 'medical', ar: 'منصة طبية ونظام حجز', en: 'Medical Platform & Booking' },
  { key: 'realestate', ar: 'موقع عقارات ومقاولات', en: 'Real Estate & Contracting' },
  { key: 'ai', ar: 'دمج مساعد ذكي (AI Chatbot)', en: 'AI Chatbot Integration' },
  { key: 'landing', ar: 'متجر إلكتروني أو صفحة هبوط', en: 'E-Commerce or Landing Page' },
];

/**
 * بيانات المشاريع الرئيسية — يمكنك تعديل مسارات الصور أو الروابط مباشرة من هنا.
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'elite-care',
    title: 'مركز النخبة الطبي التخصصي | Elite Care',
    titleEn: 'Elite Care Specialized Medical Center',
    category: 'منصات طبية',
    categoryEn: 'Medical Platforms',
    categoryKey: 'medical',
    inquiryTypeKey: 'medical',
    shortDescription:
      'منصة طبية متكاملة ونظام حجز مواعيد مصمم لتقليل وقت انتظار المرضى وتسهيل الوصول للتخصصات والأطباء.',
    shortDescriptionEn:
      'An integrated medical platform and booking system designed to cut patient wait times and streamline access to clinics and doctors.',
    features: [
      'حجز مواعيد فوري في 3 خطوات',
      'لوحة تحكم لإدارة الحجوزات وتواصل واتساب',
      'واجهة ثنائية اللغة (عربي / إنجليزي)',
    ],
    featuresEn: [
      'Instant appointment booking in 3 steps',
      'Admin dashboard for bookings & WhatsApp',
      'Full bilingual UI (Arabic / English)',
    ],
    liveUrl: 'https://my-store-app-v1-blush.vercel.app',
    image: '/assets/aistudio/_______1__c7b82166.png',
    fallbackSubtitle: 'Elite Care Medical Platform',
    accentTone: 'blue',
    year: '2026',
    sectorLabel: 'الرعاية الصحية والعيادات',
    sectorLabelEn: 'Healthcare & Clinics',
    problem:
      'كانت العيادات التخصصية تعاني من ضغط المكالمات الهاتفية وتضارب المواعيد، مما يؤدي لخسارة حجوزات خارج أوقات العمل وتجربة انتظار مرهقة للمرضى.',
    problemEn:
      'Specialized clinics faced heavy phone call volume and overlapping schedules, leading to lost after-hours bookings and frustrating wait times.',
    solution:
      'تم تطوير منصة طبية هادئة وموثوقة تتيح للمريض استعراض التخصصات والأطباء وحجز موعده في 3 خطوات فقط، مع ربط مباشر بلوحة تحكم الاستقبال وتأكيد فوري عبر واتساب.',
    solutionEn:
      'Built a calm, trustworthy medical platform allowing patients to browse specialists and book in 3 steps, synced with reception management and instant WhatsApp confirmations.',
    outcome:
      'تقليل وقت حجز الموعد لأقل من دقيقة، مع جاهزية كاملة للتشغيل على الجوال وتبديل سلس بين العربية والإنجليزية.',
    outcomeEn:
      'Reduced booking time to under a minute with seamless mobile performance and smooth Arabic/English switching.',
    highlights: [
      'تقسيم واضح للأطباء حسب التخصص وأوقات التوفر',
      'تأكيد فوري لبيانات الحجز وتنبيه عبر واتساب',
      'تجربة قراءة مريحة متوافقة مع اتجاهي RTL و LTR',
    ],
    highlightsEn: [
      'Clear specialist directory with availability slots',
      'Instant booking confirmation & WhatsApp alerts',
      'Accessible typography tuned for RTL and LTR',
    ],
  },
  {
    id: 'arkan',
    title: 'أركان للتطوير العقاري والإنشاءات | ARKAN',
    titleEn: 'ARKAN Real Estate & Contracting',
    category: 'عقارات ومقاولات',
    categoryEn: 'Real Estate',
    categoryKey: 'realestate',
    inquiryTypeKey: 'realestate',
    shortDescription:
      'واجهة رقمية فاخرة لشركة تطوير عقاري ومقاولات تستعرض المشاريع السكنية والتجارية والساحلية مع نظام فلترة وطلب معاينة.',
    shortDescriptionEn:
      'A refined digital showcase for a real estate developer highlighting residential, commercial, and coastal projects with smart filtering and viewing requests.',
    features: [
      'فلترة متقدمة حسب المدينة ونوع وحالة المشروع',
      'قسم مخصص لمتابعة مراحل الإنشاء',
      'نموذج طلب معاينة ميدانية فوري',
    ],
    featuresEn: [
      'Advanced filtering by city, type & status',
      'Dedicated construction progress tracking',
      'Instant on-site viewing request form',
    ],
    liveUrl: 'https://my-store-app-v3-six.vercel.app',
    image: '/assets/aistudio/_______2__1c6d5679.png',
    fallbackSubtitle: 'ARKAN Real Estate & Construction',
    accentTone: 'amber',
    year: '2026',
    sectorLabel: 'التطوير العقاري والمقاولات',
    sectorLabelEn: 'Real Estate & Development',
    problem:
      'صعوبة وصول المستثمرين والمشترين للمشاريع المناسبة بسرعة، وغياب وسيلة واضحة لاستعراض نسب الإنجاز الفعلي على أرض الواقع لبناء الثقة قبل الحجز.',
    problemEn:
      'Buyers and investors struggled to quickly locate matching developments and lacked transparent construction milestones before committing to a site visit.',
    solution:
      'بناء واجهة عقارية متزنة تعرض المحفظة السكنية والتجارية والساحلية مع محرك فلترة لحظي، وتوثيق بصري لمراحل الإنشاء، ومسار مباشر لحجز معاينة ميدانية.',
    solutionEn:
      'Engineered an elevated property portal with instant multi-criteria filtering, visual construction progress updates, and a frictionless viewing request flow.',
    outcome:
      'تجربة استكشاف عقارية احترافية ترفع جودة العملاء المحتملين وتختصر خطوة التواصل مع فريق المبيعات.',
    outcomeEn:
      'Elevated discovery experience that qualifies leads earlier and shortens the path to the sales team.',
    highlights: [
      'تصفية فورية حسب المدينة، الفئة، وحالة التسليم',
      'عرض شفاف لمراحل البناء ونسب التنفيذ',
      'ربط طلبات المعاينة الميدانية بفريق المبيعات مباشرة',
    ],
    highlightsEn: [
      'Real-time filtering by city, category & delivery stage',
      'Transparent construction timeline & completion ratios',
      'Direct routing of viewing requests to sales',
    ],
  },
  {
    id: 'numow',
    title: 'نمو | Numow — وكالة تسويق رقمي',
    titleEn: 'Numow — Digital Marketing Agency',
    category: 'خدمات وذكاء اصطناعي',
    categoryEn: 'Services & AI',
    categoryKey: 'ai',
    inquiryTypeKey: 'ai',
    shortDescription:
      'موقع تعريفي وتجاري لوكالة تسويق رقمي يركز على تحويل الزوار لعملاء عبر استعراض النتائج وباقات الأسعار ومساعد ذكي.',
    shortDescriptionEn:
      'A conversion-focused agency site built to turn visitors into clients through verified campaign results, transparent pricing tiers, and an AI assistant.',
    features: [
      'مساعد ذكي تفاعلي (AI Chatbot) للرد التلقائي',
      'عرض مؤشرات الأداء ونتائج الحملات',
      'تصميم سريع يركز على زيادة التحويلات',
    ],
    featuresEn: [
      'Interactive AI Chatbot for instant replies',
      'Campaign ROI metrics & case highlights',
      'High-speed layout built for conversions',
    ],
    liveUrl: 'https://my-store-app-v4-one.vercel.app',
    image: '/assets/aistudio/r1-desktop-hero_be6dd933.png',
    fallbackSubtitle: 'Numow Digital Growth Agency',
    accentTone: 'emerald',
    year: '2026',
    sectorLabel: 'التسويق الرقمي والذكاء الاصطناعي',
    sectorLabelEn: 'Digital Marketing & AI',
    problem:
      'فقدان زوار الإعلانات بسبب عدم وجود ردود سريعة على الاستفسارات الأولية، وصعوبة إقناع أصحاب الشركات بعائد الاستثمار قبل حجز جلسة استشارية.',
    problemEn:
      'Ad traffic dropped off due to slow replies to initial questions, while business owners needed clear ROI proof before booking a strategy call.',
    solution:
      'تصميم موقع تسويقي يركز على التحويل ويبرز نتائج الحملات بالأرقام وباقات الخدمة بوضوح، مع دمج مساعد ذكي يجاوب على أسئلة الزوار ويرشح الباقة الأنسب.',
    solutionEn:
      'Designed a fast conversion-driven website showcasing performance metrics and pricing tiers alongside an AI chatbot that answers inquiries and recommends packages.',
    outcome:
      'تحسين معدل تفاعل الزوار مع الموقع وتأهيل العملاء المحتملين آلياً على مدار الساعة.',
    outcomeEn:
      'Higher visitor engagement and automated 24/7 lead qualification directly on the website.',
    highlights: [
      'ردود فورية على استفسارات الأسعار والخدمات عبر AI Chatbot',
      'ترتيب بصري واضح لقسم النتائج ومقارنة الباقات',
      'سرعة تحميل عالية مهيأة لحملات الإعلانات الممولة',
    ],
    highlightsEn: [
      'Automated answers on pricing and scope via AI Chatbot',
      'Clear visual hierarchy for results & package comparison',
      'Fast page load optimized for paid ad campaigns',
    ],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    title: 'تصميم وتطوير مواقع الشركات',
    titleEn: 'Corporate Website Engineering',
    description:
      'واجهات عصرية سريعة تعكس هوية شركتك وتبني الثقة مع عملائك.',
    descriptionEn:
      'Fast, modern interfaces that reflect your brand identity and build lasting customer trust.',
    deliverable: 'مواقع تعريفية وتجارية متكاملة',
    deliverableEn: 'Complete business & commercial websites',
    iconKey: 'globe',
  },
  {
    number: '02',
    title: 'دمج المساعد الذكي (AI Chatbot)',
    titleEn: 'AI Chatbot Integration',
    description:
      'تدريب شات بوت ذكي على بيانات شركتك للرد على العملاء 24/7 وترشيح الخدمات.',
    descriptionEn:
      'Train an intelligent assistant on your company data to answer visitors 24/7 and recommend services.',
    deliverable: 'أتمتة الردود وتأهيل العملاء',
    deliverableEn: 'Automated replies & lead qualification',
    iconKey: 'bot',
  },
  {
    number: '03',
    title: 'أنظمة الحجز والنماذج التفاعلية',
    titleEn: 'Booking Systems & Interactive Forms',
    description:
      'ربط مباشر مع لوحات التحكم وواتساب لتسهيل حجز المواعيد والمعاينات.',
    descriptionEn:
      'Direct integration with dashboards and WhatsApp to streamline appointments and viewing requests.',
    deliverable: 'مسار حجز واضح بدون تعقيد',
    deliverableEn: 'Frictionless booking journeys',
    iconKey: 'calendar',
  },
  {
    number: '04',
    title: 'تحسين السرعة وتجربة المستخدم (UI/UX)',
    titleEn: 'Speed & UX Optimization (UI/UX)',
    description: 'مواقع متجاوبة مع الجوال ومهيأة لمحركات البحث.',
    descriptionEn:
      'Mobile-first responsive experiences tuned for performance and search engine visibility.',
    deliverable: 'أداء ثابت وتجربة مريحة للزائر',
    deliverableEn: 'Consistent speed & effortless usability',
    iconKey: 'zap',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'فهم النشاط والأهداف',
    titleEn: 'Discovery & Goals',
    description:
      'تحليل خدمات شركتك، جمهورك المستهدف في مصر والخليج، وتحديد المسار الأسرع لتحويل الزائر إلى عميل.',
    descriptionEn:
      'Analyzing your offerings, target market in Egypt & the Gulf, and the fastest path to convert visitors.',
  },
  {
    number: '02',
    title: 'تصميم الواجهة وتجربة المستخدم',
    titleEn: 'UI/UX Design',
    description:
      'تخطيط الصفحات وتصميم هوية بصرية واضحة ومريحة على الجوال وسطح المكتب مع دعم كامل للغة العربية.',
    descriptionEn:
      'Structuring pages with clean, mobile-ready visuals crafted for effortless reading in Arabic and English.',
  },
  {
    number: '03',
    title: 'التطوير ودمج المزايا الذكية',
    titleEn: 'Development & AI Setup',
    description:
      'بناء الموقع بكود نظيف وسريع، وربط أنظمة الحجز والنماذج التفاعلية وواتساب والمساعد الذكي.',
    descriptionEn:
      'Engineering clean, fast code integrated with booking flows, WhatsApp actions, and smart AI assistants.',
  },
  {
    number: '04',
    title: 'الإطلاق والدعم الفني',
    titleEn: 'Launch & Support',
    description:
      'مراجعة شاملة للأداء والتجاوب قبل النشر، مع متابعة فنية لضمان استقرار الموقع بعد الإطلاق.',
    descriptionEn:
      'Thorough performance and responsive QA prior to launch, backed by ongoing technical support.',
  },
];
