import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { CardType } from "../types/Card";

interface CardProps {
  card: CardType;
  size: number;
  onPress: (id: number) => void;
}

export default function Card({ card, size, onPress }: CardProps) {
  const isVisible = card.flipped || card.matched;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        {
          width: size,
          height: size,
          opacity: pressed ? 0.8 : 1,
          transform: [
            {
              scale: pressed ? 0.95 : 1,
            },
          ],
        },
        card.matched && styles.matchedCard,
      ]}
      disabled={isVisible}
      onPress={() => onPress(card.id)}
    >
      <Text style={styles.emoji}>{isVisible ? card.emoji : "❓"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 6,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#1F2937",

    borderWidth: 2,
    borderColor: "#374151",

    borderRadius: 16,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.35,

    shadowRadius: 4,

    elevation: 6,
  },

  matchedCard: {
    backgroundColor: "#14532D",

    borderColor: "#22C55E",
  },

  emoji: {
    fontSize: 34,
  },
});
