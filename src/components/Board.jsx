import { Square } from './Square';

export function Board({ squares, onSquareClick }) {
    const renderSquare = (i) => (
        <Square key={i} value={squares[i]} onSquareClick={() => onSquareClick(i)} />
    );

    return (
        <>
            <div className="board-row">
                {[0, 1, 2].map(i => renderSquare(i))}
            </div>
            <div className="board-row">
                {[3, 4, 5].map(i => renderSquare(i))}
            </div>
            <div className="board-row">
                {[6, 7, 8].map(i => renderSquare(i))}
            </div>
        </>
    );
}