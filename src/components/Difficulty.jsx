import { setAiPercentage } from "../utils/aiAlgorithm.js";

export default function Difficulty () {
    function handleChange(event) {
        const selectedPercentage = event.target.value;
        setAiPercentage(Number(selectedPercentage));
    }

    return (
        <div className="flex min-h-25 items-center justify-center bg-gray-50 p-4 rounded-xl">
            <form className="w-full max-w-xs">
                <select onChange={handleChange} defaultValue="75" name="levels" className="w-full appearance-none rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 pr-10 text-gray-900 dark:text-gray-100 shadow-sm transition-all focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer font-medium text-sm">
                    <option value="0" className="text-green-600 dark:text-green-400 font-medium">Easy</option>
                    <option value="75" className="text-yellow-600 dark:text-yellow-400 font-medium">Medium</option>
                    <option value="90" className="text-orange-600 dark:text-orange-400 font-medium">Hard</option>
                    <option value="100" className="text-red-600 dark:text-red-400 font-medium">Unbeatable</option>
                </select>
            </form>
        </div>
    )
}