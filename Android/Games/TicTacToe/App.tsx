import React, { useState } from "react";
import { SafeAreaView, StyleSheet, Button } from "react-native";
import Board from "./components/Board";
import GameStatus from "./components/GameStatus";
import { calculateWinner } from "./utils/winner";

export default function App() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);

  const winner = calculateWinner(board);

  const isDraw = !winner && board.every((cell) => cell !== null);

  const handlePress = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xTurn ? "X" : "O";

    setBoard(newBoard);
    setXTurn(!xTurn);
  };

  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setXTurn(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <GameStatus winner={winner} draw={isDraw} xTurn={xTurn} />

      <Board board={board} onPress={handlePress} />

      <Button title="Restart Game" onPress={restartGame} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
});
