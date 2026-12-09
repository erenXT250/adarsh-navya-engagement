import { useCallback, useEffect, useRef, useState } from "react";

export interface BackgroundMusicController {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
  isReady: boolean;
  hasError: boolean;
  startFromUserGesture: () => void;
  toggle: () => void;
}

const DEFAULT_VOLUME = 0.85;

/**
 * Manages a single HTML5 <audio> background track cleanly across desktop and mobile.
 * Playback stays stopped on initial load and starts only after the guest's gesture.
 */
export function useBackgroundMusic(audioSrc: string): BackgroundMusicController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.volume = DEFAULT_VOLUME;
    audio.loop = true;

    const handleCanPlay = () => {
      setIsReady(true);
      setHasError(false);
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setHasError(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      if (userPausedRef.current) {
        setIsPlaying(false);
        return;
      }
      audio.currentTime = 0;
      void audio.play().catch(() => {
        setIsPlaying(false);
      });
    };

    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("playing", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    if (audio.readyState >= 2) {
      setIsReady(true);
    }

    return () => {
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("playing", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      audio.pause();
    };
  }, [audioSrc]);

  const startFromUserGesture = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    userPausedRef.current = false;
    setHasError(false);
    audio.volume = DEFAULT_VOLUME;
    audio.loop = true;

    if (!audio.paused) {
      setIsPlaying(true);
      return;
    }

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasError) {
      return;
    }

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    audio.volume = DEFAULT_VOLUME;
    audio.loop = true;

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    } catch {
      setIsPlaying(false);
    }
  }, [hasError]);

  return {
    audioRef,
    isPlaying,
    isReady,
    hasError,
    startFromUserGesture,
    toggle,
  };
}
