import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import "swiper/css";

/**
 * Multi-surface (desktop + mobile) screen slider powered by Swiper JS
 * inside the native top-layer ProjectCaseModal dialog.
 */
export default function ProjectScreenCarousel({ title, screens }) {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef(null);

  // Recalculate Swiper geometry cleanly once parent <dialog> completes showModal() top-layer promotion
  useEffect(() => {
    if (!swiperInstance) return undefined;

    const rafId = requestAnimationFrame(() => {
      swiperInstance.update();
      swiperInstance.updateSlides();
    });

    const el = wrapperRef.current;
    const ro =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            swiperInstance.update();
          })
        : null;
    if (el && ro) ro.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [swiperInstance, title]);

  const activeScreen = screens[activeIndex] || screens[0];

  const handleSlideTo = (index) => {
    const total = screens.length;
    const wrapped = ((index % total) + total) % total;
    setActiveIndex(wrapped);
    if (swiperInstance) {
      swiperInstance.update();
      swiperInstance.slideTo(wrapped);
    }
  };

  return (
    <div
      ref={wrapperRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`Screen gallery for ${title}`}
      className="space-y-3 w-full min-w-0"
    >
      <div className="relative w-full bg-[#070708] border border-white/[0.12] rounded-[3px] overflow-hidden">
        {/* Top Device Status Bar */}
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.1] bg-[#101014] text-[11px] text-[#A4A19B]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-[2px] bg-[#F24A4F] shrink-0" aria-hidden="true" />
            <span className="font-semibold text-[#F4F3F0] uppercase tracking-wider truncate">
              {activeScreen?.label}
            </span>
            <span className="hidden sm:inline text-white/25">—</span>
            <span className="hidden sm:inline text-[#A4A19B] truncate">
              {activeScreen?.caption}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 pl-2">
            <span className="px-1.5 py-0.5 rounded-[2px] bg-white/[0.05] border border-white/[0.1] text-[10px] font-mono uppercase tracking-wider text-[#F4F3F0]">
              {activeScreen?.orientation === "mobile" ? "Mobile" : "Desktop"}
            </span>
            <span className="font-mono tabular-nums text-[#A4A19B]">
              {String(activeIndex + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Swiper Slide Viewport */}
        <div className="relative w-full">
          <Swiper
            modules={[Keyboard, A11y]}
            onSwiper={setSwiperInstance}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            observer={true}
            observeParents={true}
            slidesPerView={1}
            spaceBetween={0}
            speed={380}
            grabCursor={true}
            keyboard={{ enabled: true }}
            className="w-full"
          >
            {screens.map((screen) => (
              <SwiperSlide key={screen.src} className="w-full">
                <div className="w-full aspect-[16/10] bg-[#070708] relative flex items-center justify-center overflow-hidden">
                  {screen.orientation === "mobile" ? (
                    <div className="w-full h-full py-3 sm:py-4 px-4 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(200,22,28,0.09)_0%,transparent_72%)]">
                      <img
                        src={screen.src}
                        alt={`${title} — ${screen.label}`}
                        loading="eager"
                        decoding="sync"
                        className="h-full w-auto max-w-full object-contain rounded-xl border border-white/20 bg-black p-1 shadow-2xl"
                      />
                    </div>
                  ) : (
                    <img
                      src={screen.src}
                      alt={`${title} — ${screen.label}`}
                      loading="eager"
                      decoding="sync"
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {screens.length > 1 && (
            <div className="pointer-events-none absolute inset-y-0 inset-x-2.5 flex items-center justify-between z-10">
              <button
                type="button"
                onClick={() => handleSlideTo(activeIndex - 1)}
                aria-label={`Previous screen for ${title}`}
                className="pointer-events-auto w-9 h-9 rounded-[3px] bg-black/85 hover:bg-[#C8161C] text-white border border-white/20 flex items-center justify-center transition-colors shadow-lg cursor-pointer touch-manipulation"
              >
                <i className="fa-solid fa-chevron-left text-xs" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSlideTo(activeIndex + 1)}
                aria-label={`Next screen for ${title}`}
                className="pointer-events-auto w-9 h-9 rounded-[3px] bg-black/85 hover:bg-[#C8161C] text-white border border-white/20 flex items-center justify-center transition-colors shadow-lg cursor-pointer touch-manipulation"
              >
                <i className="fa-solid fa-chevron-right text-xs" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Synced Screen Tab Controls */}
      {screens.length > 1 && (
        <nav aria-label={`Choose screen for ${title}`} className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {screens.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.src}
                type="button"
                aria-current={isActive ? "true" : undefined}
                onClick={() => handleSlideTo(idx)}
                className={`px-2.5 py-1.5 min-h-[30px] rounded-[3px] text-[11px] font-medium tracking-wide transition-colors shrink-0 cursor-pointer touch-manipulation flex items-center gap-1.5 border ${
                  isActive
                    ? "bg-[#C8161C] text-white border-[#C8161C] font-semibold"
                    : "bg-[#101014] text-[#A4A19B] hover:text-[#F4F3F0] border-white/[0.1] hover:border-white/25"
                }`}
              >
                <span
                  className={`h-[2px] transition-all ${
                    isActive ? "w-3 bg-white" : "w-1.5 bg-white/30"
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
        Showing {activeScreen?.label} ({activeIndex + 1} of {screens.length}) for {title}
      </p>
    </div>
  );
}
