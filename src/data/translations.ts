import type { Lang } from './projects';

export interface SiteCopy {
  documentTitle: string;
  nav: {
    home: string;
    projects: string;
    services: string;
    process: string;
    contact: string;
    cta: string;
    langToggleLabel: string;
    langToggleAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    mainNavAria: string;
    mobileNavAria: string;
  };
  hero: {
    availability: string;
    headline: string;
    subBeforeName: string;
    subAfterName: string;
    metaLine: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    stats: Array<{ value: string; label: string; note: string }>;
  };
  projects: {
    kicker: string;
    heading: string;
    subheading: string;
    filterAria: string;
    countLabel: (visible: number, total: number, activeCategory?: string) => string;
    livePreview: string;
    viewDetailsBtn: string;
    cardFooterCta: string;
    emptyText: string;
    resetFilter: string;
  };
  modal: {
    closeBackdropAria: string;
    closeAria: string;
    closeBtn: string;
    challengeTitle: string;
    solutionTitle: string;
    outcomeTitle: string;
    featuresTitle: string;
    highlightsTitle: string;
    livePreview: string;
    requestSimilar: string;
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
  };
  process: {
    kicker: string;
    heading: string;
    subheading: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    directTitle: string;
    directDesc: string;
    phoneLabel: string;
    openWhatsApp: string;
    copyNumber: string;
    copiedNumber: string;
    directSummary: string;
    formTitle: string;
    formSubtitlePrefix: string;
    formSubtitleSuffix: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    typeLabel: string;
    typePlaceholderOption: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    readyHeading: string;
    sendViaWhatsApp: string;
    copyMessage: string;
    copiedMessage: string;
  };
  footer: {
    copyrightPrefix: string;
    navAria: string;
  };
  floatingWhatsApp: {
    aria: string;
    label: string;
  };
}

