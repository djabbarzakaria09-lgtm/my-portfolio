import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaReact, FaLaravel, FaPhp, FaGithub, FaDocker, FaJava, FaWordpress, FaPython } from 'react-icons/fa';
import {
  SiTypescript,
  SiTailwindcss,
  SiMysql,
  SiPostman,
  SiJavascript,
  SiFramer,
  SiCplusplus,
  SiGoogleads,
  SiFlutter,
} from 'react-icons/si';
import { FiLayers, FiMonitor, FiSmartphone, FiGlobe } from 'react-icons/fi';
import './Skills.css';

export const Skills = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const SKILLS_DATA = [
    {
      label: t('Frontend'),
      items: [
        { name: 'React.js', icon: <FaReact />, color: '#61DAFB' },
        { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
        { name: 'Flutter', icon: <SiFlutter />, color: '#38BDF8' },
        { name: 'Tailwind', icon: <SiTailwindcss />, color: '#06B6D4' },
        { name: 'JavaScript', icon: <SiJavascript />, color: '#EAB308' },
        { name: 'Framer', icon: <SiFramer />, color: '#22d3ee' },
      ],
    },
    {
      label: t('Backend'),
      items: [
        { name: 'Laravel', icon: <FaLaravel />, color: '#FF2D20' },
        { name: 'Python', icon: <FaPython />, color: '#3776AB' },
        { name: 'PHP', icon: <FaPhp />, color: '#777BB4' },
        { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
        { name: 'Java', icon: <FaJava />, color: '#ED8B00' },
        { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
      ],
    },
    {
      label: t('Tools'),
      items: [
        { name: 'GitHub', icon: <FaGithub />, color: '#64748b' },
        { name: 'Docker', icon: <FaDocker />, color: '#2496ED' },
        { name: 'Postman', icon: <SiPostman />, color: '#FF6C37' },
        { name: 'WordPress', icon: <FaWordpress />, color: '#21759B' },
        { name: 'SEO / Ads', icon: <SiGoogleads />, color: '#4285F4' },
      ],
    },
  ];

  const SERVICES = [
    {
      icon: <FiLayers size={20} />,
      title: t('service_1_title'),
      desc: t('service_1_desc'),
    },
    {
      icon: <FiMonitor size={20} />,
      title: t('service_2_title'),
      desc: t('service_2_desc'),
    },
    {
      icon: <FiSmartphone size={20} />,
      title: t('service_3_title'),
      desc: t('service_3_desc'),
    },
    {
      icon: <FiGlobe size={20} />,
      title: t('service_4_title'),
      desc: t('service_4_desc'),
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto bg-transparent">
      {/* Header */}
      <div className={`flex flex-col mb-12 md:mb-16 ${isRtl ? 'items-start text-right' : 'items-start text-left'}`}>
        <motion.div
          initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 font-bold text-[11px] uppercase tracking-[0.35em] mb-4"
        >
          <div className="w-8 h-[1.5px] bg-cyan-500/40" />
          {t('skills_kicker')}
        </motion.div>

        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 dark:text-white leading-none mb-4">
          {t('skills_title_1')}{' '}
          <span className="text-cyan-600 dark:text-cyan-400 font-light italic">
            {t('skills_title_2')}
          </span>
        </h2>

        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-2xl font-medium">
          {t('skills_subtitle')}
        </p>
      </div>

      {/* Core Stack Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-16">
        {SKILLS_DATA.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            viewport={{ once: true }}
            className="skills-card relative p-6 sm:p-8 rounded-3xl
              bg-white dark:bg-white/[0.02]
              border border-slate-200 dark:border-white/10
              hover:border-cyan-500/40
              shadow-sm hover:shadow-xl"
          >
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-7 flex items-center gap-2.5">
              <span className="w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_8px_#22d3ee] flex-shrink-0" />
              <span>{group.label}</span>
            </h3>

            <div className="grid grid-cols-3 gap-y-6 gap-x-2">
              {group.items.map((skill) => (
                <div
                  key={skill.name}
                  className="skill-item flex flex-col items-center justify-center gap-2 cursor-default"
                >
                  <div
                    style={{ color: skill.color }}
                    className="skill-icon text-3xl transition-all duration-300"
                  >
                    {skill.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 text-center leading-tight">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Services / Value Delivered */}
      <div className="pt-6 border-t border-slate-200 dark:border-white/10">
        <div className="mb-8">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400 mb-2">
            {t('services_kicker')}
          </p>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('services_title')}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-white dark:bg-white/[0.02]
                border border-slate-200 dark:border-white/10
                hover:border-cyan-500/40 transition-all shadow-sm"
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-4 border border-cyan-500/20">
                {srv.icon}
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                {srv.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {srv.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
