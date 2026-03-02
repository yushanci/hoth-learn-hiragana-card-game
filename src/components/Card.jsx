import { useRef } from "react";

export const Card = ({ card, onClick, isSelected }) => {
  const audioRef = useRef(null);

  const playAudio = (e) => {
    e.stopPropagation();
    if (!card.audio) return;

    try {
      if (!audioRef.current || audioRef.current.src !== card.audio) {
        audioRef.current = new Audio(card.audio);
      }
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((err) => console.log("play fail", err));
    } catch (err) {
      console.log("Audio error:", err);
    }
  };

  return (
    <div
      className={[
        "card2",
        isSelected ? "selected" : "",
        card.isMatched ? "matched" : "",
      ].join(" ")}
      onClick={() => onClick(card)}
      role="button"
      tabIndex={0}
    >
      <div className="card2-text">{card.display}</div>

      <button
        type="button"
        className="audio-btn2"
        onClick={playAudio}
        aria-label="Play audio"
      >
        🔊
      </button>
    </div>
  );
};