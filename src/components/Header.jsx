export default function Header({ xIsNext }) {

    return (
        <header className="w-full p-4">
            <div className="flex flex-col items-center justify-center gap-2">
                <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Jogo da Velha</h1>
                <div className="flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
                    <span className={`text-xl font-bold ${xIsNext ? 'text-gray-600' : 'text-green-600'} drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]`}>O</span>
                    <span className="text-sm font-semibold text-zinc-500 uppercase tracking-widest px-2 border-x border-zinc-700">vs</span>
                    <span className={`text-xl font-bold ${xIsNext ? 'text-green-600' : 'text-gray-600'} drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]`}>X</span>
                </div>
            </div>
        </header>
    )
}