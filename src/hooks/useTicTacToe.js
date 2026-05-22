import { useState, useEffect } from "react";
import { calculateWinner } from "../utils/calculateWinner.js";
import { chooseField } from "../utils/aiAlgorithm.js";

export function useTicTacToe() {
    const [history, setHistory] = useState([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);

    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];
    const winner = calculateWinner(currentSquares);

    const isDraw = !winner && currentSquares.every((square) =>square !== null)

    const HUMAN_SIGN = 'X';
    const AI_SIGN = 'O';

    const isAiTurn = !xIsNext && !winner && !isDraw;

    function handlePlay(i) {
        if (winner || currentSquares[i] || isDraw) return;

        const nextSquares = currentSquares.slice();
        nextSquares[i] = xIsNext ? 'X' : 'O';

        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    // --- EFEITO AUTOMÁTICO DA IA ---
    useEffect(() => {
        if (!isAiTurn) return;

        // Adiciona um delay de 500ms para a IA não jogar instantaneamente (fica mais natural)
        const aiTimeout = setTimeout(() => {

            // Criação do Adaptador: Transforma o array do React na interface que a IA precisa
            let simulatedSquares = currentSquares.slice();
            let lastMovedSign = HUMAN_SIGN; // Controla quem jogou por último na simulação

            const boardAdapter = {
                // Retorna os índices das casas vazias (null)
                getEmptyFieldsIdx: () => {
                    return simulatedSquares
                        .map((sq, idx) => (sq === null ? idx : null))
                        .filter((idx) => idx !== null);
                },
                // Modifica o tabuleiro simulado (Backtracking do Minimax)
                setFieldForAiLogic: (num, sign) => {
                    simulatedSquares[num] = sign;
                    lastMovedSign = sign;
                },
                // Checa se o tabuleiro simulado tem um vencedor
                checkForWin: () => {
                    return calculateWinner(simulatedSquares) !== null;
                },
                // Checa se o tabuleiro simulado deu empate
                checkForDraw: () => {
                    const hasWinner = calculateWinner(simulatedSquares) !== null;
                    const isFull = simulatedSquares.every(sq => sq !== null);
                    return !hasWinner && isFull;
                },
                // Diz para a IA quem acabou de pontuar na simulação
                getLastPlayerSign: () => {
                    return lastMovedSign;
                }
            };

            // Executa a IA para obter a melhor casa (0 a 8)
            const aiChoice = chooseField(boardAdapter, AI_SIGN, HUMAN_SIGN);

            // Faz a IA jogar efetivamente no estado do React
            handlePlay(aiChoice);

        }, 500);

        return () => clearTimeout(aiTimeout);
    }, [currentMove, isAiTurn]); // Executa sempre que o movimento mudar e for o turno da IA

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
        xIsNext,
        isAiTurn
    };
}

