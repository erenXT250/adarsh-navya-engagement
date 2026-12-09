import React from "react";

interface DoubleDoorsProps {
  isOpen: boolean;
}

export const DoubleDoors: React.FC<DoubleDoorsProps> = ({ isOpen }) => {
  return (
    <>
      <div className="exterior-wall exterior-wall--left" aria-hidden="true" />
      <div className="exterior-wall exterior-wall--right" aria-hidden="true" />

      <div className="doorway-depth-shadows" aria-hidden="true">
        <div className="doorway-jamb-shadow doorway-jamb-shadow--left" />
        <div className="doorway-jamb-shadow doorway-jamb-shadow--right" />
        <div className="doorway-threshold-shadow" />
      </div>

      {/* Left hinged door leaf: outer left vertical edge hinge */}
      <div
        className="door-leaf door-leaf--left"
        data-testid="left-door"
        aria-hidden="true"
      >
        <div className="door-face door-face--front">
          <img
            src="/assets/doors/left-door.png"
            alt=""
            className="door-panel-img"
            draggable={false}
          />
          <div className="door-lighting-veil door-lighting-veil--left" />
          <div className="door-hinge-shadow door-hinge-shadow--left" />
        </div>
        <div className="door-edge-thickness door-edge-thickness--left" />
        <div className="door-face door-face--back door-face--back--left" />
      </div>

      {/* Right hinged door leaf: outer right vertical edge hinge */}
      <div
        className="door-leaf door-leaf--right"
        data-testid="right-door"
        aria-hidden="true"
      >
        <div className="door-face door-face--front">
          <img
            src="/assets/doors/right-door.png"
            alt=""
            className="door-panel-img"
            draggable={false}
          />
          <div className="door-lighting-veil door-lighting-veil--right" />
          <div className="door-hinge-shadow door-hinge-shadow--right" />
        </div>
        <div className="door-edge-thickness door-edge-thickness--right" />
        <div className="door-face door-face--back door-face--back--right" />
      </div>

      {/* Exterior arched marble & rose-gold doorframe positioned in front of the inward-swinging doors */}
      <div className="arch-frame-layer" aria-hidden="true">
        <img
          src="/assets/background/arch-frame.png"
          alt=""
          className="arch-frame-img"
          draggable={false}
        />
      </div>

      {/* Exterior floral ornaments anchored to the entrance frame */}
      <div className="florals-layer" aria-hidden="true">
        <img
          src="/assets/decorations/top-flower-ornament.png"
          alt=""
          className="psd-ornament psd-ornament--top-flower"
          draggable={false}
        />
        <img
          src="/assets/decorations/bottom-left-flower-ornament.png"
          alt=""
          className="psd-ornament psd-ornament--bottom-left-flower"
          draggable={false}
        />
        <img
          src="/assets/decorations/bottom-right-flower-ornament.png"
          alt=""
          className="psd-ornament psd-ornament--bottom-right-flower"
          draggable={false}
        />
      </div>

      {/* Engagement title crest resting across the closed doors */}
      <div
        className="engagement-crest"
        role="img"
        aria-label="You are cordially invited to our engagement"
      >
        <img
          src="/assets/decorations/engagement-glow.png"
          alt=""
          className="psd-ornament psd-ornament--glow"
          draggable={false}
        />
        <img
          src="/assets/decorations/top-rings-ornament.png"
          alt=""
          className="psd-ornament psd-ornament--rings"
          draggable={false}
        />
        <img
          src="/assets/decorations/engagement-title.png"
          alt="You are cordially invited to our engagement"
          className="psd-ornament psd-ornament--title"
          draggable={false}
        />
        <img
          src="/assets/decorations/bottom-divider-ornament.png"
          alt=""
          className="psd-ornament psd-ornament--divider"
          draggable={false}
        />
      </div>

      <span className="sr-status" data-open={isOpen} hidden />
    </>
  );
};
