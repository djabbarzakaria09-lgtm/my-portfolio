import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FiGithub,
  FiArrowUpRight,
  FiLinkedin,
  FiSend,
  FiMapPin,
  FiCopy,
  FiCheck,
  FiMessageCircle,
  FiPhone,
  FiMail,
} from 'react-icons/fi';
import './Contact.css';

const EMAIL = 'djabbarzakaria09@gmail.com';
const PHONE_DISPLAY = '+213 672 31 54 13';
const WHATSAPP_URL = 'https://wa.me/213672315413';
const LINKEDIN_URL = 'https://www.linkedin.com/in/djebbar-rabie-zakaria-3387b52a9';
const GITHUB_URL = 'https://github.com/djabbarzakaria09-lgtm';

export const Contact = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'brief' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [opportunityType, setOpportunityType] = useState('remote');
  const [message, setMessage] = useState('');

  const handleCopy = async (text: string, key: 'email' | 'phone' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const getTypeLabel = () => {
    if (opportunityType === 'freelance') return t('contact_type_freelance');
    if (opportunityType === 'collab') return t('contact_type_collab');
    return t('contact_type_remote');
  };

  const buildBriefText = () => {
    const typeLabel = getTypeLabel();
    return [
      `Type: ${typeLabel}`,
      `From: ${name || 'Not specified'} (${senderEmail || 'No email provided'})`,
      '',
      message || 'Hello Zakaria, I would like to discuss an opportunity.',
    ].join('\n');
  };

  const handleMailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${getTypeLabel()} — ${name || 'Inquiry'}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto relative bg-transparent">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="contact-container relative
          bg-white dark:bg-white/[0.02]
          border border-slate-200 dark:border-white/10
          rounded-3xl md:rounded-[2.5rem]
          p-6 sm:p-10 md:p-14 lg:p-16
          overflow-hidden shadow-xl"
      >
        <div
          className="absolute top-0 right-0 w-[320px] h-[320px]
            bg-cyan-500/10 blur-[110px] rounded-full
            -translate-y-1/2 translate-x-1/3 pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Direct Info & Channels */}
          <div className={`lg:col-span-6 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 font-black text-[11px] uppercase tracking-[0.35em]">
              <div className="w-8 h-[1.5px] bg-cyan-500/40" />
              <span>{t('contact_kicker')}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none text-slate-900 dark:text-white">
              {t('contact_title_1')} <br />
              <span className="text-cyan-600 dark:text-cyan-400 font-light italic">
                {t('contact_title_2')}
              </span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed font-medium max-w-lg">
              {t('contact_desc')}
            </p>

            {/* Status & Location */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300 font-semibold text-xs">
                <FiMapPin className="text-cyan-600 dark:text-cyan-400 flex-shrink-0" size={15} />
                <span>{t('contact_location')}</span>
              </div>
              <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981] flex-shrink-0" />
                <span>{t('contact_status')}</span>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {/* Email + Copy */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                    <FiMail className="text-cyan-600 dark:text-cyan-400" /> Email
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(EMAIL, 'email')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-colors"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <FiCheck className="text-emerald-500" size={12} /> {t('contact_copied')}
                      </>
                    ) : (
                      <>
                        <FiCopy size={12} /> {t('contact_copy_email')}
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 break-all transition-colors"
                >
                  {EMAIL}
                </a>
              </div>

              {/* WhatsApp / Phone + Copy */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                    <FiPhone className="text-emerald-500" /> WhatsApp
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PHONE_DISPLAY, 'phone')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-colors"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <FiCheck className="text-emerald-500" size={12} /> {t('contact_copied')}
                      </>
                    ) : (
                      <>
                        <FiCopy size={12} /> Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <FiMessageCircle className="text-emerald-500" size={14} />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl
                  bg-slate-50 dark:bg-white/[0.03]
                  border border-slate-200 dark:border-white/10
                  hover:border-cyan-500/50 text-slate-800 dark:text-white
                  font-bold text-xs sm:text-sm transition-all group"
              >
                <span className="flex items-center gap-2.5">
                  <FiLinkedin className="text-cyan-600 dark:text-cyan-400" size={18} />
                  <span>LinkedIn</span>
                </span>
                <FiArrowUpRight className="text-slate-400 group-hover:text-cyan-500 transition-colors" size={16} />
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl
                  bg-slate-50 dark:bg-white/[0.03]
                  border border-slate-200 dark:border-white/10
                  hover:border-cyan-500/50 text-slate-800 dark:text-white
                  font-bold text-xs sm:text-sm transition-all group"
              >
                <span className="flex items-center gap-2.5">
                  <FiGithub className="text-slate-700 dark:text-slate-200" size={18} />
                  <span>GitHub</span>
                </span>
                <FiArrowUpRight className="text-slate-400 group-hover:text-cyan-500 transition-colors" size={16} />
              </a>
            </div>
          </div>

          {/* Right Side: Quick Opportunity Form */}
          <form
            onSubmit={handleMailSubmit}
            className="lg:col-span-6 p-5 sm:p-7 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-4"
          >
            <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              {t('contact_form_title')}
            </h3>

            {/* Opportunity Type Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'remote', label: t('contact_type_remote') },
                { id: 'freelance', label: t('contact_type_freelance') },
                { id: 'collab', label: t('contact_type_collab') },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setOpportunityType(opt.id)}
                  className={`px-3 py-2.5 rounded-xl text-[11px] font-bold border transition-all text-center
                    ${opportunityType === opt.id
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                      : 'bg-white dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-cyan-500/40'
                    }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('contact_name_ph')}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#080512] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500"
              />
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder={t('contact_email_ph')}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#080512] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t('contact_msg_ph')}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#080512] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 resize-none"
            />

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                  bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider
                  transition-all shadow-lg shadow-cyan-500/20"
              >
                <FiSend size={14} />
                <span>{t('contact_send_btn')}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(buildBriefText(), 'brief')}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl
                  bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10
                  border border-slate-200 dark:border-white/10
                  text-slate-700 dark:text-slate-200 font-bold text-xs uppercase tracking-wider transition-all"
              >
                {copiedKey === 'brief' ? (
                  <>
                    <FiCheck className="text-emerald-500" size={14} />
                    <span>{t('contact_copied')}</span>
                  </>
                ) : (
                  <>
                    <FiCopy size={14} />
                    <span>{t('contact_copy_brief')}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};
