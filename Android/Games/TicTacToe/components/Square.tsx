import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

type Props = {
  value: string | null;
  onPress: () => void;
};

export default function Square({ value, onPress }: Props) {
  return (
    <Pressable style={styles.square} onPress={onPress}>
      <Text style={styles.text}>{value}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  square: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: "#444",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  text: {
    fontSize: 42,
    fontWeight: "bold",
  },
});
