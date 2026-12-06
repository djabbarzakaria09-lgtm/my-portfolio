import React from 'react';
import {
  FiMail,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiPhone,
  FiGlobe,
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiUser,
  FiCode,
} from 'react-icons/fi';

export const CVTemplate = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>((_, ref) => {
  const year = new Date().getFullYear();

  return (
    <div
      ref={ref}
      dir="ltr"
      className="bg-white w-[210mm] min-h-[297mm] mx-auto p-[14mm] print:m-0 print:p-[14mm] font-sans text-slate-800 shadow-none"
      style={{ color: '#1e293b', backgroundColor: '#ffffff', boxSizing: 'border-box' }}
    >
      {/* ATS-Friendly Header */}
      <header className="border-b-[3px] border-slate-900 pb-5 mb-6 flex justify-between items-end gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight uppercase text-slate-900">
            Rabie Zakaria <span className="text-cyan-600">Djebbar</span>
          </h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-600">
            Full-Stack Web & Mobile Developer (React • Laravel • Flutter • Python)
          </p>
          <p className="text-[11px] font-semibold text-emerald-700">
            Open to Remote Roles & Freelance Projects • Graduating 2027
          </p>
        </div>

        <div className="text-right space-y-1 font-medium text-[10.5px] text-slate-600">
          <div className="flex items-center justify-end gap-1.5">
            <span>djabbarzakaria09@gmail.com</span> <FiMail className="text-cyan-600" />
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <span>+213 672 31 54 13</span> <FiPhone className="text-cyan-600" />
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <span>Algiers, Algeria (UTC+1 • Remote Ready)</span> <FiMapPin className="text-cyan-600" />
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <span>github.com/djabbarzakaria09-lgtm</span> <FiGithub className="text-cyan-600" />
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <span>linkedin.com/in/djebbar-rabie-zakaria-3387b52a9</span> <FiLinkedin className="text-cyan-600" />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8 pb-6 mb-4 border-b border-slate-200">
        {/* Main Column */}
        <div className="col-span-8 space-y-6">
          {/* Profile */}
          <section>
            <div className="flex items-center gap-2.5 mb-2.5">
              <FiUser className="text-cyan-600" size={17} />
              <h2 className="text-base font-bold uppercase tracking-wide text-slate-900 border-b border-slate-200 w-full pb-1">
                Professional Summary
              </h2>
            </div>
            <p className="text-[11.5px] leading-relaxed text-slate-700 font-medium text-justify">
              Full-Stack Web & Mobile Developer with hands-on corporate apprenticeship experience building scalable applications using React, TypeScript, Laravel, Flutter, Python, and MySQL. Experienced in developing internal enterprise platforms, role-based dashboards, RESTful APIs, and responsive user interfaces. Currently completing a Higher Technician Degree in Web & Mobile Development (expected graduation 2027) and available immediately for remote engineering roles and freelance projects.
            </p>
          </section>

          {/* Work Experience */}
          <section>
            <div className="flex items-center gap-2.5 mb-3">
              <FiBriefcase className="text-cyan-600" size={17} />
              <h2 className="text-base font-bold uppercase tracking-wide text-slate-900 border-b border-slate-200 w-full pb-1">
                Work Experience
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-start mb-0.5">
                  <h3 className="text-[13px] font-bold text-slate-900">ANEP Messagerie Express</h3>
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    2024 – Present
                  </span>
                </div>
                <p className="text-[11.5px] font-semibold text-cyan-700 mb-1.5">
                  Full-Stack Developer (Apprenticeship)
                </p>
                <ul className="list-disc pl-4 space-y-1 text-[11px] leading-relaxed text-slate-700">
                  <li>Develop and maintain internal enterprise web applications using Laravel and React.</li>
                  <li>Built ANEP-Docs, a role-based document archiving and retrieval platform with REST APIs.</li>
                  <li>Collaborate on database design, validation, and operational reliability improvements.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-start mb-0.5">
                  <h3 className="text-[13px] font-bold text-slate-900">Spacesortium</h3>
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    Oct 2024 – Feb 2025
                  </span>
                </div>
                <p className="text-[11.5px] font-semibold text-cyan-700 mb-1.5">
                  Frontend Engineering Intern
                </p>
                <ul className="list-disc pl-4 space-y-1 text-[11px] leading-relaxed text-slate-700">
                  <li>Implemented responsive UI components and improved cross-device layout consistency.</li>
                  <li>Refactored frontend code for readability, maintainability, and cleaner user flows.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Selected Projects */}
          <section>
            <div className="flex items-center gap-2.5 mb-3">
              <FiCode className="text-cyan-600" size={17} />
              <h2 className="text-base font-bold uppercase tracking-wide text-slate-900 border-b border-slate-200 w-full pb-1">
                Selected Projects
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              {[
                {
                  title: 'ANEP-Docs',
                  stack: 'React, Laravel, MySQL',
                  desc: 'Enterprise document management platform with role-based permissions, indexing, and search.',
                },
                {
                  title: 'Academic System',
                  stack: 'PHP, Laravel, MySQL',
                  desc: 'Full academic portal managing student records, courses, enrollments, and reporting dashboards.',
                },
                {
                  title: 'Movie App',
                  stack: 'Flutter, Dart, Firebase, TMDB API',
                  desc: 'Cross-platform mobile app integrating Firebase auth and TMDB API for browsing and saving movies.',
                },
                {
                  title: 'Supermarket Store (Live)',
                  stack: 'React, Tailwind CSS',
                  desc: 'Responsive e-commerce storefront with category filtering & cart (zakaria-supermarket.netlify.app).',
                },
              ].map((item) => (
                <div key={item.title} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                  <h4 className="text-[11.5px] font-bold text-slate-900 mb-0.5">{item.title}</h4>
                  <p className="text-[9.5px] font-bold text-cyan-700 mb-1">{item.stack}</p>
                  <p className="text-[10px] leading-snug text-slate-600 font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Column */}
        <div className="col-span-4 space-y-6">
          {/* Education */}
          <section>
            <div className="flex items-center gap-2 mb-2.5">
              <FiBookOpen className="text-cyan-600" size={16} />
              <h2 className="text-xs font-bold uppercase tracking-wide text-slate-900 border-b border-slate-200 w-full pb-1">
                Education
              </h2>
            </div>
            <div>
              <h4 className="text-[11.5px] font-bold text-slate-900">Higher Technician Degree (TS)</h4>
              <p className="text-[10.5px] text-cyan-700 font-semibold mt-0.5">INSFP Sidi Abdellah</p>
              <p className="text-[10px] text-slate-600 mt-1">Web & Mobile Dev (React, Laravel, Flutter, Python)</p>
              <p className="text-[10px] font-semibold text-slate-500 mt-0.5">2024 – 2027 (Expected)</p>
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <div className="flex items-center gap-2 mb-2.5">
              <FiAward className="text-cyan-600" size={16} />
              <h2 className="text-xs font-bold uppercase tracking-wide text-slate-900 border-b border-slate-200 w-full pb-1">
                Technical Skills
              </h2>
            </div>
            <div className="space-y-2.5">
              <div>
                <h4 className="text-[10px] font-bold text-slate-800 uppercase">Frontend & Mobile</h4>
                <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
                  React.js, TypeScript, Flutter, Dart, JavaScript (ES6+), Tailwind CSS, Framer Motion
                </p>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-slate-800 uppercase">Backend & Data</h4>
                <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
                  Laravel, Python, PHP, MySQL, REST APIs, WebSockets, Java, C++
                </p>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-slate-800 uppercase">Tools & CMS</h4>
                <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
                  Git / GitHub, Docker, Postman, WordPress REST API, Technical SEO
                </p>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section>
            <div className="flex items-center gap-2 mb-2.5">
              <FiAward className="text-cyan-600" size={16} />
              <h2 className="text-xs font-bold uppercase tracking-wide text-slate-900 border-b border-slate-200 w-full pb-1">
                Training & Certs
              </h2>
            </div>
            <div className="space-y-2.5">
              <div>
                <h4 className="text-[10.5px] font-bold text-slate-900">Technical English</h4>
                <p className="text-[9.5px] font-medium text-slate-600 mt-0.5">
                  British Council & Insight Academy (2024)
                </p>
              </div>
              <div>
                <h4 className="text-[10.5px] font-bold text-slate-900">Digital Marketing & CMS</h4>
                <p className="text-[9.5px] font-medium text-slate-600 mt-0.5">
                  Ecole d&apos;excellence (2023)
                </p>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section>
            <div className="flex items-center gap-2 mb-2.5">
              <FiGlobe className="text-cyan-600" size={16} />
              <h2 className="text-xs font-bold uppercase tracking-wide text-slate-900 border-b border-slate-200 w-full pb-1">
                Languages
              </h2>
            </div>
            <ul className="space-y-1.5">
              {['Arabic (Native)', 'English (Professional Working)', 'French (Intermediate)'].map((lang) => (
                <li key={lang} className="text-[10px] font-medium text-slate-700 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 flex-shrink-0" />
                  {lang}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <footer className="pt-2 flex justify-between items-center text-slate-400">
        <p className="text-[8.5px] font-bold uppercase tracking-widest">© {year} Rabie Zakaria Djebbar</p>
        <div className="text-[8.5px] font-medium">Portfolio: my-portfolio-one-lac-53.vercel.app</div>
      </footer>
    </div>
  );
});

CVTemplate.displayName = 'CVTemplate';
