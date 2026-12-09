import React from "react";

interface MusicToggleProps {
  visible: boolean;
  isPlaying: boolean;
  hasError: boolean;
  onToggle: () => void;
}

export const MusicToggle: React.FC<MusicToggleProps> = ({
  visible,
  isPlaying,
  hasError,
  onToggle,
}) => {
  const label = hasError
    ? "Background music unavailable"
    : isPlaying
      ? "Pause background music"
      : "Play background music";

  return (
    <button
      type="button"
      data-testid="music-toggle-btn"
      data-playing={isPlaying}
      className={`music-toggle-btn ${visible ? "music-toggle-btn--visible" : ""} ${isPlaying ? "music-toggle-btn--playing" : "music-toggle-btn--muted"}`}
      onClick={onToggle}
      disabled={!visible || hasError}
      aria-label={label}
      aria-pressed={isPlaying}
      title={label}
    >
      {isPlaying ? (
        <span className="music-wave" aria-hidden="true">
          <span className="music-wave__bar music-wave__bar--1" />
          <span className="music-wave__bar music-wave__bar--2" />
          <span className="music-wave__bar music-wave__bar--3" />
          <span className="music-wave__bar music-wave__bar--4" />
        </span>
      ) : (
        <svg
          className="music-muted-icon"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 17.25C9 18.49 7.88 19.5 6.5 19.5C5.12 19.5 4 18.49 4 17.25C4 16.01 5.12 15 6.5 15C7.88 15 9 16.01 9 17.25ZM9 17.25V7.1L18.5 5.25V14.75"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 14.75C18.5 15.99 17.38 17 16 17C14.62 17 13.5 15.99 13.5 14.75C13.5 13.51 14.62 12.5 16 12.5C17.38 12.5 18.5 13.51 18.5 14.75Z"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M4.25 4.25L19.75 19.75"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
};
