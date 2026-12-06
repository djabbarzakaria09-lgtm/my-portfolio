import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const savedLang =
  typeof window !== 'undefined' ? localStorage.getItem('lang') || 'en' : 'en';

const resources = {
  en: {
    translation: {
      // Navigation
      About: 'About',
      Skills: 'Stack & Services',
      Experience: 'Experience',
      Projects: 'Projects',
      Contact: 'Contact',
      ResumeCV: 'Resume / CV',

      // Hero
      HERO_NAME_FIRST: 'Rabie Zakaria',
      HERO_NAME_LAST: 'Djebbar',
      HERO_BADGE: 'Available for Remote & Freelance • Class of 2027',
      HERO_SUBTITLE: 'Full-Stack Web & Mobile Developer (React • Laravel • Flutter • Python)',
      HERO_DESC:
        'I build fast, reliable web & mobile applications, internal business systems, and modern interfaces—combining enterprise apprenticeship experience with clean engineering.',
      view_projects: 'Explore Projects',
      contact_me: 'Hire / Contact Me',
      view_cv: 'View & Print CV',
      stat_exp_value: '2+ Years',
      stat_exp_label: 'Hands-on Apprenticeship & Dev',
      stat_proj_value: '8+ Apps',
      stat_proj_label: 'Full-Stack & Frontend Builds',
      stat_grad_value: '2027',
      stat_grad_label: 'Higher Technician (INSFP)',
      stat_lang_value: 'EN / FR / AR',
      stat_lang_label: 'Remote Team Ready',

      // Skills & Services
      skills_kicker: 'Technical Arsenal',
      skills_title_1: 'CORE',
      skills_title_2: 'STACK.',
      skills_subtitle:
        'Modern frontend precision paired with scalable backend architecture and reliable tooling.',
      Frontend: 'Frontend & Mobile',
      Backend: 'Backend, Python & Data',
      Tools: 'Workflow & CMS',
      services_kicker: 'What I Deliver',
      services_title: 'How I Help Companies & Clients',
      service_1_title: 'Full-Stack Web Applications',
      service_1_desc:
        'End-to-end Laravel + React & Python platforms with authentication, role permissions, REST APIs, and clean database architecture.',
      service_2_title: 'Dashboards & Internal Tools',
      service_2_desc:
        'Document management portals, invoicing tools, and academic/business admin systems designed for speed and clarity.',
      service_3_title: 'Mobile Apps & E-Commerce',
      service_3_desc:
        'Cross-platform Flutter mobile apps, responsive React storefronts, and WordPress + SEO websites built for performance.',
      service_4_title: 'Remote Team Collaboration',
      service_4_desc:
        'Git/GitHub workflows, Docker basics, Postman API testing, and clear English, French & Arabic communication.',

      // Experience
      exp_kicker: 'Career & Education',
      exp_title_1: 'PRO',
      exp_title_2: 'EXPERIENCE.',
      exp_summary:
        'Practical corporate development experience alongside formal web & mobile engineering training (graduating 2027).',
      exp_1_period: '2024 – Present',
      exp_1_title: 'ANEP Messagerie Express',
      exp_1_role: 'Full-Stack Developer (Apprenticeship)',
      exp_1_desc:
        'Developing and maintaining internal enterprise applications with Laravel and React, building secure document workflows and improving daily operational efficiency.',
      exp_2_period: 'Oct 2024 – Feb 2025',
      exp_2_title: 'Spacesortium',
      exp_2_role: 'Frontend Engineering Intern',
      exp_2_desc:
        'Engineered responsive UI components, refined UX consistency across screen sizes, and wrote clean, maintainable frontend code in a collaborative team.',
      exp_3_period: '2024 – 2027 (Expected)',
      exp_3_title: 'INSFP Sidi Abdellah',
      exp_3_role: 'Higher Technician in Web & Mobile Development',
      exp_3_desc:
        'Apprenticeship-track degree focused on software engineering, Python, relational databases, web frameworks, and Flutter mobile development—available for remote work alongside final studies.',
      exp_4_period: '2024',
      exp_4_title: 'British Council & Insight Academy',
      exp_4_role: 'Technical English Certification',
      exp_4_desc:
        'Strengthened professional and technical English for international remote teams, code reviews, and technical documentation.',
      exp_extra_1_kicker: 'Growth & Content',
      exp_extra_1_title: 'Digital Marketing, SEO & WordPress',
      exp_extra_1_sub: "Ecole d'excellence • 2023",
      exp_extra_1_desc:
        'Combining technical SEO with WordPress and custom frontends to build websites that attract traffic and convert.',
      exp_extra_2_kicker: 'Online Work Readiness',
      exp_extra_2_title: 'Remote & Freelance Delivery (Class of 2027)',
      exp_extra_2_sub: 'Async Git • Clean Code • Fast Turnaround',
      exp_extra_2_desc:
        'Available immediately for remote junior/intern roles, freelance builds, and ongoing web maintenance while completing my 2027 degree.',

      // Projects
      projects_kicker: 'Selected Portfolio',
      projects_title_1: 'PROVEN',
      projects_title_2: 'PROJECTS.',
      projects_subtitle:
        'Real-world web applications, enterprise tools, and interactive systems built with clean code.',
      filter_all: 'All Projects',
      filter_fullstack: 'Full-Stack',
      filter_frontend: 'Frontend & CMS',
      filter_mobile: 'Mobile (Flutter)',
      filter_realtime: 'Real-Time',
      WatchDemo: 'Video Demo',
      Source: 'GitHub',
      LiveDemo: 'Live Site',
      Featured: 'Featured',
      KeyHighlights: 'Key Implementation',
      NoLiveNote: 'Private / Local Demo',

      ProjectDesc1:
        'Enterprise document management platform built to organize, archive, role-restrict, and quickly search corporate files.',
      ProjectDesc2:
        'Academic management system with role-based access control, student/course records, and administrative reporting dashboards.',
      ProjectDesc3:
        'Responsive e-commerce storefront featuring category filtering, product search, and dynamic shopping cart management.',
      ProjectDesc4:
        'Corporate business website combining a headless WordPress REST API backend with a fast, modern React frontend.',
      ProjectDesc5:
        'Invoicing and billing management system built with Laravel for generating, tracking, and organizing client invoices.',
      ProjectDesc6:
        'Interactive interview preparation platform enabling real-time practice sessions and structured feedback workflows.',
      ProjectDesc7:
        'Cross-platform Flutter mobile app integrating Firebase authentication/storage and the TMDB API for browsing, searching, and tracking movies.',
      ProjectDesc8:
        'Real-time multiplayer web game powered by React, Laravel, and WebSockets for synchronized live gameplay.',

      // Contact
      contact_kicker: 'Available for Work',
      contact_title_1: "LET'S WORK",
      contact_title_2: 'TOGETHER.',
      contact_desc:
        'Looking for a dedicated Full-Stack developer for a remote team or freelance web project? Send a quick message or reach me directly via email, LinkedIn, or WhatsApp.',
      contact_location: 'Algiers, Algeria (UTC+1) • Remote Worldwide',
      contact_status: 'Open to Remote Roles & Freelance Projects',
      contact_email_btn: 'Email Directly',
      contact_copy_email: 'Copy Email',
      contact_copied: 'Copied!',
      contact_whatsapp: 'WhatsApp Chat',
      contact_form_title: 'Send a Quick Brief',
      contact_name_ph: 'Your Name or Company',
      contact_email_ph: 'Your Email Address',
      contact_type_remote: 'Remote Job / Internship',
      contact_type_freelance: 'Freelance Project',
      contact_type_collab: 'Technical Collaboration',
      contact_msg_ph: 'Tell me about the role, project scope, or timeline...',
      contact_send_btn: 'Send via Email App',
      contact_copy_brief: 'Copy Message',

      // Footer
      footer_cta: 'READY TO CONTRIBUTE TO YOUR TEAM.',
      footer_status: 'OPEN FOR REMOTE ROLES & FREELANCE WORK',
      footer_bio:
        'Full-Stack Web & Mobile Developer (2027 graduate) focused on reliable React, Laravel, Flutter, and Python applications.',
      footer_connect: 'Direct Links',
      footer_role: 'Remote & Freelance Ready • Class of 2027',
    },
  },

  fr: {
    translation: {
      // Navigation
      About: 'À Propos',
      Skills: 'Stack & Services',
      Experience: 'Parcours',
      Projects: 'Projets',
      Contact: 'Contact',
      ResumeCV: 'CV',

      // Hero
      HERO_NAME_FIRST: 'Rabie Zakaria',
      HERO_NAME_LAST: 'Djebbar',
      HERO_BADGE: 'Disponible en Remote & Freelance • Promo 2027',
      HERO_SUBTITLE: 'Développeur Web & Mobile Full-Stack (React • Laravel • Flutter • Python)',
      HERO_DESC:
        'Je conçois des applications web et mobiles rapides et fiables, des outils internes et des interfaces modernes, en alliant expérience en entreprise et ingénierie propre.',
      view_projects: 'Voir les Projets',
      contact_me: 'Me Recruter / Contacter',
      view_cv: 'Voir & Imprimer le CV',
      stat_exp_value: '2+ Ans',
      stat_exp_label: 'Apprentissage & Développement',
      stat_proj_value: '8+ Apps',
      stat_proj_label: 'Projets Full-Stack & Frontend',
      stat_grad_value: '2027',
      stat_grad_label: 'Technicien Supérieur (INSFP)',
      stat_lang_value: 'EN / FR / AR',
      stat_lang_label: 'Prêt pour Équipes Remote',

      // Skills & Services
      skills_kicker: 'Arsenal Technique',
      skills_title_1: 'STACK',
      skills_title_2: 'TECHNIQUE.',
      skills_subtitle:
        'Précision frontend moderne associée à une architecture backend robuste et des outils fiables.',
      Frontend: 'Frontend & Mobile',
      Backend: 'Backend, Python & Données',
      Tools: 'Workflow & CMS',
      services_kicker: 'Ce Que Je Livre',
      services_title: 'Comment J’aide Entreprises & Clients',
      service_1_title: 'Applications Web Full-Stack',
      service_1_desc:
        'Plateformes complètes Laravel + React & Python avec authentification, gestion des rôles, API REST et base de données structurée.',
      service_2_title: 'Tableaux de Bord & Outils Internes',
      service_2_desc:
        'Portails documentaires, gestion de facturation et systèmes académiques conçus pour la rapidité et la clarté.',
      service_3_title: 'Apps Mobiles & E-Commerce',
      service_3_desc:
        'Applications mobiles multiplateformes Flutter, boutiques React responsives et sites WordPress + SEO optimisés.',
      service_4_title: 'Collaboration à Distance',
      service_4_desc:
        'Workflows Git/GitHub, bases Docker, tests API Postman et communication fluide en français, anglais et arabe.',

      // Experience
      exp_kicker: 'Parcours & Formation',
      exp_title_1: 'EXPÉRIENCE',
      exp_title_2: 'PRO.',
      exp_summary:
        'Expérience concrète en entreprise combinée à une formation supérieure en développement web et mobile (diplôme 2027).',
      exp_1_period: '2024 – Présent',
      exp_1_title: 'ANEP Messagerie Express',
      exp_1_role: 'Développeur Full-Stack (Apprentissage)',
      exp_1_desc:
        'Développement et maintenance d’applications internes avec Laravel et React, gestion sécurisée des documents et amélioration des processus.',
      exp_2_period: 'Oct 2024 – Fév 2025',
      exp_2_title: 'Spacesortium',
      exp_2_role: 'Stagiaire Ingénierie Frontend',
      exp_2_desc:
        'Création de composants UI responsives, amélioration de l’expérience utilisateur et écriture de code frontend propre et maintenable.',
      exp_3_period: '2024 – 2027 (Prévu)',
      exp_3_title: 'INSFP Sidi Abdellah',
      exp_3_role: 'Technicien Supérieur en Développement Web & Mobile',
      exp_3_desc:
        'Cursus par apprentissage axé sur le génie logiciel, Python, les bases de données, le web et le développement mobile Flutter — disponible pour des missions à distance en parallèle.',
      exp_4_period: '2024',
      exp_4_title: 'British Council & Insight Academy',
      exp_4_role: 'Anglais Technique',
      exp_4_desc:
        'Renforcement de la communication technique en anglais pour collaborer efficacement avec des équipes internationales.',
      exp_extra_1_kicker: 'Croissance & Contenu',
      exp_extra_1_title: 'Marketing Digital, SEO & WordPress',
      exp_extra_1_sub: "École d'excellence • 2023",
      exp_extra_1_desc:
        'Intégration du SEO technique et de WordPress pour concevoir des sites rapides et orientés résultats.',
      exp_extra_2_kicker: 'Disponibilité En Ligne',
      exp_extra_2_title: 'Prêt pour Remote & Freelance (Promo 2027)',
      exp_extra_2_sub: 'Git Async • Code Propre • Livraison Rapide',
      exp_extra_2_desc:
        'Disponible immédiatement pour des postes juniors à distance, missions freelance et maintenance web pendant ma fin de cursus.',

      // Projects
      projects_kicker: 'Portfolio Sélectionné',
      projects_title_1: 'PROJETS',
      projects_title_2: 'RÉALISÉS.',
      projects_subtitle:
        'Applications web concrètes, outils d’entreprise et systèmes temps réel bâtis avec rigueur.',
      filter_all: 'Tous les Projets',
      filter_fullstack: 'Full-Stack',
      filter_frontend: 'Frontend & CMS',
      filter_mobile: 'Mobile (Flutter)',
      filter_realtime: 'Temps Réel',
      WatchDemo: 'Démo Vidéo',
      Source: 'GitHub',
      LiveDemo: 'Voir en Ligne',
      Featured: 'Vedette',
      KeyHighlights: 'Points Clés',
      NoLiveNote: 'Code Source / Démo Locale',

      ProjectDesc1:
        'Plateforme de gestion documentaire d’entreprise permettant d’archiver, sécuriser par rôles et retrouver les fichiers rapidement.',
      ProjectDesc2:
        'Système de gestion académique complet avec contrôle d’accès par rôles, dossiers étudiants et tableaux de bord administratifs.',
      ProjectDesc3:
        'Interface e-commerce responsive avec filtrage par catégories, recherche produits et gestion dynamique du panier.',
      ProjectDesc4:
        'Site d’entreprise moderne combinant un backend WordPress REST API avec une interface React rapide.',
      ProjectDesc5:
        'Application de gestion de facturation conçue sous Laravel pour créer, suivre et organiser les factures clients.',
      ProjectDesc6:
        'Plateforme interactive d’entraînement aux entretiens avec sessions en temps réel et retours structurés.',
      ProjectDesc7:
        'Application mobile multiplateforme Flutter intégrant Firebase et l’API TMDB pour explorer, rechercher et suivre des films.',
      ProjectDesc8:
        'Jeu web multijoueur en temps réel développé avec React, Laravel et WebSockets pour une synchronisation instantanée.',

      // Contact
      contact_kicker: 'Disponible pour Travailler',
      contact_title_1: 'COLLABORONS',
      contact_title_2: 'ENSEMBLE.',
      contact_desc:
        'Vous cherchez un développeur Full-Stack motivé pour une équipe remote ou un projet freelance ? Envoyez-moi un message ou contactez-moi directement.',
      contact_location: 'Alger, Algérie (UTC+1) • Travail à Distance',
      contact_status: 'Ouvert aux Postes Remote & Missions Freelance',
      contact_email_btn: 'Envoyer un Email',
      contact_copy_email: 'Copier Email',
      contact_copied: 'Copié !',
      contact_whatsapp: 'WhatsApp',
      contact_form_title: 'Envoyer un Brief Rapide',
      contact_name_ph: 'Votre Nom ou Entreprise',
      contact_email_ph: 'Votre Adresse Email',
      contact_type_remote: 'Poste Remote / Stage',
      contact_type_freelance: 'Projet Freelance',
      contact_type_collab: 'Collaboration Technique',
      contact_msg_ph: 'Décrivez le poste, le besoin ou le délai souhaité...',
      contact_send_btn: 'Ouvrir dans Email',
      contact_copy_brief: 'Copier le Message',

      // Footer
      footer_cta: 'PRÊT À REJOINDRE VOTRE ÉQUIPE.',
      footer_status: 'DISPONIBLE EN REMOTE & FREELANCE',
      footer_bio:
        'Développeur Web & Mobile Full-Stack (diplômé 2027) spécialisé en applications React, Laravel, Flutter et Python fiables.',
      footer_connect: 'Liens Directs',
      footer_role: 'Prêt Remote & Freelance • Promo 2027',
    },
  },

  ar: {
    translation: {
      // Navigation
      About: 'نبذة عني',
      Skills: 'المهارات والخدمات',
      Experience: 'الخبرات',
      Projects: 'المشاريع',
      Contact: 'تواصل معي',
      ResumeCV: 'السيرة الذاتية',

      // Hero
      HERO_NAME_FIRST: 'رابيع زكريا',
      HERO_NAME_LAST: 'جبار',
      HERO_BADGE: 'متاح للعمل عن بُعد والفريلانس • خريج 2027',
      HERO_SUBTITLE: 'مطور ويب وجوال متكامل (React • Laravel • Flutter • Python)',
      HERO_DESC:
        'أبني تطبيقات ويب وجوال سريعة وموثوقة، أنظمة شركات داخلية، وواجهات حديثة — أجمع بين الخبرة العملية في المؤسسات وجودة الكود النظيف.',
      view_projects: 'استعراض المشاريع',
      contact_me: 'وظفني / تواصل معي',
      view_cv: 'عرض وطباعة CV',
      stat_exp_value: '+2 سنوات',
      stat_exp_label: 'تمهين عملي وتطوير برمجيات',
      stat_proj_value: '+8 مشاريع',
      stat_proj_label: 'تطبيقات Full-Stack وواجهات',
      stat_grad_value: '2027',
      stat_grad_label: 'تقني سامٍ (معهد INSFP)',
      stat_lang_value: 'AR / EN / FR',
      stat_lang_label: 'جاهز لفرق العمل عن بُعد',

      // Skills & Services
      skills_kicker: 'الترسانة التقنية',
      skills_title_1: 'المهارات',
      skills_title_2: 'الأساسية.',
      skills_subtitle:
        'دقة في بناء الواجهات الحديثة مع أنظمة خلفية قوية وأدوات تطوير احترافية.',
      Frontend: 'الواجهات وتطبيقات الجوال',
      Backend: 'الأنظمة و Python وقواعد البيانات',
      Tools: 'الأدوات وإدارة المحتوى',
      services_kicker: 'ما أقدمه للشركات والعملاء',
      services_title: 'كيف أساعد فريقك أو مشروعك',
      service_1_title: 'تطبيقات ويب متكاملة Full-Stack',
      service_1_desc:
        'بناء منصات Laravel + React و Python متكاملة مع نظام صلاحيات، مصادقة آمنة، REST APIs، وهيكلة قواعد بيانات نظيفة.',
      service_2_title: 'لوحات تحكم وأنظمة إدارة',
      service_2_desc:
        'منصات أرشفة المستندات، أنظمة الفوترة، وبوابات الإدارة الأكاديمية والتجارية المصممة للسرعة وسهولة الاستخدام.',
      service_3_title: 'تطبيقات Flutter ومتاجر إلكترونية',
      service_3_desc:
        'تطوير تطبيقات جوال بـ Flutter، متاجر React متجاوبة، ومواقع WordPress مع تحسين محركات البحث (SEO).',
      service_4_title: 'جاهزية العمل عن بُعد',
      service_4_desc:
        'العمل الاحترافي عبر Git/GitHub، أساسيات Docker، اختبار APIs بـ Postman، والتواصل بالعربية والإنجليزية والفرنسية.',

      // Experience
      exp_kicker: 'المسار المهني والأكاديمي',
      exp_title_1: 'الخبرات',
      exp_title_2: 'المهنية.',
      exp_summary:
        'خبرة تطبيقية في بيئة الشركات بالتوازي مع التكوين الأكاديمي في تطوير الويب والجوال (التخرج في 2027).',
      exp_1_period: '2024 – الآن',
      exp_1_title: 'ANEP Messagerie Express',
      exp_1_role: 'مطور ويب متكامل (تمهين مهني)',
      exp_1_desc:
        'المساهمة في تطوير وصيانة الأنظمة البرمجية الداخلية باستخدام Laravel و React، وتطوير مسارات عمل رقمية موثوقة في بيئة مؤسساتية.',
      exp_2_period: 'أكتوبر 2024 – فبراير 2025',
      exp_2_title: 'Spacesortium',
      exp_2_role: 'متدرب هندسة واجهات أمامية (Frontend)',
      exp_2_desc:
        'بناء مكونات واجهة مستخدم متجاوبة، تحسين تجربة المستخدم (UI/UX)، وكتابة كود نظيف وقابل للصيانة ضمن فريق عمل.',
      exp_3_period: '2024 – 2027 (متوقع)',
      exp_3_title: 'معهد INSFP سيدي عبد الله',
      exp_3_role: 'تقني سامٍ في تطوير الويب والجوال',
      exp_3_desc:
        'تكوين متخصص بنمط التمهين في هندسة الويب، برمجة Python، قواعد البيانات، وتطوير تطبيقات الجوال عبر Flutter — متاح للعمل أونلاين بالتوازي مع إتمام التخرج في 2027.',
      exp_4_period: '2024',
      exp_4_title: 'British Council & Insight Academy',
      exp_4_role: 'الإنجليزية التقنية والتواصل المهني',
      exp_4_desc:
        'تعزيز مهارات اللغة الإنجليزية التقنية للتواصل السلس مع الفرق الدولية وفهم الوثائق البرمجية.',
      exp_extra_1_kicker: 'النمو الرقمي والمحتوى',
      exp_extra_1_title: 'التسويق الرقمي، SEO و WordPress',
      exp_extra_1_sub: 'مدرسة الامتياز • 2023',
      exp_extra_1_desc:
        'دمج استراتيجيات تحسين محركات البحث (SEO) مع WordPress وواجهات React لبناء مواقع تحقق نتائج فعلية.',
      exp_extra_2_kicker: 'الجاهزية للعمل أونلاين',
      exp_extra_2_title: 'جاهز للعمل عن بُعد والفريلانس (خريج 2027)',
      exp_extra_2_sub: 'Git • كود نظيف • التزام بالمواعيد',
      exp_extra_2_desc:
        'متاح فوراً لفرص العمل عن بُعد (Junior / Intern)، مشاريع الفريلانس، وصيانة وتطوير مواقع الشركات.',

      // Projects
      projects_kicker: 'معرض الأعمال',
      projects_title_1: 'مشاريع',
      projects_title_2: 'مختارة.',
      projects_subtitle:
        'تطبيقات حقيقية، أنظمة إدارة، ومنصات تفاعلية تم بناؤها بكود نظيف وقابل للتطوير.',
      filter_all: 'كل المشاريع',
      filter_fullstack: 'Full-Stack',
      filter_frontend: 'واجهات و CMS',
      filter_mobile: 'تطبيقات الجوال',
      filter_realtime: 'الوقت الفعلي',
      WatchDemo: 'فيديو توضيحي',
      Source: 'الكود (GitHub)',
      LiveDemo: 'معاينة حية',
      Featured: 'مشروع مميز',
      KeyHighlights: 'أبرز ما تم تنفيذه',
      NoLiveNote: 'مستودع الكود متاح',

      ProjectDesc1:
        'منصة مؤسسية لإدارة وأرشفة المستندات تتيح تصنيف الملفات، ضبط صلاحيات الوصول، والبحث السريع بأمان.',
      ProjectDesc2:
        'نظام متكامل لإدارة الشؤون الأكاديمية والطلبة والمقررات مع تعدد الصلاحيات ولوحات تقارير إدارية.',
      ProjectDesc3:
        'واجهة متجر إلكتروني متجاوبة وسريعة تضم تصفية المنتجات حسب الفئة، البحث، وإدارة سلة المشتريات.',
      ProjectDesc4:
        'موقع شركة احترافي يدمج WordPress REST API كنظام إدارة محتوى مع واجهة React سريعة وحديثة.',
      ProjectDesc5:
        'نظام إدارة فواتير مبني بـ Laravel لإنشاء الفواتير، متابعة حالة الدفع، وتنظيم حسابات العملاء.',
      ProjectDesc6:
        'منصة تفاعلية للتدريب على مقابلات العمل تتيح جلسات محاكاة في الوقت الفعلي ومتابعة الأداء.',
      ProjectDesc7:
        'تطبيق جوال متعدد المنصات بـ Flutter و Dart يدمج خدمات Firebase وواجهة TMDB API لاستعراض الأفلام والبحث وحفظ المفضلة.',
      ProjectDesc8:
        'لعبة ويب تفاعلية متعددة اللاعبين في الوقت الفعلي مبنية بـ React و Laravel و WebSockets.',

      // Contact
      contact_kicker: 'متاح للعمل الآن',
      contact_title_1: 'لنعمل',
      contact_title_2: 'معاً.',
      contact_desc:
        'هل تبحثون عن مطور Full-Stack مجتهد للانضمام عن بُعد أو لتنفيذ مشروع ويب احترافي؟ يسعدني تواصلكم عبر البريد أو LinkedIn أو واتساب.',
      contact_location: 'الجزائر العاصمة (UTC+1) • متاح للعمل عن بُعد عالمياً',
      contact_status: 'متاح لوظائف عن بُعد ومشاريع فريلانس',
      contact_email_btn: 'مراسلة عبر البريد',
      contact_copy_email: 'نسخ البريد',
      contact_copied: 'تم النسخ!',
      contact_whatsapp: 'محادثة واتساب',
      contact_form_title: 'أرسل تفاصيل الفرصة أو المشروع',
      contact_name_ph: 'الاسم أو اسم الشركة',
      contact_email_ph: 'البريد الإلكتروني للتواصل',
      contact_type_remote: 'وظيفة عن بُعد / تدريب مدفوع',
      contact_type_freelance: 'مشروع فريلانس',
      contact_type_collab: 'تعاون تقني',
      contact_msg_ph: 'اكتب نبذة عن الوظيفة أو المشروع أو المدة المطلوبة...',
      contact_send_btn: 'إرسال عبر تطبيق البريد',
      contact_copy_brief: 'نسخ الرسالة',

      // Footer
      footer_cta: 'جاهز لتقديم قيمة حقيقية لفريقكم.',
      footer_status: 'متاح للعمل عن بُعد ومشاريع الفريلانس',
      footer_bio:
        'مطور ويب وجوال متكامل (تخرج 2027) متخصص في بناء تطبيقات React و Laravel و Flutter و Python بجودة عالية.',
      footer_connect: 'روابط التواصل المباشر',
      footer_role: 'جاهز للعمل عن بُعد والفريلانس • دفعة 2027',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: savedLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
