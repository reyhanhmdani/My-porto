import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { CV_URL } from "../constants/links";
import { scrollToSection } from "../utils/scrollToSection";

const NAV_ITEMS = [
  { label: "Works", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 140) {
        setActiveSection("home");
        return;
      }

      if (windowHeight + scrollY >= docHeight - 60) {
        setActiveSection("contact");
        return;
      }

      const triggerY = windowHeight * 0.35;
      const sections = ["contact", "process", "experience", "projects", "home"];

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
    scrollToSection(href, { offset: targetId === "home" ? 0 : 68 });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070708]/92 backdrop-blur-md border-b border-white/[0.1]">
      {/* Precision Motion spring scroll progress hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none bg-transparent overflow-hidden"
      >
        <motion.div
          className="h-full w-full bg-[#C8161C] origin-left"
          style={{ scaleX }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-4 select-none">
        {/* Top-Left Editorial Role Mark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex flex-col leading-none group shrink-0"
        >
          <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#F24A4F] group-hover:text-white transition-colors">
            Full-Stack Engineer
          </span>
          <span className="text-[10px] tracking-[0.14em] uppercase text-[#A4A19B] mt-0.5 hidden sm:block">
            Next.js · Go · Laravel
          </span>
        </a>

        {/* Center Inline Editorial Links with shared Motion underline */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-1 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive ? "text-[#F4F3F0]" : "text-[#A4A19B] hover:text-[#F4F3F0]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C8161C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Top-Right Status + Direct CV Action */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <a
            href="#projects"
            onClick={(e) => handleNavClick(e, "#projects")}
            className="md:hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A4A19B] hover:text-[#F4F3F0] transition-colors"
          >
            Works
          </a>
          <span className="hidden lg:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#F4F3F0] font-medium">
            <span>Available for Roles</span>
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full border border-[#F24A4F]/60 text-[#F24A4F] flex items-center justify-center text-[10px] leading-none font-bold"
            >
              +
            </span>
          </span>
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C8161C] hover:bg-[#DC2026] text-white text-[11px] font-bold uppercase tracking-[0.14em] rounded-[3px] transition-colors whitespace-nowrap"
          >
            <span>Resume</span>
            <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </header>
  );
}
