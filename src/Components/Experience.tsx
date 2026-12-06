import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import * as MdIcons from 'react-icons/md';
import { SiGooglemarketingplatform, SiWordpress } from 'react-icons/si';
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import './Experience.css';

export const Experience = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const RESUME_DATA = [
    {
      id: 1,
      icon: <MdIcons.MdBusinessCenter />,
      period: t('exp_1_period'),
      title: t('exp_1_title'),
      sub: t('exp_1_role'),
      desc: t('exp_1_desc'),
      url: 'https://www.anepme.dz/',
      highlight: true,
    },
    {
      id: 2,
      icon: <MdIcons.MdCode />,
      period: t('exp_2_period'),
      title: t('exp_2_title'),
      sub: t('exp_2_role'),
      desc: t('exp_2_desc'),
      url: 'https://www.spacesortium.com',
      highlight: false,
    },
    {
      id: 3,
      icon: <MdIcons.MdSchool />,
      period: t('exp_3_period'),
      title: t('exp_3_title'),
      sub: t('exp_3_role'),
      desc: t('exp_3_desc'),
      url: 'https://www.facebook.com/profile.php?id=100089009375724',
      highlight: false,
    },
    {
      id: 4,
      icon: <MdIcons.MdGTranslate />,
      period: t('exp_4_period'),
      title: t('exp_4_title'),
      sub: t('exp_4_role'),
      desc: t('exp_4_desc'),
      url: 'https://www.britishcouncil.dz',
      highlight: false,
    },
  ];

  return (
    <section id="experience" className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden bg-transparent">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
        <motion.div
          initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-slate-900 dark:text-white"
        >
          <div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 font-black text-[11px] uppercase tracking-[0.35em] mb-4">
            <div className="w-8 h-[1.5px] bg-cyan-500/40" />
            <span>{t('exp_kicker')}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none">
            {t('exp_title_1')}{' '}
            <span className="text-cyan-600 dark:text-cyan-400 font-light italic">
              {t('exp_title_2')}
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-slate-600 dark:text-slate-400 font-medium text-xs md:text-sm max-w-sm
            ${isRtl ? 'border-r-2 pr-4' : 'border-l-2 pl-4'}
            border-cyan-500/30`}
        >
          <p className="leading-relaxed">{t('exp_summary')}</p>
        </motion.div>
      </div>

      {/* Main Experience & Education Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {RESUME_DATA.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            viewport={{ once: true }}
          >
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="experience-card group block relative p-6 sm:p-8 rounded-3xl
                bg-white dark:bg-white/[0.02]
                border border-slate-200 dark:border-white/10
                hover:border-cyan-500/40
                shadow-sm hover:shadow-xl h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div
                  className="p-3.5 rounded-2xl text-2xl
                    bg-slate-100 dark:bg-white/5
                    text-cyan-600 dark:text-cyan-400
                    group-hover:bg-cyan-600 group-hover:text-white
                    transition-all duration-300 flex-shrink-0"
                >
                  {item.icon}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border
                    ${item.highlight
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10'
                    }`}
                  >
                    {item.period}
                  </span>
                  <FiArrowUpRight className="text-slate-400 group-hover:text-cyan-500 transition-colors" size={16} />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider">
                  {item.sub}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-medium pt-1">
                  {item.desc}
                </p>
              </div>
            </a>
          </motion.div>
        ))}
      </div>

      {/* Additional Capabilities & Online Work Readiness */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <a
            href="https://www.facebook.com/Formation.Professionnelle.UE?locale=ar_AR"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 sm:p-8 rounded-3xl
              bg-white dark:bg-white/[0.02]
              border border-slate-200 dark:border-white/10
              hover:border-cyan-500/40
              flex flex-row items-center gap-5 h-full
              transition-all shadow-sm hover:shadow-xl group"
          >
            <div className="flex -space-x-3 flex-shrink-0">
              <div
                className="w-12 h-12 rounded-2xl bg-emerald-500/10
                  flex items-center justify-center text-2xl
                  text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
              >
                <SiGooglemarketingplatform />
              </div>
              <div
                className="w-12 h-12 rounded-2xl bg-cyan-500/10
                  flex items-center justify-center text-2xl
                  text-cyan-600 dark:text-cyan-400 border border-cyan-500/20"
              >
                <SiWordpress />
              </div>
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-1">
                {t('exp_extra_1_kicker')}
              </h4>
              <p className="font-bold text-slate-900 dark:text-white text-base group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {t('exp_extra_1_title')}
              </p>
              <p className="text-[11px] text-cyan-600 dark:text-cyan-400 font-bold mt-0.5">
                {t('exp_extra_1_sub')}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium mt-2">
                {t('exp_extra_1_desc')}
              </p>
            </div>
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <a
            href="#contact"
            className="p-6 sm:p-8 rounded-3xl
              bg-gradient-to-br from-cyan-500/10 via-white to-blue-500/5
              dark:from-cyan-500/10 dark:via-white/[0.02] dark:to-blue-500/5
              border border-cyan-500/30
              flex flex-row items-center gap-5 h-full
              transition-all shadow-sm hover:shadow-xl group"
          >
            <div
              className="w-12 h-12 flex-shrink-0 rounded-2xl
                bg-cyan-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/20"
            >
              <FiCheckCircle />
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400 mb-1">
                {t('exp_extra_2_kicker')}
              </h4>
              <p className="font-bold text-slate-900 dark:text-white text-base group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {t('exp_extra_2_title')}
              </p>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                {t('exp_extra_2_sub')}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium mt-2">
                {t('exp_extra_2_desc')}
              </p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
