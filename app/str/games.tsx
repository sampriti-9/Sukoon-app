import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const TicTacToe = () => {
  const [board, setBoard] = useState<string[]>(Array(9).fill(''));
  const [status, setStatus] = useState<string>('You are: X');
  const [gameOver, setGameOver] = useState(false);
  const [playerTurn, setPlayerTurn] = useState(true); // true = user's turn

  const winningCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6],            // diagonals
  ];

  const checkWinner = (newBoard: string[]) => {
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }
    if (!newBoard.includes('')) return 'Tie';
    return null;
  };

  const handlePlayerMove = (index: number) => {
    if (board[index] || gameOver || !playerTurn) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    setPlayerTurn(false);

    const result = checkWinner(newBoard);
    if (result) handleGameEnd(result);
  };

  const handleGameEnd = (result: string) => {
    if (result === 'Tie') {
      setStatus("🤝 It's a Tie!");
    } else if (result === 'X') {
      setStatus('🎉 You Win!');
    } else if (result === 'O') {
      setStatus('🤖 AI Wins!');
    }
    setGameOver(true);
  };

  const aiMove = () => {
    const emptyIndices = board
      .map((val, idx) => (val === '' ? idx : null))
      .filter((val) => val !== null) as number[];

    if (emptyIndices.length === 0) return;

    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    const newBoard = [...board];
    newBoard[randomIndex] = 'O';
    setBoard(newBoard);
    setPlayerTurn(true);

    const result = checkWinner(newBoard);
    if (result) handleGameEnd(result);
  };

  useEffect(() => {
    if (!playerTurn && !gameOver) {
      const timeout = setTimeout(aiMove, 500); // slight delay for realism
      return () => clearTimeout(timeout);
    }
  }, [playerTurn]);

  const resetGame = () => {
    setBoard(Array(9).fill(''));
    setStatus('You are: X');
    setGameOver(false);
    setPlayerTurn(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🤖 Tic Tac Toe AI</Text>
      <Text style={[styles.status, gameOver && styles.finalStatus]}>
        {status}
      </Text>
      <View style={styles.board}>
        {board.map((cell, index) => (
          <TouchableOpacity
            key={index}
            style={styles.cell}
            onPress={() => handlePlayerMove(index)}
          >
            <Text style={styles.cellText}>{cell}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {gameOver && (
        <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
          <Text style={styles.resetText}>🔄 Play Again</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#880E4F',
    marginBottom: 10,
  },
  status: {
    fontSize: 22,
    color: '#4A0033',
    marginBottom: 20,
  },
  finalStatus: {
    fontWeight: 'bold',
    color: '#006400',
  },
  board: {
    width: 300,
    height: 300,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#F8BBD0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  cell: {
    width: '33.33%',
    height: '33.33%',
    borderWidth: 1,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellText: {
    fontSize: 48,
    color: '#6A1B9A',
    fontWeight: 'bold',
  },
  resetButton: {
    marginTop: 30,
    backgroundColor: '#F06292',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  resetText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default TicTacToe;
