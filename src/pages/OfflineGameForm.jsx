import { FaTrophy } from "react-icons/fa";
import { Link, useNavigate, useOutletContext } from "react-router-dom";

const OfflineGameForm = () => {
  const navigate = useNavigate();
  const { player1Name, setPlayer1Name, player2Name, setPlayer2Name } =
    useOutletContext();
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-lg">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600">
              <FaTrophy className="text-4xl text-white" />
            </div>
            <h2 className="mb-2 text-3xl font-bold text-white">Offline Mode</h2>
            <p className="text-gray-300">Enter player names to begin</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block font-medium text-white">
                Player 1 (X)
              </label>
              <input
                type="text"
                value={player1Name}
                onChange={(e) => setPlayer1Name(e.target.value)}
                placeholder="Enter player 1 name"
                className="w-full rounded-xl border-2 border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 transition-colors duration-300 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-white">
                Player 2 (O)
              </label>
              <input
                type="text"
                value={player2Name}
                onChange={(e) => setPlayer2Name(e.target.value)}
                placeholder="Enter player 2 name"
                className="w-full rounded-xl border-2 border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 transition-colors duration-300 focus:border-pink-400 focus:outline-none"
              />
            </div>

            <button
              onClick={() => navigate("/offline/play")}
              disabled={!player1Name?.trim() || !player2Name?.trim()}
              className="w-full rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-cyan-600 hover:to-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              Start Game
            </button>

            <Link
              to="/offline/play"
              className="block w-full rounded-xl bg-white/10 px-6 py-4 text-center font-semibold text-white transition-all duration-300 hover:bg-white/20"
            >
              Skip Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OfflineGameForm;