export const SITE_COPY: Record<Lang, SiteCopy> = {
  ar: {
    documentTitle: 'أحمد مختار | حلول الويب والذكاء الاصطناعي',
    nav: {
      home: 'الرئيسية',
      projects: 'أعمالي',
      services: 'خدماتي',
      process: 'خطوات العمل',
      contact: 'تواصل معي',
      cta: 'اطلب موقعك الآن',
      langToggleLabel: 'EN',
      langToggleAria: 'Switch language to English',
      openMenuAria: 'فتح القائمة',
      closeMenuAria: 'إغلاق القائمة',
      mainNavAria: 'التنقل الرئيسي',
      mobileNavAria: 'قائمة الجوال',
    },
    hero: {
      availability: 'متاح لاستقبال مشاريع جديدة',
      headline: 'أبني مواقع إلكترونية ذكية تحوّل زوارك إلى عملاء فعليين',
      subBeforeName: 'معك',
      subAfterName:
        '— أصمم وأطور منصات ويب سريعة ومتجاوبة مدعومة بأنظمة حجز ومساعدات ذكية للشركات، العيادات، والمطورين العقاريين.',
      metaLine:
        'أحمد مختار | Ahmed Mokhtar · حلول تجارية متكاملة للشركات في مصر والخليج',
      primaryCta: 'استكشف أعمالي',
      secondaryCta: 'تواصل عبر واتساب',
      imageAlt: 'صورة أحمد مختار — مطور ومصمم حلول الويب والذكاء الاصطناعي',
      stats: [
        {
          value: '99/100',
          label: 'تقييم الأداء',
          note: 'تحميل سريع وتوافق كامل مع الجوال',
        },
        {
          value: 'RTL / LTR',
          label: 'دعم عربي وإنجليزي',
          note: 'تجربة قراءة متوازنة لجميع العملاء',
        },
        {
          value: 'AI',
          label: 'دمج الذكاء الاصطناعي',
          note: 'مساعدات ذكية وأتمتة الردود والحجوزات',
        },
      ],
    },
    projects: {
      kicker: 'معرض الأعمال المختارة',
      heading: 'مشاريع حقيقية جاهزة للمعاينة والتشغيل',
      subheading:
        'نماذج منفذة بعناية لقطاعات طبية وعقارية وتسويقية، تجمع بين سرعة الأداء وسهولة الاستخدام والتحويل الفعلي للعملاء.',
      filterAria: 'تصفية المشاريع حسب التصنيف',
      countLabel: (visible, total, activeCategory) =>
        `عرض ${visible} من أصل ${total} مشاريع${activeCategory ? ` · ${activeCategory}` : ''}`,
      livePreview: 'معاينة حية للموقع',
      viewDetailsBtn: 'تفاصيل المشروع',
      cardFooterCta: 'استعراض التفاصيل والمعاينة',
      emptyText: 'لا توجد مشاريع في هذا التصنيف حالياً.',
      resetFilter: 'عرض جميع المشاريع',
    },
    modal: {
      closeBackdropAria: 'إغلاق نافذة تفاصيل المشروع',
      closeAria: 'إغلاق',
      closeBtn: 'إغلاق',
      challengeTitle: 'التحدي والمشكلة',
      solutionTitle: 'الحل المنفّذ',
      outcomeTitle: 'الأثر والنتيجة العملية',
      featuresTitle: 'المزايا التقنية الأساسية',
      highlightsTitle: 'نقاط التميز في التجربة',
      livePreview: 'معاينة حية للموقع',
      requestSimilar: 'اطلب مشروعاً مشابهاً',
    },
    services: {
      kicker: 'الخدمات والحلول',
      heading: 'حلول رقمية عملية مصممة لنمو أعمالك',
      subheading:
        'كل خدمة تستهدف نتيجة تجارية واضحة: سرعة وصول العميل للمعلومة، سهولة الحجز والتواصل، وتحويل الزيارات إلى مبيعات واستفسارات فعلية.',
    },
    process: {
      kicker: 'خطوات العمل',
      heading: 'من الفكرة إلى الإطلاق في 4 خطوات واضحة',
      subheading:
        'منهجية منظمة تختصر الوقت وتضمن لك رؤية التقدم في كل مرحلة قبل التسليم النهائي.',
    },
    contact: {
      kicker: 'تواصل معي',
      heading: 'جاهز نبدأ في بناء موقع شركتك؟',
      subheading:
        'تواصل مباشرة عبر واتساب أو اكتب تفاصيل مشروعك في النموذج ليتم تحويلها تلقائياً إلى رسالة جاهزة للإرسال.',
      directTitle: 'التواصل المباشر والواتساب',
      directDesc:
        'متاح للرد على استفسارات الشركات والعيادات والمطورين العقاريين في مصر والخليج وتحديد نطاق المشروع والتكلفة المناسبة.',
      phoneLabel: 'رقم الهاتف والواتساب المباشر',
      openWhatsApp: 'فتح محادثة واتساب مباشرة',
      copyNumber: 'نسخ الرقم',
      copiedNumber: 'تم نسخ الرقم',
      directSummary: 'تطوير مواقع الشركات · أنظمة الحجز · دمج المساعدات الذكية',
      formTitle: 'أرسل تفاصيل مشروعك',
      formSubtitlePrefix:
        'املأ البيانات التالية ليتم تجهيز رسالة واتساب منظمة وجاهزة للإرسال إلى ',
      formSubtitleSuffix: '.',
      nameLabel: 'الاسم أو اسم الشركة',
      namePlaceholder: 'مثال: د. كريم محمود',
      phoneInputLabel: 'رقم الواتساب',
      phonePlaceholder: '010xxxxxxxx',
      typeLabel: 'نوع المشروع المطلوب',
      typePlaceholderOption: 'اختر نوع المشروع المطلوب',
      detailsLabel: 'تفاصيل مختصرة عن المشروع',
      detailsPlaceholder:
        'اذكر نشاط الشركة، الصفحات المطلوبة، أو المزايا الذكية التي تهمك...',
      submitBtn: 'تجهيز رسالة واتساب',
      readyHeading: 'تم تجهيز رسالتك بنجاح للإرسال عبر واتساب',
      sendViaWhatsApp: 'إرسال الرسالة عبر واتساب الآن',
      copyMessage: 'نسخ الرسالة',
      copiedMessage: 'تم النسخ',
    },
    footer: {
      copyrightPrefix: '© 2026 جميع الحقوق محفوظة — ',
      navAria: 'روابط التذييل',
    },
    floatingWhatsApp: {
      aria: 'تواصل عبر واتساب مع أحمد مختار',
      label: 'واتساب',
    },
  },
  en: {
    documentTitle: 'Ahmed Mokhtar | Web & AI Solutions',
    nav: {
      home: 'Home',
      projects: 'Projects',
      services: 'Services',
      process: 'Process',
      contact: 'Contact',
      cta: 'Start Your Site',
      langToggleLabel: 'عربي',
      langToggleAria: 'التبديل إلى اللغة العربية',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile menu',
    },
    hero: {
      availability: 'Available for new projects',
      headline: 'I build smart websites that turn visitors into paying clients',
      subBeforeName: "I'm",
      subAfterName:
        '— designing and engineering fast, responsive web platforms powered by booking systems and AI assistants for businesses, clinics, and real estate developers.',
      metaLine:
        'Ahmed Mokhtar | أحمد مختار · End-to-end commercial web solutions across Egypt & the Gulf',
      primaryCta: 'Explore My Work',
      secondaryCta: 'Chat on WhatsApp',
      imageAlt: 'Portrait of Ahmed Mokhtar — Web & AI Solutions Developer',
      stats: [
        {
          value: '99/100',
          label: 'Performance Score',
          note: 'Fast load speeds & mobile-first build',
        },
        {
          value: 'RTL / LTR',
          label: 'Arabic & English Support',
          note: 'Balanced reading across both directions',
        },
        {
          value: 'AI',
          label: 'AI Integration',
          note: 'Smart assistants & automated bookings',
        },
      ],
    },
    projects: {
      kicker: 'Selected Portfolio',
      heading: 'Real projects ready to preview and deploy',
      subheading:
        'Crafted solutions across medical, real estate, and marketing sectors — balancing speed, usability, and measurable lead conversion.',
      filterAria: 'Filter projects by category',
      countLabel: (visible, total, activeCategory) =>
        `Showing ${visible} of ${total} projects${activeCategory ? ` · ${activeCategory}` : ''}`,
      livePreview: 'Live Preview',
      viewDetailsBtn: 'Details',
      cardFooterCta: 'View details & preview',
      emptyText: 'No projects found in this category.',
      resetFilter: 'Show all projects',
    },
    modal: {
      closeBackdropAria: 'Close project details modal',
      closeAria: 'Close',
      closeBtn: 'Close',
      challengeTitle: 'Challenge & Problem',
      solutionTitle: 'Implemented Solution',
      outcomeTitle: 'Practical Impact',
      featuresTitle: 'Core Technical Features',
      highlightsTitle: 'Experience Highlights',
      livePreview: 'Live Preview',
      requestSimilar: 'Request Similar Project',
    },
    services: {
      kicker: 'Services & Solutions',
      heading: 'Practical digital solutions built for growth',
      subheading:
        'Every service focuses on a concrete business outcome: fast discovery, effortless booking, and converting traffic into qualified inquiries.',
    },
    process: {
      kicker: 'How I Work',
      heading: 'From concept to launch in 4 clear steps',
      subheading:
        'A structured workflow that saves time and gives you full visibility at every stage before final delivery.',
    },
    contact: {
      kicker: 'Contact',
      heading: 'Ready to launch your company website?',
      subheading:
        'Reach out directly on WhatsApp or describe your project below to generate a ready-to-send inquiry message automatically.',
      directTitle: 'Direct Contact & WhatsApp',
      directDesc:
        'Available for inquiries from companies, clinics, and developers across Egypt & the Gulf to define scope and budget.',
      phoneLabel: 'Direct Phone & WhatsApp',
      openWhatsApp: 'Open Direct WhatsApp Chat',
      copyNumber: 'Copy Number',
      copiedNumber: 'Number Copied',
      directSummary: 'Corporate Websites · Booking Systems · AI Assistants',
      formTitle: 'Send Project Details',
      formSubtitlePrefix:
        'Fill in the form below to prepare a structured WhatsApp message ready to send to ',
      formSubtitleSuffix: '.',
      nameLabel: 'Full Name or Company',
      namePlaceholder: 'e.g. Dr. Karim Mahmoud',
      phoneInputLabel: 'WhatsApp Number',
      phonePlaceholder: '010xxxxxxxx',
      typeLabel: 'Required Project Type',
      typePlaceholderOption: 'Select project type',
      detailsLabel: 'Brief Project Details',
      detailsPlaceholder:
        'Share your business activity, required pages, or smart features you need...',
      submitBtn: 'Prepare WhatsApp Message',
      readyHeading: 'Your WhatsApp message is ready to send',
      sendViaWhatsApp: 'Send via WhatsApp Now',
      copyMessage: 'Copy Message',
      copiedMessage: 'Copied',
    },
    footer: {
      copyrightPrefix: '© 2026 All rights reserved — ',
      navAria: 'Footer links',
    },
    floatingWhatsApp: {
      aria: 'Chat with Ahmed Mokhtar on WhatsApp',
      label: 'WhatsApp',
    },
  },
};
