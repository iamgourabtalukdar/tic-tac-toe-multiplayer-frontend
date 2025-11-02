import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const OnlineGameJoinRoom = () => {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState("");
  const handleJoinRoom = () => {
    if (roomId.trim()) {
      navigate(`/online/waiting/${roomId}`);
    }
  };
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-lg">
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-3xl font-bold text-white">Join Room</h2>
            <p className="text-gray-300">Enter room ID to join a game</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block font-medium text-white">
                Room ID
              </label>
              <input
                type="text"
                value={roomId}
                autoFocus
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                placeholder="Enter room ID"
                className="w-full rounded-xl border-2 border-white/20 bg-white/10 px-4 py-3 text-white uppercase placeholder-gray-400 transition-colors duration-300 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <button
              onClick={handleJoinRoom}
              className="w-full rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-cyan-600 hover:to-blue-600 active:scale-95"
            >
              Join Room
            </button>

            <Link
              to={"/online/menu"}
              className="block w-full rounded-xl bg-white/10 px-6 py-4 text-center font-semibold text-white transition-all duration-300 hover:bg-white/20"
            >
              Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OnlineGameJoinRoom;
