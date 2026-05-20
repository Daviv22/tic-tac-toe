import { useTicTacToe } from '../hooks/useTicTacToe';
import { Board } from './Board';

export default function Game() {
    const { squares, status, winner, history, handlePlay, jumpTo } = useTicTacToe();

    const moves = history.map((_, move) => {
        const description = move > 0 ? `Go to move #${move}` : 'Go to game start';
        return (
            <li key={move}>
                <button onClick={() => jumpTo(move)} className={`
                    w-full flex items-center justify-center gap-2 font-semibold 
                    py-3 px-6 rounded-lg transition-colors duration-200 text-white
                    ${move > 0 ? 'bg-purple-400 hover:bg-purple-500' : 'bg-purple-600 hover:bg-purple-700'}
                    `}>{description}</button>
            </li>
        );
    });

    return (
        <div className="w-full flex items-center justify-center ">
            <div className="bg-white rounded-xl shadow-2xl p-8">
                <div className="status">{status}</div>
                <Board squares={squares} onSquareClick={handlePlay} winner={winner}/>
            </div>
            <div className="game-info">
                <ol>{moves}</ol>
            </div>
        </div>
    );
}