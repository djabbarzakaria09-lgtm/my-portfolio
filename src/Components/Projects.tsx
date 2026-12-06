import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FiGithub,
  FiLayers,
  FiPlay,
  FiX,
  FiExternalLink,
  FiCheck,
  FiCode,
} from 'react-icons/fi';
import './Projects.css';

type Category = 'all' | 'fullstack' | 'frontend' | 'mobile' | 'realtime';

interface Project {
  id: number;
  title: string;
  category: Exclude<Category, 'all'>;
  featured?: boolean;
  image: string;
  link: string;
  github: string;
  tags: string[];
  videoUrl?: string;
  highlights: {
    en: string[];
    fr: string[];
    ar: string[];
  };
}

const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: 'ANEP-Docs',
    category: 'fullstack',
    featured: true,
    image: '/images/anep-docs.png',
    link: '#',
    github: 'https://github.com/djabbarzakaria09-lgtm/Anep-docs',
    tags: ['React', 'Laravel', 'REST API', 'MySQL'],
    videoUrl: '/videos/Anep-docs.mp4',
    highlights: {
      en: [
        'Role-based corporate document upload, indexing & search',
        'Decoupled React SPA connected to secure Laravel REST APIs',
      ],
      fr: [
        'Archivage, indexation et recherche sécurisée par rôles',
        'Frontend React connecté à une API REST Laravel sécurisée',
      ],
      ar: [
        'رفع وفهرسة وبحث آمن للمستندات حسب صلاحيات المستخدم',
        'واجهة React مرتبطة بواجهات برمجة Laravel REST API',
      ],
    },
  },
  {
    id: 2,
    title: 'Academic System',
    category: 'fullstack',
    featured: true,
    image: 'https://i.postimg.cc/J0bXjN4s/Screenshot-2026-12-03-200719.png',
    link: '#',
    github: 'https://github.com/djabbarzakaria09-lgtm/academic-system',
    tags: ['PHP', 'Laravel', 'MySQL', 'RBAC'],
    videoUrl: '/videos/academic.mp4',
    highlights: {
      en: [
        'Multi-role dashboards for admins, instructors & students',
        'Relational MySQL schema for enrollments, courses & reports',
      ],
      fr: [
        'Tableaux de bord multi-rôles (admin, enseignants, étudiants)',
        'Base MySQL relationnelle pour cours, inscriptions et rapports',
      ],
      ar: [
        'لوحات تحكم متعددة الصلاحيات للإدارة والأساتذة والطلبة',
        'قاعدة بيانات MySQL مترابطة لإدارة التسجيلات والتقارير',
      ],
    },
  },
  {
    id: 3,
    title: 'Supermarket Store',
    category: 'frontend',
    featured: true,
    image: 'https://i.postimg.cc/905wf1gY/Screenshot-2026-02-20-164149.png',
    link: 'https://zakaria-supermarket.netlify.app',
    github: 'https://github.com/djabbarzakaria09-lgtm/supermarket-frontend',
    tags: ['React', 'Tailwind CSS', 'E-Commerce'],
    videoUrl: '/videos/store.mp4',
    highlights: {
      en: [
        'Live deployed storefront with instant category & search filters',
        'Interactive shopping cart state & mobile-first layout',
      ],
      fr: [
        'Boutique déployée en ligne avec filtres et recherche rapides',
        'Gestion dynamique du panier et design mobile-first',
      ],
      ar: [
        'متجر منشور أونلاين مع تصفية وبحث فوري في المنتجات',
        'إدارة تفاعلية لسلة المشتريات وتصميم متجاوب للهاتف',
      ],
    },
  },
  {
    id: 4,
    title: 'Company Website',
    category: 'frontend',
    image: 'https://i.postimg.cc/JtwYT32N/Screenshot-2026-02-23-120043.png',
    link: '#',
    github: 'https://github.com/djabbarzakaria09-lgtm/company-website',
    tags: ['React', 'WordPress API', 'SEO'],
    videoUrl: '/videos/company.mp4',
    highlights: {
      en: [
        'Headless WordPress CMS content fetched via REST API',
        'Fast corporate landing pages built for brand credibility',
      ],
      fr: [
        'Contenu WordPress Headless consommé via API REST',
        'Pages corporate rapides conçues pour la crédibilité client',
      ],
      ar: [
        'إدارة محتوى مرنة عبر WordPress Headless REST API',
        'صفحات تعريفية سريعة مهيأة لثقة العملاء ومحركات البحث',
      ],
    },
  },
  {
    id: 5,
    title: 'InvoicePro',
    category: 'fullstack',
    image: 'https://i.postimg.cc/3wt99Qhj/Screenshot-2026-06-29-142203.png',
    link: '#',
    github: 'https://github.com/djabbarzakaria09-lgtm/invoicepro',
    tags: ['Laravel', 'PHP', 'MySQL', 'Billing'],
    videoUrl: '/videos/invoicepro.mp4',
    highlights: {
      en: [
        'Structured invoice creation, client records & payment status tracking',
        'Clean MVC Laravel architecture with reusable service logic',
      ],
      fr: [
        'Création de factures, gestion clients et suivi des paiements',
        'Architecture MVC Laravel propre et logique métier modulaire',
      ],
      ar: [
        'إنشاء الفواتير وإدارة بيانات العملاء ومتابعة حالات الدفع',
        'هيكلة Laravel MVC نظيفة وقابلة للتوسع',
      ],
    },
  },
  {
    id: 6,
    title: 'Interview Coach',
    category: 'realtime',
    image: 'https://i.postimg.cc/pXk9mWJ7/Screenshot-2026-06-29-142559.png',
    link: '#',
    github: 'https://github.com/djabbarzakaria09-lgtm/interview-coach',
    tags: ['React', 'Laravel', 'WebSockets'],
    highlights: {
      en: [
        'Live interactive interview simulation & session state updates',
        'Full-stack React frontend paired with Laravel event broadcasting',
      ],
      fr: [
        'Simulation interactive d’entretiens avec mises à jour en direct',
        'Frontend React couplé à la diffusion d’événements Laravel',
      ],
      ar: [
        'جلسات تدريب تفاعلية على مقابلات العمل بتحديثات فورية',
        'ربط واجهة React مع بث الأحداث الفوري عبر Laravel',
      ],
    },
  },
  {
    id: 7,
    title: 'Movie App',
    category: 'mobile',
    featured: true,
    image: 'https://i.postimg.cc/Dy92TRrR/Screenshot-2026-12-03-115226.png',
    link: '#',
    github: 'https://github.com/djabbarzakaria09-lgtm/movie_app',
    tags: ['Flutter', 'Dart', 'Firebase', 'TMDB API'],
    videoUrl: '/videos/movie_app.mp4',
    highlights: {
      en: [
        'Cross-platform Flutter & Dart UI powered by live TMDB API data',
        'Firebase integration for user authentication and saved watchlists',
      ],
      fr: [
        'Interface multiplateforme Flutter & Dart alimentée par l’API TMDB',
        'Intégration Firebase pour l’authentification et les favoris',
      ],
      ar: [
        'واجهة جوال متعددة المنصات بـ Flutter و Dart متصلة بـ TMDB API',
        'دمج Firebase للمصادقة وحفظ قوائم الأفلام المفضلة',
      ],
    },
  },
  {
    id: 8,
    title: 'Shadow Seekers',
    category: 'realtime',
    image: 'https://i.postimg.cc/x8NFyptN/Screenshot-2026-02-23-121033.png',
    link: '#',
    github: 'https://github.com/djabbarzakaria09-lgtm/shadow-seekers',
    tags: ['React', 'Laravel', 'WebSockets'],
    videoUrl: '/videos/game.mp4',
    highlights: {
      en: [
        'Real-time multiplayer state synchronization via WebSockets',
        'Low-latency room management and interactive game UI',
      ],
      fr: [
        'Synchronisation multijoueur en temps réel via WebSockets',
        'Gestion des salons à faible latence et interface interactive',
      ],
      ar: [
        'مزامنة فورية لحالة اللعب الجماعي عبر WebSockets',
        'إدارة غرف اللعب بزمن استجابة منخفض وواجهة تفاعلية',
      ],
    },
  },
];

