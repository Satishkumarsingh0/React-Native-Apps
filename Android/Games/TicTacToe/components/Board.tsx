import React from "react";
import { View, StyleSheet } from "react-native";
import Square from "./Square";

type Props = {
  board: (string | null)[];
  onPress: (index: number) => void;
};

export default function Board({ board, onPress }: Props) {
  return (
    <View style={styles.board}>
      {board.map((value, index) => (
        <Square key={index} value={value} onPress={() => onPress(index)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: 300,
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 30,
  },
});
