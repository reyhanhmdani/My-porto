import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { scrollToSection } from "../utils/scrollToSection";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesStrip() {
  const containerRef = useRef(null);
  const handleJumpProjects = (e) => {
    e.preventDefault();
    scrollToSection("#projects", { offset: 84 });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".capability-card", {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
          opacity: 0,
          y: 12,
          stagger: 0.06,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section id="stack" ref={containerRef} className="w-full bg-[#0A0A0A] text-white border-t border-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
        
        {/* Column 01: Go */}
        <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-[#121212] transition-colors group">
          <div className="flex items-center gap-2.5 text-neutral-300 group-hover:text-[#E86642] transition-colors">
            <i className="fa-brands fa-golang text-xl" aria-hidden="true"></i>
            <span className="font-mono text-[10px] tracking-widest text-neutral-400 group-hover:text-[#E86642] uppercase transition-colors">
              ENGINE 01
            </span>
          </div>
          <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white transition-colors">
            GOLANG CONCURRENCY
          </h3>
          <p className="text-xs text-neutral-400 leading-relaxed font-normal">
            High-throughput microservices, Gin router, native WebSockets, and clean 3-tier architecture.
          </p>
          <a
            href="#projects"
            onClick={handleJumpProjects}
            className="font-mono text-[10px] tracking-widest text-neutral-300 group-hover:text-[#E86642] uppercase flex items-center gap-1.5 pt-2 transition-colors"
          >
            <span>EXPLORE STACK</span>
            <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
          </a>
        </div>

        {/* Column 02: React */}
        <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-[#121212] transition-colors group">
          <div className="flex items-center gap-2.5 text-neutral-300 group-hover:text-[#E86642] transition-colors">
            <i className="fa-brands fa-react text-xl" aria-hidden="true"></i>
            <span className="font-mono text-[10px] tracking-widest text-neutral-400 group-hover:text-[#E86642] uppercase transition-colors">
              ENGINE 02
            </span>
          </div>
          <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white transition-colors">
            NEXT.JS 16 &amp; REACT 19
          </h3>
          <p className="text-xs text-neutral-400 leading-relaxed font-normal">
            App Router full-stack platforms, Server Components, Prisma ORM, and responsive zero-shift SPAs.
          </p>
          <a
            href="#projects"
            onClick={handleJumpProjects}
            className="font-mono text-[10px] tracking-widest text-neutral-300 group-hover:text-[#E86642] uppercase flex items-center gap-1.5 pt-2 transition-colors"
          >
            <span>EXPLORE STACK</span>
            <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
          </a>
        </div>

        {/* Column 03: Laravel */}
        <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-[#121212] transition-colors group">
          <div className="flex items-center gap-2.5 text-neutral-300 group-hover:text-[#E86642] transition-colors">
            <i className="fa-brands fa-laravel text-xl" aria-hidden="true"></i>
            <span className="font-mono text-[10px] tracking-widest text-neutral-400 group-hover:text-[#E86642] uppercase transition-colors">
              ENGINE 03
            </span>
          </div>
          <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white transition-colors">
            LARAVEL ENTERPRISE
          </h3>
          <p className="text-xs text-neutral-400 leading-relaxed font-normal">
            Queue background workers, Midtrans payment gateway, robust RESTful APIs &amp; Swagger docs.
          </p>
          <a
            href="#projects"
            onClick={handleJumpProjects}
            className="font-mono text-[10px] tracking-widest text-neutral-300 group-hover:text-[#E86642] uppercase flex items-center gap-1.5 pt-2 transition-colors"
          >
            <span>EXPLORE STACK</span>
            <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
          </a>
        </div>

        {/* Column 04: Postgres & Docker */}
        <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-[#121212] transition-colors group">
          <div className="flex items-center gap-2.5 text-neutral-300 group-hover:text-[#E86642] transition-colors">
            <i className="fa-solid fa-database text-lg" aria-hidden="true"></i>
            <span className="font-mono text-[10px] tracking-widest text-neutral-400 group-hover:text-[#E86642] uppercase transition-colors">
              ENGINE 04
            </span>
          </div>
          <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white transition-colors">
            DATABASE &amp; DEVOPS
          </h3>
          <p className="text-xs text-neutral-400 leading-relaxed font-normal">
            PostgreSQL &amp; MySQL indexing, Docker Alpine containerization, and WhatsApp API automation.
          </p>
          <a
            href="#projects"
            onClick={handleJumpProjects}
            className="font-mono text-[10px] tracking-widest text-neutral-300 group-hover:text-[#E86642] uppercase flex items-center gap-1.5 pt-2 transition-colors"
          >
            <span>EXPLORE STACK</span>
            <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
