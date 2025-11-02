import { useState } from "react";
import Board from "./Board";
import { FaRedo, FaHome, FaCopy } from "react-icons/fa";

const OnlineGame = () => {
  const [mode, setMode] = useState("menu"); // 'menu', 'create', 'join', 'waiting', 'playing'
  const [roomId, setRoomId] = useState("");
  const [playerName, setPlayerName] = useState("");

  // Placeholder game state
  const [squares] = useState(Array(9).fill(null));
  const [winningSquares] = useState(null);

  const copyRoomId = () => {
    navigator.clipboard.writeText(roomId);
  };

  // Playing Screen
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Player 1 Info */}
          <div className="rounded-3xl border-2 border-pink-400/50 bg-white/10 p-6 backdrop-blur-lg">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-pink-400 to-rose-500">
                <span className="text-4xl font-bold text-white">X</span>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">
                {playerName}
              </h3>
              <div className="mb-4 rounded-xl bg-pink-500/20 p-3">
                <p className="text-sm text-pink-300">Your Turn</p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-gray-300">Room ID:</span>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white">{roomId}</span>
                    <button
                      onClick={copyRoomId}
                      className="text-cyan-400 hover:text-cyan-300"
                    >
                      <FaCopy className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Game Board */}
          <div className="lg:col-span-1">
            <div className="mb-6 rounded-3xl border-2 border-white/20 bg-white/10 p-6 backdrop-blur-lg">
              <div className="mb-6 text-center">
                <h2 className="mb-2 text-2xl font-bold text-white">
                  Online Match
                </h2>
                <p className="text-gray-300">
                  Turn: <span className="font-semibold text-pink-400">You</span>
                </p>
              </div>
              <Board
                squares={squares}
                onClick={(index) => console.log("Square clicked:", index)}
                winningSquares={winningSquares}
              />
            </div>

            {/* Game Controls */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-2 rounded-xl bg-linear-to-r from-pink-500 to-rose-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-pink-600 hover:to-rose-600 active:scale-95">
                <FaRedo />
                <span>Rematch</span>
              </button>
              <button
                onClick={() => setMode("menu")}
                className="flex items-center justify-center space-x-2 rounded-xl bg-white/10 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white/20 active:scale-95"
              >
                <FaHome />
                <span>Leave</span>
              </button>
            </div>
          </div>

          {/* Player 2 Info */}
          <div className="rounded-3xl border-2 border-cyan-400/50 bg-white/10 p-6 backdrop-blur-lg">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-cyan-400 to-blue-500">
                <span className="text-4xl font-bold text-white">O</span>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">Opponent</h3>
              <div className="mb-4 rounded-xl bg-gray-500/20 p-3">
                <p className="text-sm text-gray-400">Waiting...</p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Connection:</span>
                  <span className="flex items-center font-medium text-green-400">
                    <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-green-400"></span>
                    Connected
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Chat */}
        <div className="mt-8 rounded-3xl border-2 border-white/20 bg-white/10 p-6 backdrop-blur-lg">
          <h3 className="mb-4 text-2xl font-bold text-white">Game Chat</h3>
          <div className="mb-4 h-32 overflow-y-auto rounded-xl bg-white/5 p-4">
            <p className="text-center text-sm text-gray-400">
              Chat will appear here...
            </p>
          </div>
          <div className="flex space-x-3">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 rounded-xl border-2 border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 transition-colors duration-300 focus:border-pink-400 focus:outline-none"
            />
            <button className="rounded-xl bg-linear-to-r from-pink-500 to-rose-500 px-6 font-semibold text-white transition-all duration-300 hover:from-pink-600 hover:to-rose-600">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineGame;
