export default function Header() {

    return (
        <header className="w-full p-4">
            <div className="flex flex-col items-center justify-center gap-2">
                <h1 className="text-4xl">Jogo da Velha</h1>
                <div>
                    <span>O</span>
                    <span>X</span>
                    <span>O</span>
                </div>
            </div>
        </header>
    )
}