import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Horizontal snap-scroll screen gallery for multi-surface (desktop + mobile) project proofs.
 * Follows accessible native carousel mechanics with button/marker navigation and touch swipe.
 */
export default function ProjectScreenCarousel({ title, screens }) {
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const syncNearestSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(screens.length - 1, index));
    setActiveIndex((prev) => (prev !== clamped ? clamped : prev));
  }, [screens.length]);

  const handleTrackScroll = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(syncNearestSlide);
  };

  const scrollToSlide = (targetIndex) => {
    const track = trackRef.current;
    if (!track) return;

    const total = screens.length;
    const wrappedIndex = ((targetIndex % total) + total) % total;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setActiveIndex(wrappedIndex);
    track.scrollTo({
      left: wrappedIndex * track.clientWidth,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const activeScreen = screens[activeIndex] || screens[0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`Preview layar ${title}`}
      className="space-y-3"
    >
      {/* Screen Track Stage */}
      <div className="relative bg-[#0D0D0D] border border-white/12 rounded-sm overflow-hidden group">
        {/* Top Browser/Device Status Header */}
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-[#121212] font-mono text-[10px] text-neutral-400">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-[2px] bg-[#E86642] shrink-0" aria-hidden="true" />
            <span className="text-white font-semibold uppercase tracking-wider truncate">
              {activeScreen?.label}
            </span>
            <span className="hidden sm:inline text-neutral-600">—</span>
            <span className="hidden sm:inline text-neutral-400 truncate">
              {activeScreen?.caption}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 pl-2">
            <span className="px-1.5 py-0.5 rounded-sm bg-white/5 border border-white/10 text-[9px] uppercase tracking-wider text-neutral-300">
              {activeScreen?.orientation === "mobile" ? "Mobile UI" : "Desktop"}
            </span>
            <span className="tabular-nums text-neutral-400">
              {String(activeIndex + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Natively Scrollable Horizontal Snap Track */}
        <div className="relative">
          <div
            ref={trackRef}
            tabIndex={0}
            role="group"
            aria-label="Galeri screenshot"
            onScroll={handleTrackScroll}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollToSlide(activeIndex - 1);
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollToSlide(activeIndex + 1);
              }
            }}
            className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain no-scrollbar touch-pan-x focus-visible:outline-none"
          >
            {screens.map((screen, idx) => (
              <div
                key={screen.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} dari ${screens.length}: ${screen.label}`}
                className="w-full shrink-0 snap-center aspect-[16/10] bg-[#0B0B0B] relative flex items-center justify-center overflow-hidden"
              >
                {screen.orientation === "mobile" ? (
                  /* Centered clean mobile device bezel for portrait screenshots so nothing clips */
                  <div className="w-full h-full py-3 sm:py-4 px-4 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_72%)]">
                    <div className="h-full aspect-[9/17] rounded-xl border border-white/20 bg-black p-1 shadow-2xl overflow-hidden group-hover:scale-[1.015] transition-transform duration-500">
                      <img
                        src={screen.src}
                        alt={`${title} - ${screen.label}`}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="w-full h-full object-cover object-top rounded-lg"
                      />
                    </div>
                  </div>
                ) : (
                  <img
                    src={screen.src}
                    alt={`${title} - ${screen.label}`}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.012] transition-transform duration-500"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Prev / Next Navigation Overlay Controls */}
          {screens.length > 1 && (
            <div className="pointer-events-none absolute inset-y-0 inset-x-2 flex items-center justify-between z-10">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                aria-label={`Slide sebelumnya untuk ${title}`}
                className="pointer-events-auto w-9 h-9 rounded-sm bg-black/80 hover:bg-white text-white hover:text-black border border-white/20 flex items-center justify-center transition-colors shadow-lg cursor-pointer touch-manipulation"
              >
                <i className="fa-solid fa-chevron-left text-xs" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                aria-label={`Slide berikutnya untuk ${title}`}
                className="pointer-events-auto w-9 h-9 rounded-sm bg-black/80 hover:bg-white text-white hover:text-black border border-white/20 flex items-center justify-center transition-colors shadow-lg cursor-pointer touch-manipulation"
              >
                <i className="fa-solid fa-chevron-right text-xs" aria-hidden="true"></i>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Screen Selector Pills + Live Screen Reader Status */}
      {screens.length > 1 && (
        <nav aria-label={`Pilih tampilan layar ${title}`} className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {screens.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.src}
                type="button"
                aria-current={isActive ? "true" : undefined}
                onClick={() => scrollToSlide(idx)}
                className={`px-2.5 py-1.5 min-h-[30px] rounded-sm font-mono text-[10px] uppercase tracking-wider transition-all shrink-0 cursor-pointer touch-manipulation flex items-center gap-1.5 border ${
                  isActive
                    ? "bg-[#C94320] text-white border-[#C94320] font-bold"
                    : "bg-[#121212] text-neutral-400 hover:text-white border-white/10 hover:border-white/25"
                }`}
              >
                <span
                  className={`h-[2px] transition-all ${
                    isActive ? "w-3 bg-white" : "w-1.5 bg-neutral-600"
                  }`}
                  aria-hidden="true"
                />
                <span>{screen.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        Menampilkan {activeScreen?.label} ({activeIndex + 1} dari {screens.length}) untuk {title}
      </p>
    </div>
  );
}
