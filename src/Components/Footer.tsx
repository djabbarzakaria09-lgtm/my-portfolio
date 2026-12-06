import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiTerminal, FiMessageCircle } from 'react-icons/fi';
import './Footer.css';

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const navLinks = [
    { id: 'about', label: t('About') },
    { id: 'skills', label: t('Skills') },
    { id: 'experience', label: t('Experience') },
    { id: 'projects', label: t('Projects') },
    { id: 'contact', label: t('Contact') },
  ];

  const socials = [
    {
      icon: <FiGithub size={18} />,
      link: 'https://github.com/djabbarzakaria09-lgtm',
      label: 'GitHub',
      external: true,
    },
    {
      icon: <FiLinkedin size={18} />,
      link: 'https://www.linkedin.com/in/djebbar-rabie-zakaria-3387b52a9',
      label: 'LinkedIn',
      external: true,
    },
    {
      icon: <FiMessageCircle size={18} />,
      link: 'https://wa.me/213672315413',
      label: 'WhatsApp',
      external: true,
    },
    {
      icon: <FiMail size={18} />,
      link: 'mailto:djabbarzakaria09@gmail.com',
      label: 'Email',
      external: false,
    },
  ];

  return (
    <footer className="relative mt-16 md:mt-24 pb-10 px-4 sm:px-6 bg-transparent border-t border-slate-200 dark:border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top CTA */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-12 md:py-16 gap-6">
          <div className="flex-1">
            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-slate-900 dark:text-white mb-3"
            >
              {t('footer_cta')}
            </motion.h3>
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10B981] flex-shrink-0" />
              <p className="text-slate-600 dark:text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em]">
                {t('footer_status')}
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-4 bg-slate-900 dark:bg-white text-white dark:text-black rounded-2xl shadow-lg hover:bg-cyan-600 dark:hover:bg-cyan-500 dark:hover:text-white transition-all flex-shrink-0"
          >
            <FiArrowUp size={20} />
          </motion.button>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 py-10 border-t border-slate-200 dark:border-white/10">
          {/* Identity */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 text-lg font-black tracking-tighter text-slate-900 dark:text-white mb-3 uppercase">
              <FiTerminal className="text-cyan-600 dark:text-cyan-400" />
              ZAKARIA<span className="text-slate-400 dark:text-slate-500 font-light">.DJEBBAR</span>
            </div>
            <p
              className={`text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-xs font-medium
              ${isRtl ? 'border-r-2 pr-4' : 'border-l-2 pl-4'} border-cyan-500/30`}
            >
              {t('footer_bio')}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3.5">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Channels */}
          <div className="flex flex-col justify-center gap-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {t('footer_connect')}
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="p-3.5 bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-xl
                    text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
          <div className="text-[11px] font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase">
            © {currentYear} RABIE ZAKARIA DJEBBAR • ALGIERS
          </div>

          <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-slate-500 dark:text-slate-400 uppercase">
            <span>Full-Stack Web Developer</span>
            <span className="w-1 h-1 bg-cyan-500 rounded-full" />
            <span>{t('footer_role')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
