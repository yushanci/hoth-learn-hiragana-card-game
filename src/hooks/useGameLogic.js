import { useEffect, useState, useCallback } from "react";

export const useGameLogic = (lessonData) => {
  const [cards, setCards] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const initializeGame = useCallback(() => {
    const cardSet = [];

    lessonData.forEach((pair, index) => {
      const pairId = `pair-${index}`;

      cardSet.push({
        id: `h-${index}-${Math.random()}`,
        display: pair.hiragana,
        matchId: pairId,
        audio: pair.audio,
        kind: "hira",
        isMatched: false,
      });

      cardSet.push({
        id: `r-${index}-${Math.random()}`,
        display: pair.romaji,
        matchId: pairId,
        audio: pair.audio,
        kind: "romaji",
        isMatched: false,
      });
    });

    setCards(cardSet.sort(() => Math.random() - 0.5));
    setSelectedIds([]);
    setScore(0);
    setMoves(0);
    setIsLocked(false);
  }, [lessonData]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const handleCardClick = (clickedCard) => {
    if (isLocked) return;
    if (clickedCard.isMatched) return;
    if (selectedIds.includes(clickedCard.id)) return;

    const nextSelected = [...selectedIds, clickedCard.id];
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setIsLocked(true);
      setMoves((m) => m + 1);

      const [id1, id2] = nextSelected;
      const c1 = cards.find((c) => c.id === id1);
      const c2 = cards.find((c) => c.id === id2);

      const isMatch = c1 && c2 && c1.matchId === c2.matchId;

      if (isMatch) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.matchId === c1.matchId ? { ...c, isMatched: true } : c
            )
          );
          setScore((s) => s + 1);
          setSelectedIds([]);
          setIsLocked(false);
        }, 160);
      } else {
        setTimeout(() => {
          setSelectedIds([]);
          setIsLocked(false);
        }, 520);
      }
    }
  };

  const isGameComplete = cards.length > 0 && cards.every((c) => c.isMatched);

  return {
    cards,
    score,
    moves,
    selectedIds,
    handleCardClick,
    initializeGame,
    isGameComplete,
  };
};