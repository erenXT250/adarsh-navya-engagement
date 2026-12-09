import React, { useEffect, useRef, useState } from "react";

interface CoupleShowcaseProps {
  active: boolean;
  scrollContainerRef: React.RefObject<HTMLElement | null>;
}

interface EditorialFrameProps {
  src: string;
  alt: string;
  variant: "arched-card" | "cutout-pedestal" | "arched-finale";
  staggerMs?: number;
  parallaxFactor: number;
  scrollContainerRef: React.RefObject<HTMLElement | null>;
  active: boolean;
  className?: string;
  testId: string;
}

const EditorialFrame: React.FC<EditorialFrameProps> = ({
  src,
  alt,
  variant,
  staggerMs = 0,
  parallaxFactor,
  scrollContainerRef,
  active,
  className = "",
  testId,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || !active) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        root: scrollContainerRef.current,
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active, scrollContainerRef]);

  useEffect(() => {
    const el = frameRef.current;
    const scroller = scrollContainerRef.current;
    if (!el || !scroller || !active) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vpH = window.innerHeight || 1;
      const centerDelta = (rect.top + rect.height * 0.5 - vpH * 0.5) / vpH;
      const clamped = Math.max(-1, Math.min(1, centerDelta));
      const offset = clamped * parallaxFactor * 28;
      el.style.setProperty("--photo-parallax-y", `${offset.toFixed(2)}px`);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, parallaxFactor, scrollContainerRef]);

  return (
    <figure
      ref={frameRef}
      data-testid={testId}
      className={`editorial-photo-card editorial-photo-card--${variant} ${inView ? "editorial-photo-card--visible" : ""} ${className}`}
      style={{ "--stagger-delay": `${staggerMs}ms` } as React.CSSProperties}
    >
      <div className="editorial-photo-parallax">
        <div className="editorial-photo-surface">
          {variant === "cutout-pedestal" ? (
            <>
              <div className="cutout-arch-halo" aria-hidden="true" />
              <div className="cutout-floor-shadow" aria-hidden="true" />
            </>
          ) : (
            <div className="arched-frame-backdrop" aria-hidden="true" />
          )}
          <img
            src={src}
            alt={alt}
            width={768}
            height={1024}
            loading="lazy"
            decoding="async"
            className="couple-photo-img"
            draggable={false}
          />
        </div>
      </div>
    </figure>
  );
};

export const CoupleShowcase: React.FC<CoupleShowcaseProps> = ({
  active,
  scrollContainerRef,
}) => {
  const preludeRef = useRef<HTMLDivElement>(null);
  const [preludeVisible, setPreludeVisible] = useState(false);

  useEffect(() => {
    const el = preludeRef.current;
    if (!el || !active) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setPreludeVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPreludeVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        root: scrollContainerRef.current,
        threshold: 0.15,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active, scrollContainerRef]);

  return (
    <section
      className={`couple-editorial-showcase ${active ? "couple-editorial-showcase--active" : ""}`}
      aria-label="Invitation Story and Couple Photographs"
    >
      <div className="editorial-divider" aria-hidden="true">
        <span className="editorial-divider__line" />
        <span className="editorial-divider__diamond" />
        <span className="editorial-divider__line" />
      </div>

      {/* Poetic Opening Message */}
      <div
        ref={preludeRef}
        data-testid="invitation-prelude"
        className={`editorial-prelude ${preludeVisible ? "editorial-prelude--visible" : ""}`}
      >
        <h2 className="editorial-prelude__heading">
          Two Hearts, One Beautiful Beginning
        </h2>
        <p className="editorial-prelude__verse">
          With immense joy and love,
          <br />
          we invite you to be a part of our special day.
        </p>
        <p className="editorial-prelude__verse">
          As we begin a beautiful new chapter together,
          <br />
          your presence and blessings would mean the world to us.
        </p>
      </div>

      {/* Spread 1: Asymmetric Editorial Diptych (c.webp + b.webp) */}
      <div className="editorial-diptych">
        <EditorialFrame
          src="/assets/couple/c.webp"
          alt="Adarsh Joji and Navya Prasad smiling face to face holding hands"
          variant="arched-card"
          staggerMs={0}
          parallaxFactor={0.55}
          scrollContainerRef={scrollContainerRef}
          active={active}
          className="editorial-diptych__left"
          testId="couple-photo-c"
        />

        <EditorialFrame
          src="/assets/couple/b.webp"
          alt="Adarsh Joji and Navya Prasad walking hand in hand"
          variant="cutout-pedestal"
          staggerMs={200}
          parallaxFactor={-0.45}
          scrollContainerRef={scrollContainerRef}
          active={active}
          className="editorial-diptych__right"
          testId="couple-photo-b"
        />
      </div>

      {/* Spread 2: Centered Editorial Closing Portrait (d.webp) */}
      <div className="editorial-finale">
        <EditorialFrame
          src="/assets/couple/d.webp"
          alt="Adarsh Joji and Navya Prasad walking together in linen and embroidered rose saree"
          variant="arched-finale"
          staggerMs={120}
          parallaxFactor={0.4}
          scrollContainerRef={scrollContainerRef}
          active={active}
          className="editorial-finale__card"
          testId="couple-photo-d"
        />
      </div>

      <div className="editorial-closing-rule" aria-hidden="true">
        <span className="editorial-divider__line" />
      </div>
    </section>
  );
};
