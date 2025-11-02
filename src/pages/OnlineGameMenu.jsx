import { FaUserPlus, FaSignInAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../services/axios";
import toast from "react-hot-toast";
import { useState } from "react";

const OnlineGameMenu = () => {
  const navigate = useNavigate();
  const [isRoomCreating, setIsRoomCreating] = useState(false);

  const createRoomHandler = async () => {
    try {
      setIsRoomCreating(true);
      const { data } = await axiosInstance.post("/room/create");
      const roomId = data.data.code;
      toast("Room created successfully!", { type: "success" });
      setIsRoomCreating(false);
      navigate(`/online/waiting/${roomId}`);
    } catch (err) {
      toast(err.response?.data?.errors.message || "Failed to create room", {
        type: "error",
      });
      setIsRoomCreating(false);
      console.error("Error creating room:", err);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-lg">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-pink-500 to-rose-600">
              <FaUserPlus className="text-4xl text-white" />
            </div>
            <h2 className="mb-2 text-3xl font-bold text-white">Online Mode</h2>
            <p className="text-gray-300">Play with friends anywhere</p>
          </div>

          <div className="space-y-4">
            <button
              disabled={isRoomCreating}
              onClick={createRoomHandler}
              className="flex w-full items-center justify-center space-x-2 rounded-xl bg-linear-to-r from-pink-500 to-rose-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-pink-600 hover:to-rose-600 active:scale-95"
            >
              <FaUserPlus />
              <span>Create Room</span>
            </button>

            <Link
              to="/online/join-room"
              className="flex w-full items-center justify-center space-x-2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-cyan-600 hover:to-blue-600 active:scale-95"
            >
              <FaSignInAlt />
              <span>Join Room</span>
            </Link>

            <Link
              to="/"
              className="block w-full rounded-xl bg-white/10 px-6 py-4 text-center font-semibold text-white transition-all duration-300 hover:bg-white/20"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OnlineGameMenu;
