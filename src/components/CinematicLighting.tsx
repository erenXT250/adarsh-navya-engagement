import React from "react";

interface CinematicLightingProps {
  active: boolean;
}

export const CinematicLighting: React.FC<CinematicLightingProps> = ({
  active,
}) => {
  return (
    <div
      className={`cinematic-lighting ${active ? "cinematic-lighting--active" : ""}`}
      aria-hidden="true"
    >
      <div className="lighting-ambient-bloom" />
      <div className="lighting-ray lighting-ray--primary" />
      <div className="lighting-ray lighting-ray--secondary" />
      <div className="lighting-ray lighting-ray--accent" />
      <div className="lighting-flare-orb" />
      <div className="lighting-rose-highlight" />
    </div>
  );
};
