import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const STANDARDS = [
  {
    icon: "fa-solid fa-bolt",
    title: "HIGH CONCURRENCY",
    desc: "Zero-downtime microservices with Go & Gin",
  },
  {
    icon: "fa-solid fa-cubes",
    title: "CLEAN ARCHITECTURE",
    desc: "Strict 3-tier separation & SOLID principles",
  },
  {
    icon: "fa-solid fa-arrows-rotate",
    title: "REAL-TIME SYNC",
    desc: "Bidirectional WebSockets & event streaming",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "DATA INTEGRITY",
    desc: "Indexed Postgres & relational schemas",
  },
  {
    icon: "fa-solid fa-box",
    title: "CONTAINERIZED",
    desc: "Lightweight Docker Alpine workloads",
  },
];

export default function TechnicalStandards() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".standard-item", {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 92%",
            toggleActions: "play none none none",
            once: true,
          },
          opacity: 0,
          stagger: 0.04,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "opacity",
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#EAE7E1] text-[#0A0A0A] border-b border-black/10 py-6 sm:py-8"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-8">
        {STANDARDS.map((std, idx) => (
          <div
            key={idx}
            className={`standard-item flex items-start gap-3 ${
              idx === 4 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <div className="w-8 h-8 rounded-sm border border-[#B53B19]/30 bg-white/40 flex items-center justify-center shrink-0 text-[#B53B19] text-sm mt-0.5">
              <i className={std.icon} aria-hidden="true"></i>
            </div>
            <div className="space-y-0.5">
              <h4 className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#0A0A0A]">
                {std.title}
              </h4>
              <p className="font-mono text-[10px] text-neutral-600 leading-tight">
                {std.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
