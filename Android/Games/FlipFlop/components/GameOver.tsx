import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { Difficulty } from "../types/Card";

interface GameOverProps {
  visible: boolean;

  difficulty: Difficulty;

  moves: number;

  matched: number;

  totalPairs: number;

  seconds: number;

  bestMoves: number | null;

  bestTime: number | null;

  isNewBest: boolean;

  onPlayAgain: () => void;

  onChangeDifficulty: (difficulty: Difficulty) => void;
}

export default function GameOver({
  visible,
  moves,
  matched,
  totalPairs,
  seconds,
  difficulty,
  bestMoves,
  bestTime,
  isNewBest,
  onPlayAgain,
  onChangeDifficulty,
}: GameOverProps) {
  const minutes = Math.floor(seconds / 60);
  const remain = seconds % 60;

  const time = `${minutes}:${remain.toString().padStart(2, "0")}`;
  const bestMinutes = bestTime ? Math.floor(bestTime / 60) : 0;

  const bestRemain = bestTime ? bestTime % 60 : 0;

  const formattedBestTime =
    bestTime !== null
      ? `${bestMinutes}:${bestRemain.toString().padStart(2, "0")}`
      : "--:--";

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.emoji}>🏆</Text>

          <Text style={styles.title}>Congratulations!</Text>

          <Text style={styles.subtitle}>You matched every card!</Text>

          <View style={styles.statsContainer}>
            <View style={styles.statRow}>
              <Text style={styles.label}>Difficulty</Text>
              <Text style={styles.value}>{difficulty}</Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.label}>Moves</Text>
              <Text style={styles.value}>{moves}</Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.label}>Matched</Text>
              <Text style={styles.value}>
                {matched}/{totalPairs}
              </Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.label}>Time</Text>
              <Text style={styles.value}>{time}</Text>
            </View>
          </View>
          <View style={styles.bestScoreContainer}>
            <Text style={styles.bestTitle}>🏆 Best Score</Text>

            <View style={styles.statRow}>
              <Text style={styles.label}>Moves</Text>

              <Text style={styles.value}>{bestMoves ?? "--"}</Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.label}>Time</Text>

              <Text style={styles.value}>{formattedBestTime}</Text>
            </View>

            {isNewBest && (
              <Text style={styles.newBest}>⭐ NEW BEST SCORE!</Text>
            )}
          </View>
          <Pressable style={styles.playAgainButton} onPress={onPlayAgain}>
            <Text style={styles.playAgainText}>▶ Play Again</Text>
          </Pressable>

          <Text style={styles.changeTitle}>Change Difficulty</Text>

          <View style={styles.levelRow}>
            {(["Easy", "Medium", "Hard"] as Difficulty[]).map((level) => (
              <Pressable
                key={level}
                style={styles.levelButton}
                onPress={() => onChangeDifficulty(level)}
              >
                <Text style={styles.levelText}>{level}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  bestScoreContainer: {
    marginBottom: 20,

    backgroundColor: "#1F2937",

    padding: 14,

    borderRadius: 12,

    borderWidth: 1,

    borderColor: "#374151",
  },

  bestTitle: {
    color: "#FACC15",

    fontSize: 18,

    fontWeight: "bold",

    marginBottom: 10,

    textAlign: "center",
  },

  newBest: {
    color: "#22C55E",

    marginTop: 10,

    textAlign: "center",

    fontWeight: "bold",

    fontSize: 16,
  },
  container: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#374151",
  },

  emoji: {
    fontSize: 56,
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 6,
    marginBottom: 20,
    textAlign: "center",
    color: "#9CA3AF",
    fontSize: 16,
  },

  statsContainer: {
    marginBottom: 20,
  },

  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  label: {
    color: "#9CA3AF",
    fontSize: 16,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  playAgainButton: {
    backgroundColor: "#22C55E",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  playAgainText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  changeTitle: {
    color: "#D1D5DB",
    fontSize: 15,
    marginBottom: 10,
    textAlign: "center",
    fontWeight: "600",
  },

  levelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  levelButton: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: "#1F2937",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#374151",
  },

  levelText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
