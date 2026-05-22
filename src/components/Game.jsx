import { useTicTacToe } from '../hooks/useTicTacToe';
import { Board } from './Board';
import { RotateCcw } from "lucide-react";
import Header from './Header';
import Difficulty from './Difficulty';
import ShowWinner from './ShowWinner';

export default function Game() {
    const { squares, winner, isDraw, history, setHistory, setCurrentMove, handlePlay, jumpTo, xIsNext } = useTicTacToe();

    const moves = history.map((_, move) => {
        const description = move > 0 ? `Go to move #${move}` : 'Go to game start';
        return (
            <button key={move} onClick={() => jumpTo(move)} className={`
                w-full flex items-center justify-center gap-2 font-semibold 
                py-3 px-6 rounded-lg transition-colors duration-200 text-white
                ${move > 0 ? 'bg-purple-400 hover:bg-purple-500' : 'bg-purple-600 hover:bg-purple-700'}
                `}>{description}
            </button>
        );
    });

    function restartGame() {
        setCurrentMove(0)
        setHistory([Array(9).fill(null)]);
    }

    return (
        <>
            <Header xIsNext={xIsNext}/>
            <main className="overflow-y-hidden grid grid-cols-5 items-center bg-gray-50">
                <ShowWinner winner={winner} isDraw={isDraw} duration={3000} onClose={restartGame} />
                <div className="col-start-2 col-span-3 flex items-center justify-center">
                    <div className="w-96 bg-white rounded-xl shadow-2xl p-8">
                        <Difficulty />
                        <Board squares={squares} onSquareClick={handlePlay} winner={winner}/>
                    </div>
                </div>
                <div className="col-span-1 p-4 border-l border-gray-200 h-full flex flex-col justify-normal">
                    <h3 className="font-semibold mb-2">Histórico:</h3>
                    <div className="grid grid-rows-11 space-y-1">
                        {moves}
                        <button onClick={restartGame}
                            className="row-start-11 w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                            <RotateCcw size={20}/>
                            Restart
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}