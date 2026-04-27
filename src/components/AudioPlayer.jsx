import React, { useState } from "react";

const AudioPlayer = ({ url, currentAudio, setCurrentAudio }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    if (currentAudio && currentAudio.src === url) {
      if (!currentAudio.paused) {
        currentAudio.pause();
        setIsPlaying(false);
      } else {
        currentAudio.play();
        setIsPlaying(true);
      }
      return;
    }

    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    const newAudio = new Audio(url);
    setCurrentAudio(newAudio);
    newAudio.play();
    setIsPlaying(true);

    newAudio.addEventListener("ended", () => setIsPlaying(false));
    newAudio.addEventListener("pause", () => setIsPlaying(false));
    newAudio.addEventListener("play", () => setIsPlaying(true));
  };

  return (
    <button
      onClick={handlePlayPause}
      title={isPlaying ? "Hentikan" : "Putar Audio"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 14px",
        borderRadius: 20,
        border: isPlaying
          ? "1.5px solid #d4af37"
          : "1.5px solid rgba(13,61,38,0.3)",
        background: isPlaying
          ? "linear-gradient(135deg, #d4af37, #f0c040)"
          : "linear-gradient(135deg, #0a5c36, #0d6b40)",
        color: isPlaying ? "#3d2b00" : "#fff",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 0.2s",
        boxShadow: isPlaying
          ? "0 2px 12px rgba(212,175,55,0.4)"
          : "0 2px 8px rgba(13,61,38,0.25)",
        fontFamily: "sans-serif",
        letterSpacing: 0.3,
      }}
    >
      <span style={{ fontSize: 14 }}>
        {isPlaying ? "◼" : "▶"}
      </span>
      <span>{isPlaying ? "Stop" : "Play"}</span>
    </button>
  );
};

export default AudioPlayer;
