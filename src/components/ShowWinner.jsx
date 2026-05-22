import { useState, useEffect } from 'react';

export default function ShowWinner({ winner, duration, onClose, isDraw }) {
    const [isVisible, setIsVisible] = useState(false);
    const shouldOpen = Boolean(winner) || isDraw;

    useEffect(() => {
        if (!shouldOpen) return;

        const entryTimeout = setTimeout(() => setIsVisible(true), 10);

        // Inicia o fade-out um pouco antes de sumir
        const exitTimeout = setTimeout(() => setIsVisible(false), duration - 300);

        // Dispara o onClose para resetar o estado no componente pai
        const unmountTimeout = setTimeout(() => {
            if (onClose) onClose();
        }, duration);

        return () => {
            clearTimeout(entryTimeout);
            clearTimeout(exitTimeout);
            clearTimeout(unmountTimeout);
        };
    }, [shouldOpen, duration, onClose]);

    if (!shouldOpen) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`max-w-md w-full p-8 bg-white rounded-2xl shadow-2xl border border-white/10 text-center transform transition-all duration-300 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
                <p className="text-sm font-semibold uppercase tracking-widest bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 animate-pulse">
                    {isDraw ? "Fim de jogo!" : "E o vencedor é..."}
                </p>
                <p className={`mt-2 text-2xl font-bold ${winner === 'X' ? 'text-blue-600' : ''} ${winner === 'O' ? 'text-red-600' : ''} ${isDraw? 'text-gray-600': ''} drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]`}>
                    {isDraw ? "Deu Empate!" : winner}
                </p>
            </div>
        </div>
    )
}