import React, { useEffect, useRef } from "react";

interface FloralCornersProps {
  active: boolean;
}

export const FloralCorners: React.FC<FloralCornersProps> = ({ active }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !active) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || coarsePointer) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * 9;
      targetY = ny * 7;
    };

    const tick = () => {
      if (document.visibilityState === "visible") {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;
        el.style.setProperty("--floral-px", `${currentX.toFixed(2)}px`);
        el.style.setProperty("--floral-py", `${currentY.toFixed(2)}px`);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  return (
    <div
      ref={containerRef}
      className={`floral-corners ${active ? "floral-corners--active" : ""}`}
      aria-hidden="true"
    >
      {/* Top-Left Corner */}
      <div className="floral-corner floral-corner--top-left">
        <div className="floral-parallax floral-parallax--far">
          <div className="floral-sway floral-sway--tl-depth">
            <img
              src="/assets/decorations/top-flower-ornament.png"
              alt=""
              className="floral-img floral-img--depth"
              draggable={false}
            />
          </div>
        </div>
        <div className="floral-parallax floral-parallax--near">
          <div className="floral-sway floral-sway--tl">
            <div className="floral-bloom floral-bloom--tl">
              <img
                src="/assets/decorations/top-flower-ornament.png"
                alt=""
                className="floral-img"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Top-Right Corner */}
      <div className="floral-corner floral-corner--top-right">
        <div className="floral-parallax floral-parallax--far">
          <div className="floral-sway floral-sway--tr-depth">
            <img
              src="/assets/decorations/top-right-flower-ornament.png"
              alt=""
              className="floral-img floral-img--depth"
              draggable={false}
            />
          </div>
        </div>
        <div className="floral-parallax floral-parallax--near">
          <div className="floral-sway floral-sway--tr">
            <div className="floral-bloom floral-bloom--tr">
              <img
                src="/assets/decorations/top-right-flower-ornament.png"
                alt=""
                className="floral-img"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Left Corner */}
      <div className="floral-corner floral-corner--bottom-left">
        <div className="floral-parallax floral-parallax--near">
          <div className="floral-sway floral-sway--bl">
            <div className="floral-bloom floral-bloom--bl">
              <img
                src="/assets/decorations/bottom-left-flower-ornament.png"
                alt=""
                className="floral-img"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Right Corner */}
      <div className="floral-corner floral-corner--bottom-right">
        <div className="floral-parallax floral-parallax--near">
          <div className="floral-sway floral-sway--br">
            <div className="floral-bloom floral-bloom--br">
              <img
                src="/assets/decorations/bottom-right-flower-ornament.png"
                alt=""
                className="floral-img"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
