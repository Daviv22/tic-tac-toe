import { useTicTacToe } from '../hooks/useTicTacToe';
import { Board } from './Board';

export default function Game() {
    const { squares, status, history, handlePlay, jumpTo } = useTicTacToe();

    const moves = history.map((_, move) => {
        const description = move > 0 ? `Go to move #${move}` : 'Go to game start';
        return (
            <li key={move}>
                <button onClick={() => jumpTo(move)}>{description}</button>
            </li>
        );
    });

    return (
        <div className="game">
            <div className="game-board">
                <div className="status">{status}</div>
                <Board squares={squares} onSquareClick={handlePlay} />
            </div>
            <div className="game-info">
                <ol>{moves}</ol>
            </div>
        </div>
    );
}