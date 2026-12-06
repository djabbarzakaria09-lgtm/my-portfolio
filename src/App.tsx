import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Hero } from './Components/Hero';
import { Skills } from './Components/Skills';
import { Experience } from './Components/Experience';
import { Projects } from './Components/Projects';
import { Contact } from './Components/Contact';
import { Footer } from './Components/Footer';
import { CVTemplate } from './Components/CVTemplate';
import { useReactToPrint } from 'react-to-print';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { MdDarkMode, MdLightMode, MdDownload } from 'react-icons/md';
import { useTranslation } from 'react-i18next';
import './i18n';
import './App.css';

function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCV, setShowCV] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
    }
    return 'dark';
  });
  const [hidden, setHidden] = useState(false);
  const { t, i18n } = useTranslation();
  const { scrollY } = useScroll();
  const cvRef = useRef<HTMLDivElement>(null);

  const navItems = useMemo(
    () => [
      { id: 'about', key: 'About' },
      { id: 'skills', key: 'Skills' },
      { id: 'experience', key: 'Experience' },
      { id: 'projects', key: 'Projects' },
      { id: 'contact', key: 'Contact' },
    ],
    []
  );

  const sectionIds = useMemo(() => navItems.map((n) => n.id), [navItems]);
  const activeSection = useActiveSection(sectionIds);

  const handlePrint = useReactToPrint({
    contentRef: cvRef,
    documentTitle: 'CV_Rabie_Zakaria_Djebbar',
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() || 0;
    setHidden(latest > previous && latest > 150);
  });

  useEffect(() => {
    const isRtl = i18n.language === 'ar';
    const dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = dir;
    document.body.dir = dir;
    localStorage.setItem('theme', theme);
    localStorage.setItem('lang', i18n.language);
  }, [theme, i18n.language]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowCV(false);
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLanguage = useCallback(() => {
    const langs = ['en', 'fr', 'ar'];
    const currentIdx = langs.indexOf(i18n.language);
    const nextLang = langs[(currentIdx + 1) % langs.length];
    i18n.changeLanguage(nextLang);
  }, [i18n]);

  const isActive = (id: string) => activeSection === id;

  return (
    <div
      className={`min-h-screen transition-colors duration-500 overflow-x-hidden selection:bg-cyan-500/30
      ${theme === 'dark' ? 'bg-[#05020a] text-white' : 'bg-slate-50 text-slate-900'}`}
    >
      {/* Ambient Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[55%] h-[55%] bg-cyan-500/10 blur-[140px] rounded-full animate-ambient-glow" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[480px] h-[480px] bg-blue-600/10 blur-[140px] rounded-full" />
      </div>

      {/* Floating Navbar */}
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: -120 } }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 w-full z-[100] px-3 sm:px-6 py-3 sm:py-4"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          {/* Brand Logo — Desktop */}
          <a
            href="#about"
            className="hidden lg:flex items-center gap-2.5 px-4 py-2.5
              bg-white/85 dark:bg-[#0b0816]/85 backdrop-blur-xl
              border border-slate-200 dark:border-white/10 rounded-2xl shadow-lg"
          >
            <span className="w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_8px_#22d3ee]" />
            <span className="text-sm font-black tracking-tight uppercase leading-none text-slate-900 dark:text-white">
              {t('HERO_NAME_FIRST')}{' '}
              <span className="text-slate-400 dark:text-slate-400 font-light">{t('HERO_NAME_LAST')}</span>
            </span>
          </a>

          {/* Navigation + Controls — Desktop */}
          <div
            className="hidden lg:flex items-center gap-1
              bg-white/85 dark:bg-[#0b0816]/85 backdrop-blur-2xl
              border border-slate-200 dark:border-white/10
              p-1.5 rounded-2xl shadow-xl"
          >
            <div className="flex items-center gap-0.5 px-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider
                    transition-colors duration-200 whitespace-nowrap rounded-xl
                    ${isActive(item.id)
                      ? 'text-cyan-600 dark:text-cyan-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  {isActive(item.id) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-cyan-500/10 border border-cyan-500/25"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{t(item.key)}</span>
                </a>
              ))}
            </div>

            <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10 mx-1" />

            <button
              type="button"
              onClick={toggleLanguage}
              title="Switch Language (EN / FR / AR)"
              className="px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl
                text-slate-700 dark:text-slate-300 font-black text-[11px] uppercase
                min-w-[42px] transition-all"
            >
              {i18n.language}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all active:scale-90"
            >
              {theme === 'dark' ? (
                <MdLightMode size={19} className="text-yellow-400" />
              ) : (
                <MdDarkMode size={19} className="text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowCV(true)}
              className="flex items-center gap-1.5 bg-cyan-600 hover:bg-cyan-500
                text-white px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider
                transition-all shadow-md active:scale-95"
            >
              <MdDownload size={16} />
              <span>{t('ResumeCV')}</span>
            </button>
          </div>

          {/* Mobile Navbar */}
          <div
            className="flex lg:hidden items-center justify-between w-full gap-2
              bg-white/90 dark:bg-[#0b0816]/90 backdrop-blur-2xl
              border border-slate-200 dark:border-white/10
              px-3 py-1.5 rounded-2xl shadow-xl"
          >
            <a href="#about" className="flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_6px_#22d3ee]" />
              <span className="text-xs font-black tracking-tight uppercase text-slate-900 dark:text-white">
                ZK<span className="text-slate-400 font-light">.DJ</span>
              </span>
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLanguage}
                className="h-9 px-3 rounded-xl bg-slate-100 dark:bg-white/5
                  text-slate-700 dark:text-slate-200 font-black text-[11px] uppercase
                  hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
              >
                {i18n.language}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="h-9 w-9 flex items-center justify-center rounded-xl
                  bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
              >
                {theme === 'dark' ? (
                  <MdLightMode size={18} className="text-yellow-400" />
                ) : (
                  <MdDarkMode size={18} className="text-slate-700" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowCV(true)}
                className="h-9 flex items-center gap-1 px-3 rounded-xl
                  bg-cyan-600 hover:bg-cyan-500 text-white
                  text-[11px] font-black uppercase tracking-wider transition-all shadow"
              >
                <MdDownload size={15} />
                <span>CV</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open menu"
                className="h-9 w-9 flex items-center justify-center rounded-xl
                  bg-slate-900 dark:bg-white/10 text-white hover:bg-slate-700 dark:hover:bg-white/20 transition-all"
              >
                <HiMenuAlt3 size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`fixed inset-0 z-[200] p-8 flex flex-col items-center justify-center gap-6 backdrop-blur-3xl
              ${theme === 'dark' ? 'bg-[#05020a]/95 text-white' : 'bg-white/95 text-slate-900'}`}
          >
            <button
              type="button"
              className="absolute top-6 end-6 p-3 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-cyan-500 transition-colors"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <HiX size={28} />
            </button>

            {navItems.map((item, i) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setIsOpen(false)}
                className={`text-2xl sm:text-3xl font-black uppercase transition-colors
                  ${isActive(item.id) ? 'text-cyan-500' : 'hover:text-cyan-500'}`}
              >
                {t(item.key)}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sections */}
      <main className="relative z-10">
        <div id="about">
          <Hero onPrintCV={() => setShowCV(true)} theme={theme} />
        </div>
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      {/* Printable CV Modal */}
      <AnimatePresence>
        {showCV && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-slate-950/90 backdrop-blur-md overflow-y-auto p-4 sm:p-8 flex flex-col items-center"
            onClick={() => setShowCV(false)}
          >
            <div
              className="w-full max-w-[210mm] flex justify-between items-center mb-5 sticky top-0 bg-slate-900/95 p-4 rounded-2xl backdrop-blur-xl border border-white/10 z-[310] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h2 className="text-white font-bold text-sm sm:text-base uppercase tracking-wider">
                  Curriculum Vitae — ATS Ready
                </h2>
                <p className="text-slate-400 text-[11px] hidden sm:block">
                  Rabie Zakaria Djebbar • Full-Stack Web Developer
                </p>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
                >
                  <MdDownload size={16} /> <span>Save PDF / Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCV(false)}
                  aria-label="Close CV modal"
                  className="bg-slate-700 hover:bg-red-500 text-white p-2 rounded-xl transition-all"
                >
                  <HiX size={20} />
                </button>
              </div>
            </div>

            <div
              className="w-full overflow-x-auto pb-16 flex justify-center items-start"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white shadow-2xl rounded-sm">
                <div ref={cvRef}>
                  <CVTemplate />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
