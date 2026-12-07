import { useEffect, useRef } from "react";
import ProjectScreenCarousel from "./ProjectScreenCarousel";

/**
 * Native top-layer <dialog> case inspector preserving multi-screen proofs
 * while keeping the editorial Selected Projects grid uncluttered.
 */
export default function ProjectCaseModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Mandatory Safari/legacy light-dismiss fallback for <dialog closedby="any">
    let removeFallback = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };

      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      removeFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      removeFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="case-modal-title"
      className="case-modal w-[min(94vw,66rem)] max-h-[90dvh] rounded-[4px] shadow-[0_32px_90px_rgba(0,0,0,0.95)] overflow-y-auto"
    >
      {project && (
        <div className="divide-y divide-white/[0.1]">
          {/* Modal Header Bar */}
          <div className="sticky top-0 z-20 bg-[#0b0b0d]/95 backdrop-blur-md px-5 sm:px-7 py-4 flex items-start justify-between gap-4 border-b border-white/[0.1]">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="font-mono font-bold text-[#F24A4F] tabular-nums">
                  {project.num}
                </span>
                <span className="text-white/25">/</span>
                <span className="font-mono text-[#A4A19B] uppercase tracking-wider">
                  {project.stackLabel}
                </span>
                <span className="text-white/25 hidden sm:inline">·</span>
                <span className="text-[#A4A19B] hidden sm:inline">
                  {project.category}
                </span>
              </div>
              <h1
                id="case-modal-title"
                className="font-poster text-3xl sm:text-4xl tracking-[0.02em] text-[#F4F3F0] uppercase leading-none"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              autoFocus
              className="w-9 h-9 rounded-[3px] bg-white/[0.06] hover:bg-[#C8161C] border border-white/[0.14] text-[#F4F3F0] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Multi-Screen Showcase */}
          <div className="p-5 sm:p-7 space-y-6">
            <ProjectScreenCarousel
              key={project.id}
              title={project.title}
              screens={project.screens}
            />

            {/* Architecture Highlight & Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              <div className="lg:col-span-8 space-y-3">
                <p className="font-mono text-xs text-[#F24A4F] leading-snug">
                  {project.specHighlight}
                </p>
                <p className="text-sm text-[#D6D3CD] leading-relaxed max-w-[68ch] text-pretty-body">
                  {project.desc}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-white/[0.1] pt-4 lg:pt-0 lg:pl-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-[2px] bg-white/[0.04] border border-white/[0.1] font-mono text-[10px] text-[#D6D3CD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[130px] px-4 py-2.5 bg-[#C8161C] hover:bg-[#DC2026] text-white text-xs font-bold uppercase tracking-[0.12em] rounded-[3px] flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Live Demo</span>
                      <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 bg-[#141418] hover:bg-white/10 border border-white/[0.15] text-[#F4F3F0] text-xs font-semibold uppercase tracking-[0.12em] rounded-[3px] flex items-center justify-center gap-2 transition-colors"
                    >
                      <i className="fa-brands fa-github text-sm" aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
