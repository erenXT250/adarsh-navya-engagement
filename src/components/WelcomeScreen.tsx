import React from "react";
import { DoubleDoors } from "./DoubleDoors";
import { FloatingPetalsCanvas } from "./FloatingPetalsCanvas";
import { OpenInvitationButton } from "./OpenInvitationButton";
import { RoseGoldParticlesCanvas } from "./RoseGoldParticlesCanvas";

export type EntrancePhase =
  | "closed"
  | "opening"
  | "dolly"
  | "fading"
  | "settling"
  | "revealed";

interface WelcomeScreenProps {
  phase: EntrancePhase;
  onOpen: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  phase,
  onOpen,
}) => {
  const isOpen = phase !== "closed";
  const isDolly =
    phase === "dolly" ||
    phase === "fading" ||
    phase === "settling" ||
    phase === "revealed";
  const isFading =
    phase === "fading" || phase === "settling" || phase === "revealed";

  const frontEffectsVisible = phase === "closed";
  const frontEffectsRunning = phase === "closed" || phase === "opening";

  const screenClass = [
    "welcome-screen",
    phase === "closed"
      ? "welcome-screen--interactive"
      : "welcome-screen--opening",
    phase === "revealed" ? "welcome-screen--hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const rigClass = [
    "entrance-camera-rig",
    isDolly ? "entrance-camera-rig--dolly" : "",
    isFading ? "entrance-camera-rig--fading" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const stageClass = ["door-stage", isOpen ? "door-stage--open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={screenClass}
      aria-hidden={phase === "revealed"}
      aria-label="Engagement Invitation Entrance"
    >
      <div className={rigClass} data-testid="camera-rig">
        <div className={stageClass}>
          <DoubleDoors isOpen={isOpen} />
          <OpenInvitationButton onOpen={onOpen} disabled={isOpen} />
        </div>
      </div>

      {/* Subtle animated atmosphere in front of the closed doors */}
      <div
        className={`front-ambient-layer ${frontEffectsVisible ? "front-ambient-layer--active" : ""}`}
        aria-hidden="true"
      >
        <div className="front-light-ray front-light-ray--left" />
        <div className="front-light-ray front-light-ray--right" />
        <FloatingPetalsCanvas
          active={frontEffectsVisible}
          running={frontEffectsRunning}
          density="subtle"
          className="front-effects-canvas"
          testId="front-petals-canvas"
        />
        <RoseGoldParticlesCanvas
          active={frontEffectsVisible}
          running={frontEffectsRunning}
          density="subtle"
          className="front-effects-canvas"
          testId="front-particles-canvas"
        />
      </div>
    </section>
  );
};
