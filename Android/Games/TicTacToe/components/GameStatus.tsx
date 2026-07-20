import React from "react";
import { Text, StyleSheet } from "react-native";

type Props = {
  winner: string | null;
  draw: boolean;
  xTurn: boolean;
};

export default function GameStatus({ winner, draw, xTurn }: Props) {
  let message = "";

  if (winner) {
    message = `Winner: ${winner}`;
  } else if (draw) {
    message = "It's a Draw!";
  } else {
    message = `Turn: ${xTurn ? "X" : "O"}`;
  }

  return <Text style={styles.text}>{message}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
  },
});
