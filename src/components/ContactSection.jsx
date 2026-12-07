import { motion } from "motion/react";
import {
  CV_URL,
  EMAIL_ADDRESS,
  EMAIL_URL,
  GITHUB_URL,
  LINKEDIN_URL,
} from "../constants/links";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { scrollToSection } from "../utils/scrollToSection";

const COPY_LABEL = { idle: "Copy Email", copied: "Copied", error: "Copy Failed" };
const COPY_ICON = {
  idle: "fa-copy",
  copied: "fa-check",
  error: "fa-xmark",
};

export default function ContactSection() {
  const { status: copyStatus, copy } = useCopyToClipboard();

  const handlePreviewJump = (e) => {
    e.preventDefault();
    scrollToSection("#projects", { offset: 68 });
  };

  return (
    <footer id="contact" className="scroll-mt-16 w-full bg-[#070708] text-[#F4F3F0] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-14 pb-10 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end"
        >
          {/* LEFT: Monumental Stacked Closing Callout */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-poster text-5xl sm:text-6xl leading-[0.88] tracking-[0.015em] uppercase text-[#F4F3F0] flex items-end gap-4">
              <span>
                Let&apos;s Work
                <br />
                Together
              </span>
              <span
                aria-hidden="true"
                className="font-sans text-2xl font-light text-[#F24A4F] pb-1.5"
              >
                +
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A4A19B] max-w-[38ch] text-pretty-body">
              Available for Full-Stack Software Engineer roles, Next.js / Go architecture builds, and production consultations.
            </p>
          </div>

          {/* CENTER: Direct Communication Controls & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                href={EMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C8161C] hover:bg-[#DC2026] text-white text-xs font-bold uppercase tracking-[0.12em] rounded-[3px] transition-colors"
              >
                <i className="fa-regular fa-envelope text-xs" aria-hidden="true" />
                <span>{EMAIL_ADDRESS}</span>
              </motion.a>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => copy(EMAIL_ADDRESS)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#0D0D10] hover:bg-[#141418] border border-white/[0.15] hover:border-white/35 text-[#F4F3F0] text-xs font-semibold uppercase tracking-wider rounded-[3px] transition-colors cursor-pointer"
              >
                <i
                  className={`fa-solid ${COPY_ICON[copyStatus]} text-[11px] ${
                    copyStatus === "copied" ? "text-emerald-400" : "text-[#F24A4F]"
                  }`}
                  aria-hidden="true"
                />
                <span aria-live="polite">{COPY_LABEL[copyStatus]}</span>
              </motion.button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.12em]">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/[0.12] rounded-[2px] text-[#A4A19B] hover:text-[#F4F3F0] hover:border-white/35 transition-colors"
              >
                <i className="fa-brands fa-github text-sm" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/[0.12] rounded-[2px] text-[#A4A19B] hover:text-[#F4F3F0] hover:border-white/35 transition-colors"
              >
                <i className="fa-brands fa-linkedin text-sm text-[#0A66C2]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/[0.12] rounded-[2px] text-[#A4A19B] hover:text-[#F4F3F0] hover:border-white/35 transition-colors"
              >
                <i className="fa-solid fa-file-lines text-xs text-[#F24A4F]" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Editorial Flagship Card Frame Preview (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 justify-end">
            <motion.a
              whileHover={{ rotate: 0, scale: 1.02 }}
              href="#projects"
              onClick={handlePreviewJump}
              aria-label="Jump back to Selected Projects showcase"
              className="group block w-64 aspect-[16/10] rounded-[3px] border border-white/15 bg-[#0D0D10] overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.85)] rotate-[-2.5deg] transition-colors"
            >
              <img
                src="/image/karyaflow/06-bos-overview-desktop.png"
                alt="KaryaFlow HRIS Executive Oversight Preview"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 transition-opacity"
              />
            </motion.a>
          </div>
        </motion.div>

        {/* Minimal Single-Line Colophon */}
        <div className="pt-6 border-t border-white/[0.1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-[#76736D]">
          <span>&copy; {new Date().getFullYear()} RAIHAN HAMDANI</span>
          <span className="uppercase tracking-wider text-[#A4A19B]">
            Next.js · Go · Laravel · PostgreSQL
          </span>
        </div>
      </div>
    </footer>
  );
}
