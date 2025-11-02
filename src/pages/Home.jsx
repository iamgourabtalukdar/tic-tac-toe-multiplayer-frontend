import { Link } from "react-router-dom";
import { FaUsers, FaUserFriends, FaTrophy, FaClock } from "react-icons/fa";

const Home = () => {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-6xl">
        {/* Hero Section */}
        <div className="animate-fadeIn mb-16 text-center">
          <h1 className="mb-6 text-6xl font-bold text-white md:text-8xl">
            Tic
            <span className="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Tac
            </span>
            Toe
          </h1>
          <p className="mb-4 text-xl text-gray-300 md:text-2xl">
            Challenge your friends in the ultimate strategy game
          </p>
          <div className="flex items-center justify-center space-x-6 text-gray-400">
            <div className="flex items-center space-x-2">
              <FaTrophy className="text-yellow-400" />
              <span>Track Your Wins</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaClock className="text-green-400" />
              <span>Real-time Gameplay</span>
            </div>
          </div>
        </div>

        {/* Game Mode Cards */}
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {/* Offline Mode Card */}
          <Link to="/offline/setup" className="group">
            <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-lg transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/50">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600 transition-transform duration-300 group-hover:scale-110">
                <FaUserFriends className="text-4xl text-white" />
              </div>
              <h2 className="mb-4 text-3xl font-bold text-white">
                Offline Mode
              </h2>
              <p className="mb-6 leading-relaxed text-gray-300">
                Play with a friend on the same device. Perfect for quick matches
                and friendly competition!
              </p>
              <ul className="mb-6 space-y-2 text-gray-400">
                <li className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-cyan-400"></span>
                  Local multiplayer
                </li>
                <li className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-cyan-400"></span>
                  Game history saved
                </li>
                <li className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-cyan-400"></span>
                  No internet required
                </li>
              </ul>
              <div className="rounded-full bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-3 text-center font-semibold text-white transition-all duration-300 group-hover:from-cyan-600 group-hover:to-blue-600">
                Start Playing
              </div>
            </div>
          </Link>

          {/* Online Mode Card */}
          <Link to="/online" className="group">
            <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-lg transition-all duration-300 hover:scale-105 hover:border-pink-400 hover:shadow-2xl hover:shadow-pink-500/50">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-pink-500 to-rose-600 transition-transform duration-300 group-hover:scale-110">
                <FaUsers className="text-4xl text-white" />
              </div>
              <h2 className="mb-4 text-3xl font-bold text-white">
                Online Mode
              </h2>
              <p className="mb-6 leading-relaxed text-gray-300">
                Create or join a room with a unique ID and play with friends
                anywhere in the world!
              </p>
              <ul className="mb-6 space-y-2 text-gray-400">
                <li className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-pink-400"></span>
                  Create private rooms
                </li>
                <li className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-pink-400"></span>
                  Join with Room ID
                </li>
                <li className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-pink-400"></span>
                  Real-time multiplayer
                </li>
              </ul>
              <div className="rounded-full bg-linear-to-r from-pink-500 to-rose-500 px-6 py-3 text-center font-semibold text-white transition-all duration-300 group-hover:from-pink-600 group-hover:to-rose-600">
                Start Playing
              </div>
            </div>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="mb-2 text-3xl font-bold text-cyan-400">0</div>
            <div className="text-sm text-gray-400">Games Played</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="mb-2 text-3xl font-bold text-green-400">0</div>
            <div className="text-sm text-gray-400">Wins</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="mb-2 text-3xl font-bold text-red-400">0</div>
            <div className="text-sm text-gray-400">Losses</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="mb-2 text-3xl font-bold text-yellow-400">0</div>
            <div className="text-sm text-gray-400">Draws</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
