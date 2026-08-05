import React, { useEffect, useState } from "react";

import { StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Board from "./components/Board";
import Header from "./components/Header";
import GameOver from "./components/GameOver";

import { CardType, Difficulty, DIFFICULTY_CONFIG } from "./types/Card";

import { createCards } from "./data/cards";
import { getBestScore, updateBestScore } from "./utils/storage";

export default function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");

  const [cards, setCards] = useState<CardType[]>(() => createCards("Easy"));

  const [selected, setSelected] = useState<number[]>([]);

  const [moves, setMoves] = useState(0);

  const [matchedPairs, setMatchedPairs] = useState(0);

  const [seconds, setSeconds] = useState(0);

  const [gameWon, setGameWon] = useState(false);

  const [busy, setBusy] = useState(false);

  const totalPairs = DIFFICULTY_CONFIG[difficulty].pairs;

  const columns = DIFFICULTY_CONFIG[difficulty].columns;
  const [bestMoves, setBestMoves] = useState<number | null>(null);

  const [bestTime, setBestTime] = useState<number | null>(null);

  const [isNewBest, setIsNewBest] = useState(false);
  //--------------------------------------------------
  // Timer
  //--------------------------------------------------

  useEffect(() => {
    if (gameWon) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameWon]);

  //--------------------------------------------------
  // Start New Game
  //--------------------------------------------------

  function startNewGame(level: Difficulty = difficulty) {
    setDifficulty(level);

    setCards(createCards(level));

    setSelected([]);

    setMoves(0);

    setMatchedPairs(0);

    setSeconds(0);

    setBusy(false);

    setGameWon(false);
    (async () => {
      const best = await getBestScore(level);

      setBestMoves(best?.moves ?? null);
      setBestTime(best?.seconds ?? null);
      setIsNewBest(false);
    })();
  }

  //--------------------------------------------------
  // Card Press
  //--------------------------------------------------

  function handleCardPress(id: number) {
    if (busy) return;

    const card = cards.find((c) => c.id === id);

    if (!card) return;

    if (card.flipped) return;

    if (card.matched) return;

    if (selected.length >= 2) return;

    const updatedCards = cards.map((c) =>
      c.id === id
        ? {
            ...c,
            flipped: true,
          }
        : c,
    );

    setCards(updatedCards);

    setSelected((prev) => [...prev, id]);
  }
  //--------------------------------------------------
  // Match Checking
  //--------------------------------------------------

  useEffect(() => {
    if (selected.length !== 2) return;

    setBusy(true);

    const first = cards.find((card) => card.id === selected[0]);

    const second = cards.find((card) => card.id === selected[1]);

    if (!first || !second) {
      setBusy(false);

      setSelected([]);

      return;
    }

    setMoves((prev) => prev + 1);

    //--------------------------------------------------
    // Match
    //--------------------------------------------------

    if (first.emoji === second.emoji) {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.id === first.id || card.id === second.id
              ? {
                  ...card,
                  matched: true,
                }
              : card,
          ),
        );

        setMatchedPairs((prev) => prev + 1);

        setSelected([]);

        setBusy(false);
      }, 400);
    }

    //--------------------------------------------------
    // Not Match
    //--------------------------------------------------
    else {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.id === first.id || card.id === second.id
              ? {
                  ...card,
                  flipped: false,
                }
              : card,
          ),
        );

        setSelected([]);

        setBusy(false);
      }, 800);
    }
  }, [selected]);

  //--------------------------------------------------
  // Win Detection
  //--------------------------------------------------

  useEffect(() => {
    if (matchedPairs === totalPairs && totalPairs > 0) {
      (async () => {
        const isNew = await updateBestScore(difficulty, moves, seconds);

        const best = await getBestScore(difficulty);

        setBestMoves(best?.moves ?? null);
        setBestTime(best?.seconds ?? null);
        setIsNewBest(isNew);

        setGameWon(true);
      })();
    }
  }, [matchedPairs, totalPairs, difficulty, moves, seconds]);
  //--------------------------------------------------
  // UI
  //--------------------------------------------------

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Header
          difficulty={difficulty}
          moves={moves}
          matched={matchedPairs}
          totalPairs={totalPairs}
          seconds={seconds}
          onDifficultyChange={(level) => startNewGame(level)}
          onNewGame={() => startNewGame(difficulty)}
        />

        <View style={styles.boardContainer}>
          <Board
            cards={cards}
            columns={columns}
            onCardPress={handleCardPress}
          />
        </View>

        <GameOver
          visible={gameWon}
          difficulty={difficulty}
          moves={moves}
          matched={matchedPairs}
          totalPairs={totalPairs}
          seconds={seconds}
          bestMoves={bestMoves}
          bestTime={bestTime}
          isNewBest={isNewBest}
          onPlayAgain={() => startNewGame(difficulty)}
          onChangeDifficulty={(level) => startNewGame(level)}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  boardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});
