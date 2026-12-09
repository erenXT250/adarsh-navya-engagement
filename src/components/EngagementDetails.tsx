import React, { useEffect, useRef, useState } from "react";

interface EngagementDetailsProps {
  active: boolean;
  scrollContainerRef: React.RefObject<HTMLElement | null>;
}

const GOOGLE_MAPS_URL =
  "https://maps.app.goo.gl/YsPV82VEypajRZho9?g_st=aw";

export const EngagementDetails: React.FC<EngagementDetailsProps> = ({
  active,
  scrollContainerRef,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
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
        threshold: 0.14,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active, scrollContainerRef]);

  return (
    <section
      ref={sectionRef}
      data-testid="engagement-details"
      className={`engagement-details-section ${active ? "engagement-details-section--active" : ""} ${inView ? "engagement-details-section--visible" : ""}`}
      aria-label="Engagement Ceremony Invitation and Venue Details"
    >
      <div className="engagement-details-card">
        <div className="engagement-details-card__inner">
          {/* Formal Ceremony Invitation Intro */}
          <div className="details-block details-block--ceremony">
            <h2 className="details-couple-heading">
              Adarsh Joji &amp; Navya Prasad
            </h2>
            <p className="details-ceremony-copy">
              Request the pleasure of your presence
              <br />
              at their engagement ceremony.
            </p>
          </div>

          <div
            className="details-hairline-divider details-hairline-divider--top"
            aria-hidden="true"
          >
            <span className="details-hairline-divider__line" />
            <span className="details-hairline-divider__dot" />
            <span className="details-hairline-divider__line" />
          </div>

          {/* Step 1: Date block (revealed first among event details) */}
          <div
            className="details-block details-block--date"
            data-testid="details-date"
          >
            <span className="details-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="3.5"
                  y="5.5"
                  width="17"
                  height="15"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path
                  d="M3.5 10H20.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path
                  d="M8 3.5V6.5M16 3.5V6.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="15" r="1.25" fill="currentColor" />
              </svg>
            </span>
            <p className="details-date-prominent">26 · 12 · 2026</p>
            <p className="details-date-sub">26 December 2026</p>
          </div>

          <div className="details-hairline-divider" aria-hidden="true">
            <span className="details-hairline-divider__line" />
            <span className="details-hairline-divider__dot" />
            <span className="details-hairline-divider__line" />
          </div>

          {/* Step 2: Venue & location block (staggered underneath) */}
          <div
            className="details-block details-block--venue"
            data-testid="details-venue"
          >
            <span className="details-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 21C12 21 18.5 14.9 18.5 9.75C18.5 6.16 15.59 3.25 12 3.25C8.41 3.25 5.5 6.16 5.5 9.75C5.5 14.9 12 21 12 21Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="9.75"
                  r="2.25"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
            </span>
            <h3 className="details-venue-name">Lourde Matha Church</h3>
            <p className="details-venue-type">Catholic Church</p>
          </div>

          {/* Step 3: View Location CTA */}
          <div className="details-block details-block--action">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="view-location-btn"
              data-testid="view-location-btn"
            >
              <span className="view-location-btn__label">VIEW LOCATION</span>
            </a>
          </div>
        </div>
      </div>

      <p className="details-closing-blessing" data-testid="closing-blessing">
        With love, we welcome you.
      </p>
    </section>
  );
};
