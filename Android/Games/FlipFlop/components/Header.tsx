import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

import { Difficulty } from "../types/Card";

interface HeaderProps {
  difficulty: Difficulty;
  moves: number;
  matched: number;
  totalPairs: number;
  seconds: number;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onNewGame: () => void;
}

export default function Header({
  difficulty,
  moves,
  matched,
  totalPairs,
  seconds,
  onDifficultyChange,
  onNewGame,
}: HeaderProps) {
  const minutes = Math.floor(seconds / 60);
  const remainSeconds = seconds % 60;

  const time = `${minutes}:${remainSeconds.toString().padStart(2, "0")}`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FlipFlop</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.label}>Moves</Text>
          <Text style={styles.value}>{moves}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.label}>Matched</Text>
          <Text style={styles.value}>
            {matched}/{totalPairs}
          </Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.label}>Time</Text>
          <Text style={styles.value}>{time}</Text>
        </View>
      </View>

      <View style={styles.difficultyContainer}>
        {(["Easy", "Medium", "Hard"] as Difficulty[]).map((level) => (
          <Pressable
            key={level}
            onPress={() => onDifficultyChange(level)}
            style={[
              styles.difficultyButton,
              difficulty === level && styles.selectedDifficulty,
            ]}
          >
            <Text
              style={[
                styles.difficultyText,
                difficulty === level && styles.selectedDifficultyText,
              ]}
            >
              {level}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.newGameButton} onPress={onNewGame}>
        <Text style={styles.newGameText}>New Game</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statBox: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: "#1F2937",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#374151",
  },

  label: {
    color: "#9CA3AF",
    fontSize: 13,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 4,
  },

  difficultyContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  difficultyButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#1F2937",
    borderWidth: 1,
    borderColor: "#374151",
    alignItems: "center",
  },

  selectedDifficulty: {
    backgroundColor: "#2563EB",
    borderColor: "#3B82F6",
  },

  difficultyText: {
    color: "#D1D5DB",
    fontWeight: "600",
  },

  selectedDifficultyText: {
    color: "#FFFFFF",
  },

  newGameButton: {
    backgroundColor: "#22C55E",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },

  newGameText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
