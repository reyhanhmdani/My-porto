import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    num: "01",
    role: "Fullstack Intern",
    org: "PT. DumbWays Indonesia Teknologi",
    period: "2026 (Batch 67)",
    desc: "Intensive full-stack residency: micro-architecture, agile delivery, and built the end-to-end ReyClinic system with Go refactoring.",
    tags: ["Go (Golang)", "Gin Engine", "React 19", "WebSockets", "Clean Architecture"],
  },
  {
    num: "02",
    role: "Full-Stack Developer",
    org: "Lembaga Sayf El Falah",
    period: "2025 — 2026",
    desc: "Spearheaded internal institutional digitization, developed selfa.sch.id, and re-architected donation & CMS platforms with database optimization.",
    tags: ["Laravel 11", "MySQL Optimization", "Midtrans Gateway", "Queue Workers"],
  },
  {
    num: "03",
    role: "Meta Ads & Traffic Analytics Intern",
    org: "B_ERL Cosmetics",
    period: "2025 (Internship)",
    desc: "Managed Meta Ads campaigns, evaluated creative performance through key ad metrics (CTR, CPC), and analyzed inbound website traffic via Meta Pixel tracking.",
    tags: ["Meta Pixel", "Conversion Analytics", "Traffic Funnels", "Performance Metrics"],
  },
  {
    num: "04",
    role: "Backend Engineering Trainee",
    org: "Pondok IT Yogyakarta",
    period: "2022 — 2025",
    desc: "Mastered 3-tier clean architecture, RESTful API design in Go & PHP, Swagger/OpenAPI documentation, and relational schema optimization.",
    tags: ["Go", "PHP", "3-Tier Architecture", "REST APIs", "Relational Schemas"],
  },
];

export default function ExperienceTimeline() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".career-row", {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
          opacity: 0,
          x: -16,
          stagger: 0.08,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} id="experience" className="space-y-8 pt-6">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-xs font-bold text-[#E86642] uppercase tracking-[0.2em] block mb-1.5">
            Career Chronology
          </span>
          <h2 className="font-syne font-black text-[1.75rem] sm:text-4xl lg:text-5xl tracking-tight text-white uppercase">
            Experience &amp; Education
          </h2>
        </div>
        <p className="font-mono text-xs text-neutral-400 max-w-md leading-relaxed md:text-right font-light">
          A continuous record of engineering apprenticeships, institutional digitization, and production deliveries.
        </p>
      </div>

      {/* Architectural Ledger Rows (distinguishes timeline cadence from grid cards) */}
      <div className="divide-y divide-white/10 border-y border-white/10">
        {EXPERIENCES.map((item) => (
          <div
            key={item.num}
            className="career-row py-7 sm:py-8 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start hover:bg-white/[0.02] transition-colors group"
          >
            {/* Left Rail: Index & Period */}
            <div className="md:col-span-4 flex md:flex-col justify-between items-center md:items-start gap-2">
              <div className="flex items-center gap-3">
                <span className="font-syne font-black text-2xl text-neutral-600 group-hover:text-[#E86642] transition-colors tabular-nums">
                  {item.num}
                </span>
                <span className="font-mono text-[11px] font-semibold text-neutral-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-sm">
                  {item.period}
                </span>
              </div>
              <p className="font-mono text-xs text-neutral-300 tracking-wider uppercase font-semibold md:pt-2">
                {item.org}
              </p>
            </div>

            {/* Right Rail: Role, Impact Narrative & Tags */}
            <div className="md:col-span-8 space-y-3">
              <h3 className="font-syne font-bold text-lg sm:text-xl text-white tracking-wide uppercase">
                {item.role}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal font-sans max-w-[65ch]">
                {item.desc}
              </p>
              <div className="pt-1 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] text-neutral-300 bg-[#121212] border border-white/10 px-2.5 py-0.5 rounded-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
