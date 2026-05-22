import { useState } from "react";
import { calculateWinner } from "../utils/calculateWinner.js";

export function useTicTacToe() {
    const [history, setHistory] = useState([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);

    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];
    const winner = calculateWinner(currentSquares);

    const isDraw = !winner && currentSquares.every((square) =>square !== null)

    function handlePlay(i) {
        if (winner || currentSquares[i] || isDraw) return;

        const nextSquares = currentSquares.slice();
        nextSquares[i] = xIsNext ? 'X' : 'O';

        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    function jumpTo(nextMove) {
        setCurrentMove(nextMove);
    }

    let status;
    if (winner) {
        status = `Winner: ${winner}`;
    } else if (isDraw) {
        status = "It's a draw!";
    } else {
        status = `Next player: ${xIsNext ? 'X' : 'O'}`;
    }

    return {
        squares: currentSquares,
        status,
        winner,
        history,
        setHistory,
        setCurrentMove,
        handlePlay,
        jumpTo,
        xIsNext
    };
}

