import React, { useCallback, useEffect, useRef, useState } from "react";
import { CinematicLighting } from "./CinematicLighting";
import { CoupleShowcase } from "./CoupleShowcase";
import { EngagementDetails } from "./EngagementDetails";
import { FloatingPetalsCanvas } from "./FloatingPetalsCanvas";
import { FloralCorners } from "./FloralCorners";
import { RoseGoldParticlesCanvas } from "./RoseGoldParticlesCanvas";

interface RevealScreenProps {
  approaching: boolean;
  settled: boolean;
  showNames: boolean;
  showPhotos: boolean;
}

export const RevealScreen: React.FC<RevealScreenProps> = ({
  approaching,
  settled,
  showNames,
  showPhotos,
}) => {
  const scrollRef = useRef<HTMLElement>(null);
  const showcaseAnchorRef = useRef<HTMLDivElement>(null);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller || !showPhotos) {
      return;
    }

    const onScroll = () => {
      if (scroller.scrollTop > 40) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [showPhotos]);

  const handleScrollDown = useCallback(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    if (showcaseAnchorRef.current) {
      showcaseAnchorRef.current.scrollIntoView({ behavior: "smooth" });
    } else {
      scroller.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  }, []);

  const screenClass = [
    "reveal-screen",
    approaching ? "reveal-screen--approaching" : "",
    settled ? "reveal-screen--settled" : "",
    showPhotos ? "reveal-screen--scrollable" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const namesClass = [
    "couple-reveal",
    showNames ? "couple-reveal--visible" : "",
    showPhotos ? "couple-reveal--crowned" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const scrollCueClass = [
    "hero-scroll-cue",
    showPhotos ? "hero-scroll-cue--visible" : "",
    hasScrolled ? "hero-scroll-cue--scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main
      ref={scrollRef}
      className={screenClass}
      aria-hidden={!showNames}
      aria-label="Engagement Invitation Couple Reveal"
    >
      {/* Layer 1: Background warm ambient light, rays & lens flare */}
      <CinematicLighting active={approaching} />
      <div className="reveal-atmosphere-veil" aria-hidden="true" />

      {/* Layer 2: 4-corner swaying, blooming & parallax florals */}
      <FloralCorners active={approaching} />

      {/* Layer 4: Continuous translucent floating petals */}
      <FloatingPetalsCanvas active={approaching} />

      {/* Layer 5: Rose-gold dust motes & subtle star sparkles */}
      <RoseGoldParticlesCanvas active={approaching} />

      {/* Hero Viewport: Couple Names (z=6) + First Preloaded Photograph a.webp (z=3) */}
      <section className="reveal-hero">
        <div className={namesClass}>
          <div className="couple-reveal__dolly-scale">
            <span
              className="couple-reveal__rule couple-reveal__rule--top"
              aria-hidden="true"
            />
            <h1 className="couple-reveal__name couple-reveal__name--first">
              Adarsh Joji
            </h1>
            <div className="couple-reveal__ampersand-row" aria-hidden="true">
              <span className="couple-reveal__flank" />
              <span className="couple-reveal__ampersand">&amp;</span>
              <span className="couple-reveal__flank" />
            </div>
            <h1 className="couple-reveal__name couple-reveal__name--second">
              Navya Prasad
            </h1>
            <span
              className="couple-reveal__rule couple-reveal__rule--bottom"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Layer 3: First Visible Couple Photograph (a.webp - preloaded, eager) */}
        <figure
          className={`hero-portrait-stage ${showPhotos ? "hero-portrait-stage--visible" : ""}`}
          data-testid="couple-photo-a"
        >
          <div className="hero-portrait-frame">
            <div className="hero-portrait-arch-halo" aria-hidden="true" />
            <div className="hero-portrait-floor-shadow" aria-hidden="true" />
            <img
              src="/assets/couple/a.webp"
              alt="Adarsh Joji and Navya Prasad in blush gown and cream suit"
              width={768}
              height={1024}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="couple-photo-img hero-portrait-img"
              draggable={false}
            />
          </div>
        </figure>

        <button
          type="button"
          className={scrollCueClass}
          onClick={handleScrollDown}
          disabled={!showPhotos}
          aria-label="Scroll down to view more photographs"
        >
          <span className="hero-scroll-cue__text">Scroll Down</span>
          <span className="hero-scroll-cue__stem" aria-hidden="true" />
          <svg
            className="hero-scroll-cue__chevron"
            viewBox="0 0 16 10"
            width="14"
            height="9"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1.5 1.5L8 8L14.5 1.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </section>

      <div ref={showcaseAnchorRef} aria-hidden="true" />
      {/* Layer 3: Below-the-fold Lazy-Loaded Editorial Composition (c, b, d) */}
      <CoupleShowcase active={showPhotos} scrollContainerRef={scrollRef} />

      {/* Phase 5: Engagement Date, Venue & Google Maps Action */}
      <EngagementDetails active={showPhotos} scrollContainerRef={scrollRef} />
    </main>
  );
};
