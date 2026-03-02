import { useMemo, useState } from "react";
import { Card } from "./components/card";
import { GameHeader } from "./components/GameHeader";
import { WinMessage } from "./components/WinMessage";
import { useGameLogic } from "./hooks/useGameLogic";
import { HIRAGANA_GROUPS } from "./data/hiraganaData";
import "./App.css";

const LESSONS = [
  { key: "lesson1", jp: "あ行", en: "A-row" },
  { key: "lesson2", jp: "か行", en: "KA-row" },
  { key: "lesson3", jp: "さ行", en: "SA-row" },
  { key: "lesson4", jp: "た行", en: "TA-row" },
  { key: "lesson5", jp: "な行", en: "NA-row" },
  { key: "lesson6", jp: "は行", en: "HA-row" },
  { key: "lesson7", jp: "ま行", en: "MA-row" },
  { key: "lesson8", jp: "や行", en: "YA-row" },
  { key: "lesson9", jp: "ら行", en: "RA-row" },
  { key: "lesson10", jp: "わ行", en: "WA-row" },
];

export default function App() {
  const [currentLesson, setCurrentLesson] = useState("lesson1");

  const gameData = useMemo(() => {
    if (currentLesson === "mixed") {
      const allPairs = Object.values(HIRAGANA_GROUPS).flat();
      // 8 pairs => 16 cards
      return [...allPairs].sort(() => Math.random() - 0.5).slice(0, 8);
    }
    return HIRAGANA_GROUPS[currentLesson] || [];
  }, [currentLesson]);

  const {
    cards,
    score,
    moves,
    selectedIds,
    handleCardClick,
    initializeGame,
    isGameComplete,
  } = useGameLogic(gameData);

  return (
    <div className="page">
      <div className="app">
        {/* Tabs */}
        <div className="lesson-nav">
          {LESSONS.map((l) => (
            <button
              key={l.key}
              className={`lesson-btn ${currentLesson === l.key ? "active" : ""}`}
              onClick={() => setCurrentLesson(l.key)}
            >
              <span className="lesson-jp">{l.jp}</span>
              <span className="lesson-en">{l.en}</span>
            </button>
          ))}

          <button
            className={`lesson-btn ${currentLesson === "mixed" ? "active" : ""}`}
            onClick={() => setCurrentLesson("mixed")}
          >
            <span className="lesson-jp">ミックス</span>
            <span className="lesson-en">Mixed</span>
          </button>
        </div>

        {/* Header */}
        <GameHeader score={score} moves={moves} onReset={initializeGame} />

        {/* Description */}
        <div className="description">
          <div className="description-title">How to Play</div>
          <div className="description-text">
            <p>
              Match <b>Hiragana</b> with its <b>Romaji</b>.
            </p>
            <p>
              Click <b>two cards</b> to make a pair. Tap 🔊 to hear pronunciation
              anytime.
            </p>
          </div>
        </div>

        {/* Win */}
        {isGameComplete && <WinMessage moves={moves} />}

        {/* Board */}
        <div className={`cards-grid grid-${cards.length}`}>
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onClick={handleCardClick}
              isSelected={selectedIds.includes(card.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}