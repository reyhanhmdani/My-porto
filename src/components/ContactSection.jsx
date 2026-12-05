import { EMAIL_ADDRESS, EMAIL_URL, GITHUB_URL, LINKEDIN_URL } from "../constants/links";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { scrollToSection } from "../utils/scrollToSection";

const COPY_LABEL = { idle: "COPY EMAIL", copied: "COPIED", error: "COPY FAILED" };
const COPY_ICON = {
  idle: "fa-copy text-slate-400",
  copied: "fa-check text-emerald-400",
  error: "fa-xmark text-red-400",
};

export default function ContactSection() {
  const { status: copyStatus, copy } = useCopyToClipboard();
  const handleCopyEmail = () => copy(EMAIL_ADDRESS);
  const handleSectionLink = (e, href) => {
    e.preventDefault();
    scrollToSection(href, { offset: 84 });
  };

  return (
    <footer id="contact" className="w-full bg-[#0A0A0A] text-white pt-16 pb-20 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
        
        {/* TOP CONTACT INVITATION BANNER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-12">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-xs font-bold text-[#E86642] uppercase tracking-[0.2em]">
              Initiate Contact
            </span>
            <h2 className="font-syne font-black text-[clamp(1.5rem,5.2vw,3rem)] lg:text-[clamp(2.2rem,3.5vw,3.3rem)] tracking-[-0.03em] uppercase text-white leading-[0.95]">
              LET'S BUILD SOMETHING EXTRAORDINARY.
            </h2>
            <p className="font-mono text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
              Open to full-time Software Engineer positions, backend architecture consulting, and high-concurrency systems design.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={EMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#C94320] hover:bg-[#DF522D] text-white font-bold font-mono text-xs uppercase tracking-wider rounded-sm transition-all text-center flex items-center justify-center gap-2 shadow-sm"
            >
              <span>SEND EMAIL</span>
              <span className="text-[10px]">▶</span>
            </a>
            <button
              onClick={handleCopyEmail}
              className="px-5 py-3.5 bg-neutral-900 border border-white/15 hover:border-white text-white font-mono text-xs uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <i className={`fa-solid ${COPY_ICON[copyStatus]} text-xs`}></i>
              <span aria-live="polite">{COPY_LABEL[copyStatus]}</span>
            </button>
          </div>
        </div>

        {/* 5-COLUMN FOOTER DIRECTORY (Exact Mafia Reference Footer Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 text-xs font-mono">
          
          {/* Brand Identity & Social Icons (Left 4 Columns) */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <span className="font-sans font-black text-2xl tracking-tight text-white block leading-none">
                REY
              </span>
              <span className="text-[9px] tracking-[0.25em] text-neutral-400 uppercase block mt-0.5">
                THE ENGINEER
              </span>
            </div>
            <p className="text-neutral-400 text-[11px] leading-relaxed max-w-xs font-sans">
              Fullstack Software Engineer specializing in resilient systems, Next.js platforms, and Go concurrency.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-8 h-8 rounded border border-white/15 hover:border-white text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <i className="fa-brands fa-github text-sm"></i>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-8 h-8 rounded border border-white/15 hover:border-white text-[#0A66C2] flex items-center justify-center transition-colors"
              >
                <i className="fa-brands fa-linkedin text-sm"></i>
              </a>
              <a
                href={EMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send Email"
                className="w-8 h-8 rounded border border-white/15 hover:border-[#E86642] text-[#E86642] flex items-center justify-center transition-colors"
              >
                <i className="fa-regular fa-envelope text-xs"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Systems */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              EDITIONS
            </h4>
            <ul className="space-y-2 text-neutral-400 text-[11px]">
              <li><a href="#projects" onClick={(e) => handleSectionLink(e, "#projects")} className="hover:text-white transition-colors">KaryaFlow HRIS</a></li>
              <li><a href="#projects" onClick={(e) => handleSectionLink(e, "#projects")} className="hover:text-white transition-colors">Ayo Buat Baik</a></li>
              <li><a href="#projects" onClick={(e) => handleSectionLink(e, "#projects")} className="hover:text-white transition-colors">ReyClinic EMR</a></li>
              <li><a href="#projects" onClick={(e) => handleSectionLink(e, "#projects")} className="hover:text-white transition-colors">Sayf El Falah</a></li>
              <li><a href="#projects" onClick={(e) => handleSectionLink(e, "#projects")} className="hover:text-white transition-colors">Andre Raditya</a></li>
            </ul>
          </div>

          {/* Column 3: Stack */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              DISCIPLINES
            </h4>
            <ul className="space-y-2 text-neutral-400 text-[11px]">
              <li><a href="#stack" onClick={(e) => handleSectionLink(e, "#stack")} className="hover:text-white transition-colors">Go &amp; Gin Engine</a></li>
              <li><a href="#stack" onClick={(e) => handleSectionLink(e, "#stack")} className="hover:text-white transition-colors">React 19 SPAs</a></li>
              <li><a href="#stack" onClick={(e) => handleSectionLink(e, "#stack")} className="hover:text-white transition-colors">Laravel 11 APIs</a></li>
              <li><a href="#stack" onClick={(e) => handleSectionLink(e, "#stack")} className="hover:text-white transition-colors">Postgres &amp; Docker</a></li>
            </ul>
          </div>

          {/* Column 4: Career */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              CAREER
            </h4>
            <ul className="space-y-2 text-neutral-400 text-[11px]">
              <li><a href="#experience" onClick={(e) => handleSectionLink(e, "#experience")} className="hover:text-white transition-colors">PT. DumbWays (B67)</a></li>
              <li><a href="#experience" onClick={(e) => handleSectionLink(e, "#experience")} className="hover:text-white transition-colors">Sayf El Falah</a></li>
              <li><a href="#experience" onClick={(e) => handleSectionLink(e, "#experience")} className="hover:text-white transition-colors">B_ERL Cosmetics</a></li>
              <li><a href="#experience" onClick={(e) => handleSectionLink(e, "#experience")} className="hover:text-white transition-colors">Pondok IT</a></li>
            </ul>
          </div>

          {/* Column 5: Direct Newsletter / Reach Out Bar */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              INQUIRIES
            </h4>
            <p className="text-[11px] text-neutral-400 leading-snug">
              Direct communication for hiring or contract.
            </p>
            <div className="flex items-center">
              <input
                type="text"
                readOnly
                value={EMAIL_ADDRESS}
                aria-label="Email address"
                className="w-full bg-neutral-900 border border-white/15 px-2.5 py-1.5 text-[10px] text-slate-300 rounded-l-sm font-mono truncate"
              />
              <button
                onClick={handleCopyEmail}
                className="bg-white text-black px-2.5 py-1.5 rounded-r-sm hover:bg-neutral-300 transition-colors font-bold text-xs"
                title="Copy Email"
                aria-label="Copy email address"
              >
                <i className={`fa-solid ${copyStatus === "idle" ? "fa-copy" : copyStatus === "copied" ? "fa-check" : "fa-xmark"} text-[10px]`}></i>
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM METADATA & COPYRIGHT */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 font-mono gap-4">
          <p>&copy; {new Date().getFullYear()} RAIHAN HAMDANI. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4 text-neutral-400">
            <span>NEXT.JS 16 • GO • LARAVEL</span>
            <span>—</span>
            <span>PRODUCTION RESILIENT</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
