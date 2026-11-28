import { useState, useEffect, useRef } from "react";
import { CV_URL } from "../constants/links";
import { scrollToSection } from "../utils/scrollToSection";

const NAV_ITEMS = [
  { label: "Home", shortLabel: "Home", href: "#home", id: "home" },
  { label: "Profile", shortLabel: "Profile", href: "#profile", id: "profile" },
  { label: "Stack", shortLabel: "Stack", href: "#stack", id: "stack" },
  { label: "Works", shortLabel: "Works", href: "#projects", id: "projects" },
  { label: "Career", shortLabel: "Career", href: "#experience", id: "experience" },
  { label: "Contact", shortLabel: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [showFloatingNav, setShowFloatingNav] = useState(false);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, docHeight - windowHeight);

      // Update global scroll progress hairline directly on DOM node (zero re-render)
      if (progressBarRef.current) {
        const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      setShowFloatingNav(scrollY > 300);

      if (scrollY < 120) {
        setActiveSection("home");
        return;
      }

      if (windowHeight + scrollY >= docHeight - 60) {
        setActiveSection("contact");
        return;
      }

      const triggerY = windowHeight * 0.38;
      const sections = ["contact", "experience", "projects", "stack", "profile", "home"];

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          setActiveSection(sec);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace(/^#/, "");
    setActiveSection(targetId);
    scrollToSection(href, { offset: targetId === "home" ? 0 : 84 });
  };

  return (
    <>
      {/* TOP PRECISION SCROLL PROGRESS BAR */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[120] pointer-events-none bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[#D94E28] origin-left will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* 1. DESKTOP & TABLET FLOATING CAPSULE NAVBAR */}
      <nav
        aria-label="Floating navigation"
        className={`hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ease-in-out items-center justify-between gap-4 lg:gap-8 select-none ${
          showFloatingNav
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        } bg-[#0c0c0ce8] backdrop-blur-2xl border border-white/15 py-2 px-4 lg:px-6 rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.9)] max-w-[95vw]`}
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 group cursor-pointer shrink-0"
        >
          <span className="w-6 h-6 rounded-full bg-white text-black font-sans text-xs font-black flex items-center justify-center">
            RH
          </span>
          <span className="font-mono text-xs text-white font-bold hidden lg:inline">
            RAIHAN
          </span>
        </a>

        <ul className="flex items-center gap-3 lg:gap-6 text-[11px] font-mono">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative flex items-center">
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`transition-colors duration-200 cursor-pointer uppercase tracking-wider px-1.5 py-0.5 ${
                    isActive ? "text-white font-bold" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1.5 right-1.5 h-[2px] bg-[#E86642] rounded-full" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 pl-3 border-l border-white/15 font-mono text-[10px] text-neutral-300 hover:text-white font-bold tracking-widest uppercase shrink-0 transition-colors group whitespace-nowrap"
          title="Download Curriculum Vitae (CV)"
        >
          <span className="hidden xl:inline">DOWNLOAD </span>
          <span>CV</span>
          <i className="fa-solid fa-arrow-down text-[9px] text-neutral-400 group-hover:text-white group-hover:translate-y-0.5 transition-all" aria-hidden="true"></i>
        </a>
      </nav>

      {/* 2. MOBILE BOTTOM FLOATING DOCK */}
      <nav
        aria-label="Mobile dock navigation"
        className={`md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 select-none ${
          showFloatingNav
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-12 opacity-0 pointer-events-none"
        } bg-[#0c0c0cf2] backdrop-blur-2xl border border-white/15 py-1 px-1.5 rounded-full shadow-[0_12px_32px_rgba(0,0,0,0.95)] max-w-[96vw] w-fit`}
      >
        <ul className="flex items-center gap-0.5 font-mono text-[9px] sm:text-[10px] overflow-x-auto no-scrollbar whitespace-nowrap px-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-2 sm:px-2.5 py-1.5 rounded-full uppercase tracking-wider transition-all duration-200 block text-center whitespace-nowrap ${
                    isActive
                      ? "bg-[#C94320] text-white font-bold shadow-sm"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.shortLabel}
                </a>
              </li>
            );
          })}
          {/* Icon-only CV button */}
          <li className="pl-1 ml-0.5 border-l border-white/15 shrink-0">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download CV"
              title="Download CV"
              className="px-1.5 py-1.5 rounded-full text-neutral-300 hover:text-white transition-colors flex items-center"
            >
              <i className="fa-solid fa-file-arrow-down text-[11px]" aria-hidden="true"></i>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
