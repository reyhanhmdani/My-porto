import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LINKEDIN_URL } from "../constants/links";
import { scrollToSection } from "../utils/scrollToSection";

gsap.registerPlugin(ScrollTrigger);

export default function StoryManifesto() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
        });

        tl.from(".profile-title-line", {
          yPercent: 100,
          opacity: 0,
          stagger: 0.08,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
        })
          .from(
            [".profile-narrative p", ".profile-cta a"],
            {
              opacity: 0,
              y: 12,
              stagger: 0.06,
              duration: 0.45,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            "-=0.35"
          )
          .from(
            ".dossier-frame",
            {
              opacity: 0,
              y: 20,
              duration: 0.6,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            "-=0.4"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="profile"
      className="w-full bg-[#EAE7E1] text-[#0A0A0A] py-16 sm:py-24 border-b border-black/10 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Editorial Narrative */}
        <div className="lg:col-span-6 space-y-6">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#B53B19] block">
            Profile &amp; Philosophy
          </span>

          <h2 className="font-syne font-black text-[clamp(1.85rem,8.4vw,3.5rem)] lg:text-[clamp(2rem,3.6vw,3.15rem)] tracking-[-0.03em] uppercase leading-[0.94] text-[#0A0A0A]">
            <div className="overflow-hidden">
              <span className="profile-title-line block">PRECISION.</span>
            </div>
            <div className="overflow-hidden">
              <span className="profile-title-line block">RESILIENCE.</span>
            </div>
            <div className="overflow-hidden">
              <span className="profile-title-line block">MASTERY.</span>
            </div>
          </h2>

          <div className="profile-narrative space-y-3 font-sans text-xs sm:text-sm text-neutral-800 leading-relaxed max-w-[60ch] font-normal">
            <p>
              Saya adalah <strong>Full-Stack Software Engineer</strong> yang berfokus pada rekayasa backend performa tinggi (<strong>Go, Gin</strong>), sistem web enterprise yang scalable (<strong>Laravel</strong>), dan antarmuka web modern yang responsif (<strong>React</strong>).
            </p>
            <p className="text-neutral-700">
              Bagi saya, rekayasa perangkat lunak bukan sekadar membuat fitur berjalan, melainkan membangun arsitektur 3-tier yang kokoh, kueri database yang teroptimasi, dan integrasi real-time yang terbukti tangguh di bawah beban production nyata.
            </p>
          </div>

          <div className="profile-cta pt-2 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#projects", { offset: 84 });
              }}
              className="inline-block px-7 py-3.5 bg-[#0A0A0A] text-white font-mono text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-neutral-800 transition-all shadow-md active:scale-95"
            >
              Explore Works
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent border border-black/30 text-[#0A0A0A] font-mono text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-black/5 transition-all active:scale-95"
            >
              <i className="fa-brands fa-linkedin text-sm" aria-hidden="true"></i>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Column: Cinematic Editorial Portrait with CSS View-Timeline Window Parallax */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="dossier-frame relative w-full max-w-[440px] bg-[#0A0A0A] p-2.5 sm:p-3 rounded-sm border border-black/20 shadow-2xl overflow-hidden group">
            {/* Top Dossier Meta Bar */}
            <div className="flex items-center justify-between pb-2.5 px-2 border-b border-white/10 text-neutral-400 font-mono text-[10px]">
              <span className="text-white font-bold tracking-wider uppercase">Raihan Hamdani</span>
              <span className="text-neutral-400 font-mono">INDONESIA</span>
            </div>

            {/* Cinematic Portrait Frame */}
            <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-sm mt-2 bg-[#0A0A0A] border border-white/10">
              <img
                src="/images/raihan-profile.jpg"
                alt="Raihan Hamdani - Full-Stack Software Engineer"
                className="portrait-parallax-img w-full h-full object-cover object-[center_18%] filter grayscale contrast-125 brightness-[0.82] group-hover:brightness-95 group-hover:contrast-115 transition-[filter] duration-700 will-change-transform"
              />
              {/* Cinematic Noir Vignette & Bottom Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/20 pointer-events-none" />
              
              {/* Bottom Editorial Badge Overlay */}
              <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-end justify-between gap-2 font-mono text-white z-10">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400">Full-Stack Engineer</p>
                  <h4 className="font-syne font-black text-sm text-white uppercase tracking-tight whitespace-nowrap">Raihan Hamdani</h4>
                </div>
                <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded-sm bg-white/15 backdrop-blur-md border border-white/20 text-neutral-200 uppercase tracking-wider font-semibold whitespace-nowrap shrink-0">
                  Go · Laravel · React
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
