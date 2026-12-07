import { lazy, Suspense } from "react";
import { motion } from "motion/react";
import { HERO_METRICS } from "../data/profile";
import { CV_URL } from "../constants/links";
import { scrollToSection } from "../utils/scrollToSection";

const HeroScene3D = lazy(() => import("./HeroScene3D"));

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function Hero() {
  const handleWorksClick = (e) => {
    e.preventDefault();
    scrollToSection("#projects", { offset: 68 });
  };

  return (
    <section
      id="home"
      className="relative w-full bg-[#070708] border-b border-white/[0.1] overflow-x-clip"
    >
      {/* Code-split Three.js 3D Architectural Field so FCP never blocks */}
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-3 sm:pt-6 pb-8 lg:pb-0">
        {/* LAYERED MAGAZINE POSTER STAGE */}
        <div className="relative min-h-[480px] lg:min-h-[630px] xl:min-h-[670px] flex flex-col justify-end">
          {/* Backdrop PORTFOLIO pinned to upper poster field behind foreground cutout */}
          <div className="relative lg:absolute lg:inset-0 flex flex-col items-center justify-start pt-1 sm:pt-2 lg:pt-1 pointer-events-none select-none overflow-hidden min-h-[280px] sm:min-h-[400px] lg:min-h-0">
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
              className="hero-backdrop-word font-poster text-[clamp(4.9rem,22.5vw,17.25rem)] leading-[0.82] tracking-[0.015em] text-[#C8161C] uppercase whitespace-nowrap text-center w-full relative z-[2]"
            >
              PORTFOLIO
            </motion.span>

            {/* Subtle Crimson Atmospheric Depth Glow Behind Portrait */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-x-0 bottom-8 h-[420px] bg-[radial-gradient(ellipse_44%_50%_at_50%_46%,rgba(200,22,28,0.18)_0%,transparent_72%)] z-[5]"
            />

            {/* Centered Studio Alpha-Matte Portrait overlapping PORTFOLIO lettering */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.78, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="hero-portrait relative lg:absolute lg:inset-x-0 lg:bottom-0 flex justify-center items-end z-10 -mt-12 sm:-mt-20 lg:mt-0"
            >
              <img
                src="/images/raihan-cutout.png"
                alt="Raihan Hamdani — Full-Stack Software Engineer"
                width={520}
                height={680}
                loading="eager"
                decoding="sync"
                className="w-[225px] sm:w-[295px] lg:w-[390px] xl:w-[425px] max-h-[295px] sm:max-h-[400px] lg:max-h-[550px] xl:max-h-[590px] object-contain object-bottom"
              />
            </motion.div>

            {/* Bottom studio void fade merging soft lower suit seamlessly into canvas */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 sm:h-40 lg:h-48 bg-gradient-to-t from-[#070708] via-[#070708]/75 to-transparent z-20"
            />
          </div>

          {/* FOREGROUND EDITORIAL OVERLAY GRID */}
          <div className="relative z-30 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end pt-4 lg:pt-48 lg:pb-10">
            {/* LEFT COLUMN: Signature Greeting + Stacked Name + Role + CTA */}
            <div className="lg:col-span-4 space-y-3.5">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
              >
                <span className="font-script text-[1.95rem] sm:text-[2.35rem] leading-none text-[#F4F3F0] block mb-1">
                  Hello, I&apos;m
                </span>
                <h1 className="font-poster text-[clamp(3rem,5.4vw,4.85rem)] leading-[0.86] tracking-[0.02em] text-[#F4F3F0] uppercase">
                  <span className="block">Raihan</span>
                  <span className="block">Hamdani</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT_EXPO }}
                className="font-poster text-xl sm:text-2xl tracking-[0.05em] uppercase text-[#F24A4F] leading-none pt-1"
              >
                Full-Stack Software Engineer
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT_EXPO }}
                className="text-xs sm:text-[13px] text-[#B8B4AE] leading-relaxed max-w-[38ch] text-pretty-body"
              >
                Building production Next.js 16 platforms, concurrent Go microservices, and scalable Laravel systems engineered to hold under real traffic.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#projects"
                  onClick={handleWorksClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8161C] hover:bg-[#DC2026] text-white text-xs font-bold uppercase tracking-[0.14em] rounded-[3px] transition-colors"
                >
                  <span>Selected Works</span>
                  <i className="fa-solid fa-arrow-down text-[10px]" aria-hidden="true" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:border-white/50 text-[#F4F3F0] text-xs font-semibold uppercase tracking-[0.14em] rounded-[3px] transition-colors"
                >
                  <span>Curriculum Vitae</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-[#A4A19B]" aria-hidden="true" />
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.46 }}
                className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#A4A19B] pt-1"
              >
                <i className="fa-solid fa-location-dot text-[#F24A4F] text-xs" aria-hidden="true" />
                <span>Indonesia — Remote &amp; On-Site Ready</span>
              </motion.div>
            </div>

            {/* CENTER SPACER FOR PORTRAIT ON DESKTOP */}
            <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

            {/* RIGHT COLUMN: Editorial Note + Real Quantitative Engineering Proof */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="lg:col-span-4 flex flex-col justify-between lg:items-end gap-8 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/[0.1]"
            >
              <div className="flex items-start gap-2.5 max-w-[24ch] lg:text-right lg:flex-row-reverse">
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full border border-white/25 text-[#F4F3F0] flex items-center justify-center text-xs shrink-0 mt-0.5"
                >
                  +
                </span>
                <p className="text-xs text-[#A4A19B] leading-snug text-pretty-body">
                  Turning complex domain logic into clean, observable software.
                </p>
              </div>

              <dl className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-4 w-full lg:w-auto lg:text-right">
                {HERO_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-1 lg:gap-3"
                  >
                    <dt className="order-2 lg:order-1 text-[10px] uppercase tracking-[0.12em] text-[#A4A19B] leading-tight whitespace-pre-line">
                      {metric.label}
                    </dt>
                    <dd className="order-1 lg:order-2 font-poster text-3xl sm:text-4xl lg:text-[2.6rem] leading-none text-[#F24A4F] tabular-nums">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
