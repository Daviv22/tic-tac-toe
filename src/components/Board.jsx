import { Square } from './Square';

export function Board({ squares, onSquareClick, winner }) {
    const renderSquare = (i) => (
        <Square key={i} value={squares[i]} onSquareClick={() => onSquareClick(i)} winner={winner} />
    );

    return (
        <div className="grid grid-cols-3 gap-3 mb-6">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => renderSquare(i))}
        </div>
    );
}