export const Projects = () => {
  const { t, i18n } = useTranslation();
  const lang = (['en', 'fr', 'ar'].includes(i18n.language) ? i18n.language : 'en') as
    | 'en'
    | 'fr'
    | 'ar';
  const isRtl = lang === 'ar';

  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedVideo, setSelectedVideo] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categories: { id: Category; label: string; count: number }[] = useMemo(
    () => [
      { id: 'all', label: t('filter_all'), count: PROJECTS_DATA.length },
      {
        id: 'fullstack',
        label: t('filter_fullstack'),
        count: PROJECTS_DATA.filter((p) => p.category === 'fullstack').length,
      },
      {
        id: 'frontend',
        label: t('filter_frontend'),
        count: PROJECTS_DATA.filter((p) => p.category === 'frontend').length,
      },
      {
        id: 'mobile',
        label: t('filter_mobile'),
        count: PROJECTS_DATA.filter((p) => p.category === 'mobile').length,
      },
      {
        id: 'realtime',
        label: t('filter_realtime'),
        count: PROJECTS_DATA.filter((p) => p.category === 'realtime').length,
      },
    ],
    [t]
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'all'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="projects" className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
        <motion.div
          initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 font-bold text-[11px] uppercase tracking-[0.35em] mb-4">
            <div className="w-8 h-[1.5px] bg-cyan-500/40" />
            <FiLayers size={13} />
            <span>{t('projects_kicker')}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none mb-3">
            {t('projects_title_1')}{' '}
            <span className="text-cyan-600 dark:text-cyan-400 font-light italic">
              {t('projects_title_2')}
            </span>
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-xl font-medium">
            {t('projects_subtitle')}
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 border
                  ${isSelected
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-lg shadow-cyan-500/20'
                    : 'bg-white dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-cyan-500/40'
                  }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black
                  ${isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`group flex flex-col rounded-3xl overflow-hidden
                bg-white dark:bg-white/[0.02]
                border border-slate-200 dark:border-white/10
                hover:border-cyan-500/45 shadow-sm hover:shadow-2xl transition-all duration-300
                ${project.featured && activeCategory === 'all' && idx === 0 ? 'lg:col-span-2' : ''}`}
            >
              {/* Thumbnail */}
              <div
                className={`relative overflow-hidden bg-slate-100 dark:bg-slate-900/70
                ${project.featured && activeCategory === 'all' && idx === 0 ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[16/10]'}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <FiCode size={11} className="text-cyan-400" />
                    {String(project.id).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span className="px-2.5 py-1 rounded-full bg-cyan-500/90 text-[10px] font-black text-white uppercase tracking-wider shadow">
                        {t('Featured')}
                      </span>
                    )}
                    {project.link !== '#' && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 text-[10px] font-black text-white uppercase tracking-wider shadow">
                        Live
                      </span>
                    )}
                  </div>
                </div>

                {/* Play Button Overlay for Video Demo */}
                {project.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setSelectedVideo({ url: project.videoUrl!, title: project.title })}
                    aria-label={`Watch ${project.title} demo`}
                    className="absolute inset-0 flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="w-14 h-14 bg-cyan-600/95 hover:bg-cyan-500 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/40 transition-transform group-hover:scale-110">
                      <FiPlay size={22} className="text-white ml-0.5" />
                    </div>
                  </button>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="space-y-3.5">
                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full
                          text-[10px] font-bold text-cyan-700 dark:text-cyan-300 uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title & Summary */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                      {t(`ProjectDesc${project.id}`)}
                    </p>
                  </div>

                  {/* Engineering Highlights */}
                  <ul className="space-y-1.5 pt-1">
                    {project.highlights[lang].map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium"
                      >
                        <FiCheck className="text-cyan-500 mt-0.5 flex-shrink-0" size={13} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100 dark:border-white/10">
                  {project.link !== '#' && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-full
                        bg-emerald-600 hover:bg-emerald-500 text-white
                        text-[11px] font-bold uppercase tracking-wider transition-all shadow-md"
                    >
                      <FiExternalLink size={13} />
                      <span>{t('LiveDemo')}</span>
                    </a>
                  )}

                  {project.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedVideo({ url: project.videoUrl!, title: project.title })}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-full
                        bg-cyan-600 hover:bg-cyan-500 text-white
                        text-[11px] font-bold uppercase tracking-wider transition-all shadow-md shadow-cyan-500/20"
                    >
                      <FiPlay size={12} />
                      <span>{t('WatchDemo')}</span>
                    </button>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-full
                      bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10
                      border border-slate-200 dark:border-white/10 hover:border-cyan-500/40
                      text-slate-700 dark:text-slate-200
                      text-[11px] font-bold uppercase tracking-wider transition-all"
                  >
                    <FiGithub size={13} />
                    <span>{t('Source')}</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Video Demo Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className="w-full max-w-5xl flex items-center justify-between mb-3 px-2"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-white font-bold text-sm sm:text-base">{selectedVideo.title}</span>
              <button
                type="button"
                aria-label="Close video"
                className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
                onClick={() => setSelectedVideo(null)}
              >
                <FiX size={20} />
              </button>
            </div>

            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-5xl aspect-video bg-black rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={selectedVideo.url}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
