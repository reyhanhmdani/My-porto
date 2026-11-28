let activeScrollFrame = null;

/**
 * Interruptible smooth scroll helper that lands cleanly below the floating navbar.
 * Avoids triggering layout-thrashing ScrollTrigger refreshes mid-flight.
 */
export function scrollToSection(href, { offset = 84, duration = 520, onComplete } = {}) {
  const targetId = href.replace(/^#/, "");
  const element = document.getElementById(targetId);
  if (!element) return;

  const destinationY =
    targetId === "home"
      ? 0
      : Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset);

  if (activeScrollFrame !== null) {
    cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = null;
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || Math.abs(window.scrollY - destinationY) < 4) {
    window.scrollTo(0, destinationY);
    onComplete?.(targetId);
    return;
  }

  const startY = window.scrollY;
  const distance = destinationY - startY;
  const startTime = performance.now();

  const cancelOnUserInput = () => {
    if (activeScrollFrame !== null) {
      cancelAnimationFrame(activeScrollFrame);
      activeScrollFrame = null;
    }
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener("wheel", cancelOnUserInput);
    window.removeEventListener("touchstart", cancelOnUserInput);
    window.removeEventListener("keydown", cancelOnUserInput);
  };

  window.addEventListener("wheel", cancelOnUserInput, { passive: true, once: true });
  window.addEventListener("touchstart", cancelOnUserInput, { passive: true, once: true });
  window.addEventListener("keydown", cancelOnUserInput, { passive: true, once: true });

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const currentY = startY + distance * easeOutCubic(progress);

    window.scrollTo(0, currentY);

    if (progress < 1) {
      activeScrollFrame = requestAnimationFrame(step);
    } else {
      activeScrollFrame = null;
      cleanupListeners();
      onComplete?.(targetId);
    }
  };

  activeScrollFrame = requestAnimationFrame(step);
}
