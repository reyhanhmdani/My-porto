import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CV_URL, EMAIL_URL, GITHUB_URL, LINKEDIN_URL } from "../constants/links";
import { scrollToSection } from "../utils/scrollToSection";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const spotlightRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-name-line", {
          yPercent: 105,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          clearProps: "transform,opacity",
        })
          .from(
            ".hero-editorial-rule",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.55,
              clearProps: "transform",
            },
            "-=0.45"
          )
          .from(
            [".hero-quote", ".hero-cta", ".hero-meta"],
            {
              y: 12,
              opacity: 0,
              stagger: 0.05,
              duration: 0.45,
              clearProps: "transform,opacity",
            },
            "-=0.35"
          );

        // Live scroll-scrubbed horizontal opposing kinetic drift across the Hero axis
        gsap.to(".hero-drift-left", {
          x: -52,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        gsap.to(".hero-drift-right", {
          x: 52,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    },
    { scope: heroRef }
  );

  // Subtle GPU-composited cursor blueprint light on pointer devices
  useEffect(() => {
    const heroEl = heroRef.current;
    const spotlightEl = spotlightRef.current;
    if (!heroEl || !spotlightEl) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer) return undefined;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    const updatePosition = () => {
      spotlightEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      rafId = null;
    };

    const handleMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      spotlightEl.style.opacity = "1";
      if (rafId === null) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const handleLeave = () => {
      spotlightEl.style.opacity = "0";
    };

    heroEl.addEventListener("pointermove", handleMove, { passive: true });
    heroEl.addEventListener("pointerleave", handleLeave, { passive: true });

    return () => {
      heroEl.removeEventListener("pointermove", handleMove);
      heroEl.removeEventListener("pointerleave", handleLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href, { offset: href === "#home" ? 0 : 84 });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full bg-[#EAE7E1] bg-blueprint-ivory text-[#0A0A0A] overflow-x-clip border-b border-black/10"
    >
      {/* Subtle Interactive Blueprint Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[540px] h-[540px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(217,78,40,0.085) 0%, rgba(217,78,40,0.025) 45%, transparent 72%)",
        }}
      />

      {/* 1. TOP EDITORIAL BAR */}
      <header className="relative z-10 hero-header w-full border-b border-black/10 bg-[#EAE7E1]/85 backdrop-blur-sm px-4 sm:px-8 lg:px-16 py-3.5 sm:py-4 flex items-center justify-between gap-3 select-none">
        {/* Left Nav Anchors */}
        <nav
          aria-label="Primary top navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 font-mono text-[11px] font-bold tracking-widest uppercase text-neutral-800"
        >
          <a href="#home" onClick={(e) => handleAnchorClick(e, "#home")} className="hover:text-black transition-colors">
            HOME
          </a>
          <a href="#profile" onClick={(e) => handleAnchorClick(e, "#profile")} className="hover:text-black transition-colors">
            PROFILE
          </a>
          <a href="#stack" onClick={(e) => handleAnchorClick(e, "#stack")} className="hover:text-black transition-colors">
            STACK
          </a>
          <a href="#projects" onClick={(e) => handleAnchorClick(e, "#projects")} className="hover:text-black transition-colors">
            WORKS
          </a>
          <a href="#experience" onClick={(e) => handleAnchorClick(e, "#experience")} className="hover:text-black transition-colors">
            CAREER
          </a>
        </nav>

        {/* Mobile/Tablet Left Badge */}
        <div className="lg:hidden flex items-center gap-1.5 font-mono text-[10px] text-neutral-700 font-bold uppercase tracking-widest">
          <span className="w-5 h-5 rounded-full bg-black text-white font-sans text-[10px] font-black flex items-center justify-center">
            RH
          </span>
          <span className="hidden sm:inline">ENGINEER</span>
        </div>

        {/* Center Brand Identity */}
        <div className="text-center">
          <a href="#home" onClick={(e) => handleAnchorClick(e, "#home")} className="inline-block group">
            <span className="font-syne font-black text-xl sm:text-3xl tracking-tight text-[#0A0A0A] block leading-none">
              REY
            </span>
            <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.25em] sm:tracking-[0.3em] text-[#B53B19] font-bold uppercase block mt-0.5 group-hover:text-black transition-colors">
              THE ENGINEER
            </span>
          </a>
        </div>

        {/* Right Utility Handles */}
        <div className="flex items-center gap-3 sm:gap-6 font-mono text-[11px] font-bold text-neutral-800 uppercase tracking-wider shrink-0">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-black transition-colors p-1"
            title="GitHub"
          >
            <i className="fa-brands fa-github text-sm" aria-hidden="true"></i>
            <span className="hidden sm:inline">GITHUB</span>
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-black transition-colors p-1"
            title="LinkedIn"
          >
            <i className="fa-brands fa-linkedin text-sm text-[#0A66C2]" aria-hidden="true"></i>
            <span className="hidden sm:inline">LINKEDIN</span>
          </a>
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 bg-[#0A0A0A] text-white rounded-sm font-mono text-[10px] sm:text-[11px] font-bold tracking-widest uppercase transition-all duration-200 hover:bg-neutral-800 active:scale-95 shadow-sm whitespace-nowrap"
            title="Download Curriculum Vitae (CV)"
          >
            <span className="hidden sm:inline">DOWNLOAD </span>
            <span>CV</span>
            <i className="fa-solid fa-arrow-down text-[9px] transition-transform duration-200 group-hover:translate-y-0.5 text-neutral-300 group-hover:text-white" aria-hidden="true"></i>
          </a>
        </div>
      </header>

      {/* 2. ASYMMETRIC ARCHITECTURAL HERO STAGE */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pt-8 sm:pt-12 pb-10 sm:pb-14 flex flex-col justify-between min-h-[84dvh] sm:min-h-[88dvh]">
        
        {/* Top Row: Thesis Statement + Location/Availability */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <p className="hero-quote font-sans text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed max-w-[42ch]">
            Full-Stack Software Engineer building high-concurrency <strong className="font-bold text-black">Go</strong> microservices, enterprise <strong className="font-bold text-black">Laravel</strong> backends, and reactive <strong className="font-bold text-black">React</strong> applications.
          </p>

          <div className="hero-quote flex sm:flex-col sm:items-end justify-between gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-700 shrink-0">
            <span className="font-bold text-[#B53B19] border-b border-[#B53B19]/35 pb-0.5">
              Available for Roles
            </span>
            <span className="text-neutral-700">Indonesia</span>
          </div>
        </div>

        {/* Center: Calibrated Staggered Monumental Lockup (never clips at 320px–2560px) */}
        <h1 className="w-full my-auto py-8 sm:py-10 space-y-2 sm:space-y-3 overflow-hidden px-0.5">
          <span className="hero-drift-left block overflow-hidden will-change-transform">
            <span className="hero-name-line block font-syne font-black text-[clamp(2.5rem,9vw,7.4rem)] text-[#0A0A0A] tracking-[-0.03em] uppercase leading-[0.88] text-left whitespace-nowrap">
              RAIHAN
            </span>
          </span>

          {/* Architectural Hairline Rule */}
          <span className="hero-editorial-rule flex items-center gap-4 py-1 sm:py-2">
            <span className="h-[1px] flex-1 bg-black/20" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#B53B19] font-bold shrink-0">
              Go · Laravel · React
            </span>
          </span>

          <span className="hero-drift-right block overflow-hidden will-change-transform">
            <span className="hero-name-line block font-syne font-black text-[clamp(2.35rem,8.4vw,6.9rem)] text-[#0A0A0A] tracking-[-0.03em] uppercase leading-[0.9] text-right whitespace-nowrap">
              HAMDANI
            </span>
          </span>
        </h1>

        {/* Bottom: Action Strip & Engineering Metadata */}
        <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pt-5 border-t border-black/15">
          <div className="hero-cta flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => handleAnchorClick(e, "#projects")}
              className="group px-7 py-3.5 bg-[#C94320] hover:bg-[#B03718] text-white font-mono text-xs uppercase tracking-widest font-bold rounded-sm transition-all duration-200 shadow-md active:scale-95 flex items-center gap-2.5"
            >
              <span>Explore Selected Works</span>
              <span className="text-[11px] group-hover:translate-y-0.5 transition-transform" aria-hidden="true">↓</span>
            </a>
            <a
              href={EMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3.5 font-mono text-xs uppercase tracking-widest font-bold text-[#0A0A0A] hover:opacity-70 transition-opacity flex items-center gap-2 group"
            >
              <span>Get In Touch</span>
              <span className="text-[10px] group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-meta text-left sm:text-right font-mono text-xs tracking-wider text-[#1a1a1a] space-y-1">
            <p className="font-bold text-[11px] uppercase tracking-widest text-[#0A0A0A]">
              Fullstack Software Engineer
            </p>
            <p className="text-neutral-600 text-[11px]">
              Production Systems · Est. 2022
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
