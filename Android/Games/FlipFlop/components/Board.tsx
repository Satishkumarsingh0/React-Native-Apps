import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";

import Card from "./Card";
import { CardType } from "../types/Card";

interface BoardProps {
  cards: CardType[];
  columns: number;
  onCardPress: (id: number) => void;
}

export default function Board({ cards, columns, onCardPress }: BoardProps) {
  const screenWidth = Dimensions.get("window").width;

  const outerPadding = 20;
  const boardPadding = 10;
  const gap = 6;

  const availableWidth = screenWidth - outerPadding * 2 - boardPadding * 2;

  const cardSize = (availableWidth - gap * (columns - 1)) / columns;

  const rows = [];

  for (let i = 0; i < cards.length; i += columns) {
    rows.push(cards.slice(i, i + columns));
  }

  return (
    <View style={styles.container}>
      <View style={styles.board}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((card) => (
              <Card
                key={card.id}
                card={card}
                size={cardSize}
                onPress={onCardPress}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",

    alignItems: "center",
  },

  board: {
    padding: 10,

    backgroundColor: "#111827",

    borderRadius: 16,
  },

  row: {
    flexDirection: "row",

    justifyContent: "center",
  },
});
