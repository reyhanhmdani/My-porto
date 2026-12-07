import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { FILTER_TABS, PROJECTS } from "../data/projects";

const ProjectCaseModal = lazy(() => import("./ProjectCaseModal"));

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function Projects() {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState("all");
  const [activeProject, setActiveProject] = useState(null);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [autoplayPaused, setAutoplayPaused] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const visibleProjects = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.stack === filter);
  }, [filter]);

  const canLoop = visibleProjects.length >= 4;
  const isSingle = visibleProjects.length === 1;

  // Start 3s autoplay only when Selected Projects enters viewport so 01 KaryaFlow greets visitor first
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause/resume 3s autoplay cleanly based on viewport visibility, modal open, and Pause button
  useEffect(() => {
    if (!swiperInstance?.autoplay) return;
    if (!inView || autoplayPaused || activeProject || visibleProjects.length <= 1) {
      swiperInstance.autoplay.stop();
    } else {
      swiperInstance.autoplay.start();
    }
  }, [swiperInstance, inView, autoplayPaused, activeProject, visibleProjects.length]);

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  const handleCardSelect = (project, idx) => {
    if (idx !== activeIndex && swiperInstance && !isSingle) {
      if (canLoop) {
        swiperInstance.slideToLoop(idx);
      } else {
        swiperInstance.slideTo(idx);
      }
      return;
    }
    setActiveProject(project);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="scroll-mt-16 w-full border-b border-white/[0.1] bg-[#070708] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
        {/* Section Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-white/[0.1]"
        >
          <h2 className="font-poster text-4xl sm:text-5xl tracking-[0.02em] text-[#F4F3F0] uppercase leading-none text-balance-heading">
            Selected Projects
          </h2>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-4">
            {/* Motion Layout-Animated Technology Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by primary technology"
              className="flex flex-wrap items-center gap-1"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = filter === tab.id;
                const count =
                  tab.id === "all"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.stack === tab.id).length;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`relative px-2.5 py-1.5 rounded-[2px] text-[11px] font-medium uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? "text-white font-semibold"
                        : "text-[#A4A19B] hover:text-[#F4F3F0] bg-[#0D0D10] border border-white/[0.08]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-filter-active"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[2px] bg-[#C8161C]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 font-mono text-[9px] tabular-nums ${
                        isSelected ? "text-white/85" : "text-[#76736D]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom Swiper Navigation + WCAG 2.2.2 Autoplay Pause/Play Control */}
            {visibleProjects.length > 1 && (
              <div className="flex items-center gap-2 pl-2 border-l border-white/[0.1]">
                <span className="font-mono text-[11px] tabular-nums text-[#A4A19B] pr-1">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleProjects.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => setAutoplayPaused((prev) => !prev)}
                  aria-label={autoplayPaused ? "Resume 3s auto-slide" : "Pause auto-slide"}
                  title={autoplayPaused ? "Resume Autoplay" : "Pause Autoplay"}
                  className="w-8 h-8 rounded-[3px] border border-white/[0.15] bg-[#0D0D10] hover:border-[#F24A4F] text-[#A4A19B] hover:text-[#F4F3F0] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i
                    className={`fa-solid ${autoplayPaused ? "fa-play" : "fa-pause"} text-[10px]`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => swiperInstance?.slidePrev()}
                  aria-label="Previous project slide"
                  className="w-8 h-8 rounded-[3px] border border-white/[0.15] bg-[#0D0D10] hover:bg-[#C8161C] hover:border-[#C8161C] text-[#F4F3F0] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-arrow-left text-xs" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => swiperInstance?.slideNext()}
                  aria-label="Next project slide"
                  className="w-8 h-8 rounded-[3px] border border-white/[0.15] bg-[#0D0D10] hover:bg-[#C8161C] hover:border-[#C8161C] text-[#F4F3F0] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Centered Spotlight Swiper Showcase with Softened Peeking Flanks */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className={`projects-swiper projects-spotlight-swiper relative ${
            isSingle ? "max-w-xl mx-auto" : ""
          }`}
        >
          {/* Subtle edge vignettes fading flanking edges seamlessly into void */}
          {!isSingle && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-[#070708] via-[#070708]/65 to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-[#070708] via-[#070708]/65 to-transparent z-10"
              />
            </>
          )}

          <Swiper
            key={filter}
            modules={[Autoplay, Pagination, Keyboard, A11y]}
            onSwiper={(swiper) => {
              setSwiperInstance(swiper);
              setActiveIndex(swiper.realIndex ?? 0);
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex ?? swiper.activeIndex)}
            centeredSlides={true}
            loop={canLoop}
            speed={650}
            grabCursor={true}
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            autoplay={
              inView && visibleProjects.length > 1 && !autoplayPaused && !activeProject
                ? {
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            slidesPerView={isSingle ? 1 : 1.15}
            spaceBetween={14}
            breakpoints={
              isSingle
                ? undefined
                : {
                    640: { slidesPerView: 1.55, spaceBetween: 18 },
                    1024: { slidesPerView: 2.1, spaceBetween: 24 },
                  }
            }
          >
            {visibleProjects.map((project, idx) => {
              const isCenter = idx === activeIndex;
              return (
                <SwiperSlide key={project.id} className="!h-auto">
                  <article
                    className={`h-full group flex flex-col justify-between bg-[#0D0D10] rounded-[3px] overflow-hidden border transition-colors ${
                      isCenter
                        ? "border-[#F24A4F]/60 shadow-[0_24px_60px_-18px_rgba(200,22,28,0.28)]"
                        : "border-white/[0.12]"
                    }`}
                  >
                    {/* Primary Interactive Button: side cards focus to center; active card opens Modal */}
                    <button
                      type="button"
                      onClick={() => handleCardSelect(project, idx)}
                      aria-label={
                        isCenter
                          ? `Inspect ${project.title} screens and technical breakdown`
                          : `Focus ${project.title} in center`
                      }
                      className="text-left w-full flex flex-col flex-1 cursor-pointer focus-visible:outline-offset-[-2px]"
                    >
                      <div className="relative w-full aspect-[16/10] bg-[#070708] overflow-hidden border-b border-white/[0.1]">
                        <img
                          src={project.coverScreen.src}
                          alt={`${project.title} — ${project.coverScreen.caption}`}
                          loading={idx < 3 ? "eager" : "lazy"}
                          decoding="async"
                          className={`w-full h-full object-cover object-top transition-transform duration-500 ${
                            isCenter ? "group-hover:scale-[1.03]" : ""
                          }`}
                        />
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[2px] bg-black/80 border border-white/15 font-mono text-[10px] text-[#F4F3F0] tracking-wider uppercase">
                          {project.screens.length} Screens
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 flex items-center justify-between gap-3 flex-1">
                        <div className="flex items-start gap-3 min-w-0">
                          <span className="font-poster text-2xl sm:text-[1.75rem] leading-none text-[#F24A4F] tabular-nums shrink-0 pt-0.5">
                            {project.num}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-sm sm:text-base uppercase tracking-wide text-[#F4F3F0] group-hover:text-white truncate">
                              {project.title}
                            </h3>
                            <p className="text-[11px] uppercase tracking-wider text-[#A4A19B] truncate mt-0.5">
                              {project.stackLabel}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="text-[#A4A19B] group-hover:text-[#F24A4F] group-hover:translate-x-1 transition-all shrink-0"
                        >
                          <i className="fa-solid fa-arrow-right text-xs" />
                        </span>
                      </div>
                    </button>

                    {/* Separate Quick Links Footer Row */}
                    <div className="px-4 sm:px-5 py-2.5 border-t border-white/[0.08] bg-[#0A0A0C] flex items-center justify-between gap-3 text-[11px]">
                      <span className="text-[#A4A19B] truncate">{project.category}</span>
                      <div className="flex items-center gap-3 shrink-0">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} GitHub repository`}
                            className="text-[#A4A19B] hover:text-[#F4F3F0] transition-colors"
                          >
                            <i className="fa-brands fa-github text-sm" aria-hidden="true" />
                          </a>
                        )}
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[10px] uppercase tracking-wider text-[#F24A4F] hover:text-white transition-colors inline-flex items-center gap-1"
                          >
                            <span>Live</span>
                            <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </motion.div>
      </div>

      {/* Native Accessible Case Study <dialog> */}
      <Suspense fallback={null}>
        <ProjectCaseModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </Suspense>
    </section>
  );
}
