import React, { useMemo, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiArrowUpRight, FiMail, FiGithub, FiLinkedin, FiFileText, FiMessageCircle } from 'react-icons/fi';
import './Hero.css';

interface HeroProps {
  onPrintCV?: () => void;
  theme?: 'dark' | 'light';
}

function useTypingEffect(words: string[], typingSpeed = 75, deletingSpeed = 40, pauseMs = 2000) {
  const [state, setState] = useState({
    displayed: '',
    wordIndex: 0,
    isDeleting: false,
    prevWords: words,
  });

  if (state.prevWords !== words) {
    setState({
      displayed: '',
      wordIndex: 0,
      isDeleting: false,
      prevWords: words,
    });
  }

  useEffect(() => {
    const current = words[state.wordIndex % words.length];
    let delay = state.isDeleting ? deletingSpeed : typingSpeed;

    if (!state.isDeleting && state.displayed === current) {
      delay = pauseMs;
    } else if (state.isDeleting && state.displayed === '') {
      delay = 120;
    }

    const timer = setTimeout(() => {
      setState((prev) => {
        const word = words[prev.wordIndex % words.length];
        if (!prev.isDeleting && prev.displayed === word) {
          return { ...prev, isDeleting: true };
        }
        if (prev.isDeleting && prev.displayed === '') {
          return { ...prev, isDeleting: false, wordIndex: (prev.wordIndex + 1) % words.length };
        }
        const nextDisplayed = prev.isDeleting
          ? word.slice(0, prev.displayed.length - 1)
          : word.slice(0, prev.displayed.length + 1);
        return { ...prev, displayed: nextDisplayed };
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [state.displayed, state.isDeleting, state.wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return state.displayed;
}

export const Hero: React.FC<HeroProps> = ({ onPrintCV, theme }) => {
  const { t, i18n } = useTranslation();
  const { scrollY } = useScroll();

  const rawY = useTransform(scrollY, [0, 500], [0, 140]);
  const bgY = useSpring(rawY, { stiffness: 100, damping: 30 });

  const meteors = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${(i * 9.7 + 4) % 100}%`,
        topOffset: `${-(i * 15 + 10)}%`,
        duration: 4.5 + (i % 4),
        delay: (i * 0.7) % 6,
      })),
    []
  );

  const typingWords = useMemo(() => {
    if (i18n.language === 'ar') {
      return [
        'مطور React و Laravel و Flutter و Python',
        'بناء أنظمة شركات وتطبيقات جوال',
        'جاهز للعمل عن بُعد ومشاريع الفريلانس',
        'أحوّل المتطلبات إلى منتجات عملية',
      ];
    }
    if (i18n.language === 'fr') {
      return [
        'Développeur React, Laravel, Flutter & Python',
        'Applications Web, Mobiles & Outils Métiers',
        'Disponible pour Missions Remote & Freelance',
        'Code Propre & Interfaces Modernes',
      ];
    }
    return [
      'React, Laravel, Flutter & Python Developer',
      'Building Scalable Web & Mobile Apps',
      'Ready for Remote Teams & Freelance Work',
      'Clean Architecture • Fast Execution',
    ];
  }, [i18n.language]);

  const typedText = useTypingEffect(typingWords, 60, 28, 2100);

  const socialLinks = useMemo(
    () => [
      {
        icon: <FiGithub size={19} />,
        href: 'https://github.com/djabbarzakaria09-lgtm',
        label: 'GitHub',
        external: true,
      },
      {
        icon: <FiLinkedin size={19} />,
        href: 'https://www.linkedin.com/in/djebbar-rabie-zakaria-3387b52a9',
        label: 'LinkedIn',
        external: true,
      },
      {
        icon: <FiMessageCircle size={19} />,
        href: 'https://wa.me/213672315413',
        label: 'WhatsApp',
        external: true,
      },
      {
        icon: <FiMail size={19} />,
        href: 'mailto:djabbarzakaria09@gmail.com',
        label: 'Email',
        external: false,
      },
    ],
    []
  );

  const stats = [
    { value: t('stat_exp_value'), label: t('stat_exp_label') },
    { value: t('stat_proj_value'), label: t('stat_proj_label') },
    { value: t('stat_grad_value'), label: t('stat_grad_label') },
    { value: t('stat_lang_value'), label: t('stat_lang_label') },
  ];

  return (
    <header
      className={`hero-container relative min-h-screen flex items-center justify-center overflow-hidden
      ${theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#05020a] text-white'}`}
    >
      {/* Background Ambient & Meteors */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 pointer-events-none">
        <div
          className={`absolute top-[-12%] left-[-10%] w-[65%] h-[65%] blur-[140px] rounded-full animate-ambient-glow
          ${theme === 'light' ? 'bg-cyan-300/35' : 'bg-cyan-500/15'}`}
        />

        {meteors.map((m) => (
          <motion.div
            key={m.id}
            className={`absolute w-[1px] h-[90px] ${theme === 'light' ? 'bg-cyan-600/20' : 'bg-cyan-400/35'}`}
            style={{ left: m.left, top: m.topOffset }}
            animate={{ y: ['0vh', '150vh'], opacity: [0, 0.9, 0] }}
            transition={{
              duration: m.duration,
              repeat: Infinity,
              delay: m.delay,
              ease: 'linear',
            }}
          />
        ))}

        <div className={`hero-grid-pattern ${theme === 'light' ? 'opacity-20' : 'opacity-30'}`} />
      </motion.div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full py-10 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full flex flex-col items-center text-center"
        >
          {/* Availability Badge */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 mb-7 rounded-full
              bg-emerald-500/10 border border-emerald-500/25
              text-emerald-700 dark:text-emerald-300 text-xs font-bold tracking-wide shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
            <span>{t('HERO_BADGE')}</span>
          </div>

          {/* Monogram */}
          <div className="relative mb-6">
            <div
              className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-2xl
              ${theme === 'light' ? 'shadow-cyan-200/60' : 'shadow-cyan-500/20'}`}
            >
              <div
                className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden
                ${theme === 'light' ? 'bg-white' : 'bg-[#05020a]'}`}
              >
                <span
                  className={`text-3xl sm:text-4xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b
                  ${theme === 'light' ? 'from-slate-800 to-cyan-600' : 'from-white to-cyan-400'}`}
                >
                  DJ
                </span>
              </div>
            </div>
          </div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tighter uppercase mb-4"
          >
            <span className={`hero-name-gradient block ${theme === 'light' ? 'light-mode-name' : ''}`}>
              {t('HERO_NAME_FIRST')}
            </span>
            <span className={`hero-hollow-blue block mt-1.5 ${theme === 'light' ? 'light-mode-hollow' : ''}`}>
              {t('HERO_NAME_LAST')}
            </span>
          </motion.h1>

          {/* Static Clear Role + Typing Tagline */}
          <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300 mb-3">
            {t('HERO_SUBTITLE')}
          </p>

          <div className="mb-6 min-h-[28px] flex items-center justify-center gap-1">
            <span
              className={`font-mono text-xs sm:text-sm md:text-base font-bold
              ${theme === 'light' ? 'text-cyan-700' : 'text-cyan-400'}`}
            >
              {typedText}
            </span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
              className={`inline-block w-0.5 h-4 rounded-full
              ${theme === 'light' ? 'bg-cyan-600' : 'bg-cyan-400'}`}
            />
          </div>

          {/* Value Proposition */}
          <p
            className={`max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed mb-8 font-medium px-2
            ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}
          >
            {t('HERO_DESC')}
          </p>

          {/* 3 Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto mb-10">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest
                flex items-center justify-center gap-2 transition-all shadow-xl
                bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-500/20"
            >
              {t('view_projects')} <FiArrowUpRight size={16} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full sm:w-auto px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest
                flex items-center justify-center gap-2 transition-all shadow-lg
                ${theme === 'light'
                  ? 'bg-slate-900 hover:bg-slate-800 text-white'
                  : 'bg-white hover:bg-slate-100 text-slate-950'}`}
            >
              <FiMail size={15} /> {t('contact_me')}
            </motion.a>

            <motion.button
              type="button"
              onClick={onPrintCV}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full sm:w-auto px-7 py-4 border rounded-full font-black text-xs uppercase tracking-widest
                flex items-center justify-center gap-2 transition-all
                ${theme === 'light'
                  ? 'border-slate-300 text-slate-700 bg-white hover:border-cyan-600 hover:text-cyan-700'
                  : 'border-white/15 text-cyan-300 bg-white/[0.03] hover:border-cyan-400/50'}`}
            >
              <FiFileText size={15} /> {t('view_cv')}
            </motion.button>
          </div>

          {/* Quick Credibility Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mb-10">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="px-4 py-4 rounded-2xl bg-white/90 dark:bg-white/[0.03]
                  border border-slate-200 dark:border-white/10 shadow-sm text-center"
              >
                <div className="text-lg sm:text-xl font-black text-cyan-600 dark:text-cyan-400 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                title={link.label}
                whileHover={{ y: -3 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full
                  bg-white/90 dark:bg-white/[0.04]
                  border border-slate-200 dark:border-white/10
                  text-slate-600 dark:text-slate-300
                  hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/40
                  text-xs font-bold transition-all shadow-sm"
              >
                {link.icon}
                <span className="hidden sm:inline">{link.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </header>
  );
};
