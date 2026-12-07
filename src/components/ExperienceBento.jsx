import { motion } from "motion/react";
import {
  AI_SPECIALTY,
  EXPERIENCES,
  SKILL_MATRIX,
  STATEMENT_QUOTE,
  WORK_PROCESS,
} from "../data/profile";
import { scrollToSection } from "../utils/scrollToSection";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function ExperienceBento() {
  const handleQuoteAction = (e) => {
    e.preventDefault();
    scrollToSection("#contact", { offset: 68 });
  };

  return (
    <section
      id="experience"
      className="scroll-mt-16 w-full border-b border-white/[0.1] bg-[#070708]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/[0.12] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12] bg-[#0D0D10]">
          {/* COLUMN 1: EXPERIENCE CHRONOLOGY + CORE SKILLS MATRIX */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.52, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <h2 className="font-poster text-3xl sm:text-4xl tracking-[0.02em] text-[#F4F3F0] uppercase leading-none">
                Experience &amp; Skills
              </h2>

              <div className="space-y-4">
                {EXPERIENCES.map((item) => (
                  <article
                    key={item.num}
                    className="pb-4 border-b border-white/[0.08] last:border-b-0 last:pb-0 space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-sm font-semibold text-[#F4F3F0]">
                        {item.role}
                      </h3>
                      <span className="font-mono text-[11px] text-[#F24A4F] tabular-nums shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#A4A19B]">
                      {item.org}
                    </p>
                    <p className="text-xs text-[#88857F] leading-relaxed text-pretty-body">
                      {item.desc}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Boxed Core Skills Grid */}
            <div className="space-y-3 pt-4 border-t border-white/[0.1]">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F24A4F]">
                Core Stack
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {SKILL_MATRIX.map((skill) => (
                  <li
                    key={skill}
                    className="px-2 py-2 min-h-[38px] border border-white/[0.12] bg-[#070708] text-[10px] font-medium uppercase tracking-wider text-[#F4F3F0] flex items-center justify-center text-center whitespace-nowrap rounded-[2px] hover:border-[#F24A4F]/60 transition-colors"
                  >
                    {skill}
                  </li>
                ))}
                {/* Distinct full-width AI capability tile */}
                <li className="col-span-2 sm:col-span-3 px-3 py-2.5 border border-[#F24A4F]/35 bg-[#12090B] rounded-[2px] flex items-center gap-2.5">
                  <i className="fa-solid fa-microchip text-xs text-[#F24A4F] shrink-0" aria-hidden="true" />
                  <div className="min-w-0 leading-tight">
                    <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#F4F3F0]">
                      {AI_SPECIALTY.title}
                    </span>
                    <span className="block text-[10px] text-[#A4A19B] mt-0.5">
                      {AI_SPECIALTY.subtitle}
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* COLUMN 2: CONNECTED 5-STEP ENGINEERING PROCESS */}
          <motion.div
            id="process"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.52, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="scroll-mt-16 lg:col-span-4 p-6 sm:p-8 space-y-6"
          >
            <h2 className="font-poster text-3xl sm:text-4xl tracking-[0.02em] text-[#F4F3F0] uppercase leading-none">
              Work Process
            </h2>

            <ol className="space-y-5">
              {WORK_PROCESS.map((item, idx) => (
                <li key={item.step} className="group flex items-stretch gap-3.5">
                  <span className="font-poster text-xl leading-none text-[#F24A4F] tabular-nums w-6 shrink-0 pt-2">
                    {item.step}
                  </span>

                  {/* Self-aligned icon circle + continuous vertical connector */}
                  <div className="flex flex-col items-center shrink-0">
                    <span
                      aria-hidden="true"
                      className="relative z-10 w-9 h-9 rounded-full border border-white/25 group-hover:border-[#F24A4F] bg-[#070708] text-[#F4F3F0] flex items-center justify-center shrink-0 text-xs transition-colors"
                    >
                      <i className={item.icon} />
                    </span>
                    {idx < WORK_PROCESS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="w-[1px] flex-1 mt-1 -mb-4 bg-white/[0.15]"
                      />
                    )}
                  </div>

                  <div className="space-y-0.5 min-w-0 pt-0.5 pb-1">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#F24A4F]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#A4A19B] leading-relaxed text-pretty-body">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* COLUMN 3: CRIMSON ISLAMIC PRINCIPLE & QUR'ANIC REFLECTION PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.52, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 bg-crimson-statement p-7 sm:p-9 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <span
                aria-hidden="true"
                className="font-poster text-7xl leading-[0.6] text-white/30 block select-none"
              >
                &ldquo;
              </span>

              {/* Authentic Qur'anic Arabic Script Callout */}
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-xl sm:text-[1.45rem] leading-[1.9] text-white border-r-2 border-white/40 pr-3.5 text-right"
              >
                {STATEMENT_QUOTE.arabic}
              </p>

              {/* Translation & Source Attribution */}
              <div className="space-y-1.5">
                <blockquote className="text-base sm:text-[1.08rem] font-semibold text-[#F4F3F0] leading-snug text-pretty-body">
                  &ldquo;{STATEMENT_QUOTE.translation}&rdquo;
                </blockquote>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/80 font-semibold">
                  — {STATEMENT_QUOTE.source}
                </p>
              </div>

              {/* Extended Personal Engineering Reflection */}
              <p className="text-xs sm:text-[13px] text-white/88 leading-relaxed text-pretty-body border-t border-white/15 pt-4">
                {STATEMENT_QUOTE.reflection}
              </p>

              <p className="font-script text-4xl sm:text-[2.6rem] text-white pt-1 leading-none">
                {STATEMENT_QUOTE.signature}
              </p>
            </div>

            <div className="pt-5 border-t border-white/20 flex items-center justify-between gap-4">
              <motion.a
                whileHover={{ x: 2 }}
                href="#contact"
                onClick={handleQuoteAction}
                className="group flex items-center justify-between w-full text-xs font-bold uppercase tracking-[0.14em] text-white hover:text-white/90 transition-colors"
              >
                <span>{STATEMENT_QUOTE.ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full border border-white/35 flex items-center justify-center group-hover:bg-white group-hover:text-[#860c11] transition-colors"
                >
                  +
                </span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
