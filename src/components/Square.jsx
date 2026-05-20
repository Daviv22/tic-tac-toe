export function Square({ value, onSquareClick, winner }) {
    return (
        <button className={`
                  w-24 h-24 text-4xl font-bold rounded-lg
                  transition-all duration-200 transform
                  ${value === 'X' ? 'text-blue-600 bg-blue-50' : ''}
                  ${value === 'O' ? 'text-red-600 bg-red-50' : ''}
                  ${!value && !winner ? 'bg-gray-50 hover:bg-gray-100 hover:scale-105 cursor-pointer' : ''}
                  border-2 border-gray-200
                  shadow-md
                `} onClick={onSquareClick}>
            {value}
        </button>
    );
}