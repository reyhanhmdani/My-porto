import { useState } from "react";

const TECHNOLOGIES = [
  { name: "Next.js", file: "next" },
  { name: "React", file: "react" },
  { name: "Vue", file: "vue" },
  { name: "Go (Golang)", file: "go" },
  { name: "Laravel", file: "laravel" },
  { name: "TypeScript", file: "typeScript" },
  { name: "PostgreSQL", file: "postgresql" },
  { name: "MySQL", file: "mysql" },
  { name: "Docker", file: "docker" },
  { name: "Tailwind CSS", file: "tailwindcss" },
  { name: "Git", file: "git" },
];

export default function LogoWall() {
  const [paused, setPaused] = useState(false);
  const list = [...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <div className="w-full border-b border-white/[0.1] bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-4 flex items-center gap-4">
        {/* Accessible WCAG 2.2.2 Pause/Play control for continuous marquee */}
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Resume technology marquee" : "Pause technology marquee"}
          className="shrink-0 w-7 h-7 rounded-[2px] border border-white/[0.14] bg-[#070708] hover:border-[#F24A4F] text-[#A4A19B] hover:text-[#F4F3F0] flex items-center justify-center transition-colors cursor-pointer"
        >
          <i className={`fa-solid ${paused ? "fa-play" : "fa-pause"} text-[9px]`} aria-hidden="true" />
        </button>

        <div className="relative flex-1 overflow-x-hidden select-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-8 bg-gradient-to-r from-[#0A0A0C] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-8 bg-gradient-to-l from-[#0A0A0C] to-transparent z-10"
          />

          <div
            className="marquee-track items-center"
            data-paused={paused ? "true" : "false"}
          >
            {list.map((tech, index) => (
              <div
                key={`${tech.file}-${index}`}
                className="flex items-center gap-2.5 pr-10 md:pr-14 group"
                aria-hidden={index >= TECHNOLOGIES.length ? "true" : undefined}
              >
                <img
                  src={`/svg/${tech.file}.svg`}
                  alt={index < TECHNOLOGIES.length ? tech.name : ""}
                  className="h-5 sm:h-6 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                  width="24"
                  height="24"
                  loading={index < TECHNOLOGIES.length ? "eager" : "lazy"}
                  decoding="async"
                />
                <span className="text-xs sm:text-sm font-medium text-[#C4C1BB] group-hover:text-[#F4F3F0] transition-colors whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
