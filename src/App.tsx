import { useCallback, useEffect, useRef, useState } from "react";
import { MusicToggle } from "./components/MusicToggle";
import { RevealScreen } from "./components/RevealScreen";
import { EntrancePhase, WelcomeScreen } from "./components/WelcomeScreen";
import { useBackgroundMusic } from "./hooks/useBackgroundMusic";

const BACKGROUND_MUSIC_SRC = "/assets/audio/background-music.mp3";

const PRELOAD_ASSETS = [
  "/assets/background/arch-frame.png",
  "/assets/doors/left-door.png",
  "/assets/doors/right-door.png",
  "/assets/decorations/top-flower-ornament.png",
  "/assets/decorations/top-right-flower-ornament.png",
  "/assets/decorations/bottom-left-flower-ornament.png",
  "/assets/decorations/bottom-right-flower-ornament.png",
  "/assets/decorations/engagement-glow.png",
  "/assets/decorations/engagement-title.png",
  "/assets/decorations/top-rings-ornament.png",
  "/assets/decorations/bottom-divider-ornament.png",
  // Preload first visible couple photograph (below-the-fold b, c, d lazy-load on scroll)
  "/assets/couple/a.webp",
];

// Coordinated slow, majestic 5-stage 3D entrance timeline
const TIMELINE_MS = {
  dolly: 2350, // Stage 4: unhurried forward camera push once doors swing ~75% open
  fading: 3850, // Arch & walls dissolve gently past camera edges
  settling: 4050, // Stage 5: couple names rose-gold reveal
  revealed: 5650, // Entrance overlay cleared; names settled
  photos: 5850, // Phase 4: introduce first couple photograph smoothly after names appear
};

const REDUCED_MOTION_TIMELINE_MS = {
  dolly: 220,
  fading: 420,
  settling: 520,
  revealed: 950,
  photos: 1050,
};

export function App() {
  const [phase, setPhase] = useState<EntrancePhase>("closed");
  const [showPhotos, setShowPhotos] = useState(false);
  const timersRef = useRef<number[]>([]);
  const music = useBackgroundMusic(BACKGROUND_MUSIC_SRC);

  useEffect(() => {
    for (const src of PRELOAD_ASSETS) {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {
          // Standard image loader still populates browser cache on rejection
        });
      }
    }

    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
    };
  }, []);

  const handleOpenInvitation = useCallback(() => {
    if (phase !== "closed") {
      return;
    }

    // Trigger background music directly inside user click gesture
    music.startFromUserGesture();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timing = prefersReducedMotion
      ? REDUCED_MOTION_TIMELINE_MS
      : TIMELINE_MS;

    setPhase("opening");

    const scheduleTimer = (fn: () => void, delay: number) => {
      const id = window.setTimeout(fn, delay);
      timersRef.current.push(id);
    };

    scheduleTimer(() => setPhase("dolly"), timing.dolly);
    scheduleTimer(() => setPhase("fading"), timing.fading);
    scheduleTimer(() => setPhase("settling"), timing.settling);
    scheduleTimer(() => setPhase("revealed"), timing.revealed);
    scheduleTimer(() => setShowPhotos(true), timing.photos);
  }, [phase, music]);

  const approaching =
    phase === "dolly" ||
    phase === "fading" ||
    phase === "settling" ||
    phase === "revealed";
  const settled = phase === "settling" || phase === "revealed";
  const showNames = phase === "settling" || phase === "revealed";

  return (
    <div className="invitation-app">
      <audio
        ref={music.audioRef}
        className="bg-music-audio"
        src={BACKGROUND_MUSIC_SRC}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      />
      <MusicToggle
        visible={phase !== "closed"}
        isPlaying={music.isPlaying}
        hasError={music.hasError}
        onToggle={music.toggle}
      />
      <RevealScreen
        approaching={approaching}
        settled={settled}
        showNames={showNames}
        showPhotos={showPhotos}
      />
      <WelcomeScreen phase={phase} onOpen={handleOpenInvitation} />
    </div>
  );
}

export default App;
