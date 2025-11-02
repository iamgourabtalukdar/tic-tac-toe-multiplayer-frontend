import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaCopy } from "react-icons/fa";

import { useNavigate, useParams, useOutletContext } from "react-router-dom";

import axiosInstance from "../services/axios";

const validateRoomId = async (id) => {
  try {
    const { data } = await axiosInstance.get(`/room/${id}/status`);
    // Allow re-joining a room that is 'waiting' OR already 'playing'
    const status = data.data.status;
    return status === "waiting" || status === "playing";
  } catch (err) {
    throw new Error(
      err.response?.data?.errors?.message || "Error validating room ID",
    );
  }
};

const OnlineGameWaiting = () => {
  const navigate = useNavigate();
  const { roomId } = useParams();
  // 3. Get the socket instance from the OnlineGameRoutes context
  const { socket } = useOutletContext();

  const [mySelf, setMySelf] = useState(null);
  const [opponent, setOpponent] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const copyRoomId = () => {
    navigator.clipboard.writeText(roomId);
    toast.success("Room ID copied!");
  };

  const handleCancel = () => {
    socket.emit("leaveRoom", { roomId });
    navigate("/online/menu");
  };

  useEffect(() => {
    if (!roomId) {
      navigate("/online/menu");
      return;
    }

    // --- Define Socket Event Handlers ---
    const onJoinSuccess = ({ me, opponent, isAdmin }) => {
      setMySelf(me);
      setOpponent(opponent);
      setIsAdmin(isAdmin);
      if (opponent) {
        toast.success(`${opponent.name} has joined the room!`);
      }
    };

    const onOpponentJoined = ({ opponent }) => {
      toast.success(`${opponent.name} has joined the room!`);
      setOpponent(opponent);
    };

    const onOpponentLeft = (opponent) => {
      toast.error(`${opponent.name} has left the room.`);
      setOpponent(null);
    };

    const onGameStarted = ({ room, board }) => {
      toast.success(room.message || "Both players are ready. Starting game!");
      navigate(`/online/game/${roomId}`);
    };

    const onRoomError = ({ message }) => {
      toast.error(message || "Failed to join room.");
      navigate("/online/menu");
    };

    validateRoomId(roomId)
      .then((isValid) => {
        if (!isValid) {
          toast.error("Invalid or expired Room ID.");
          navigate("/online/menu");
          return;
        }
        socket.on("joinSuccess", onJoinSuccess);
        socket.on("opponentJoined", onOpponentJoined);
        socket.on("opponentLeft", onOpponentLeft);
        socket.on("gameStarted", onGameStarted);
        socket.on("roomError", onRoomError);

        socket.emit("joinRoom", { roomId });
      })
      .catch((err) => {
        console.error("Error during room validation:", err);
        toast.error(err.message || "An error occurred. Please try again.");
        navigate("/online/menu");
      });

    // Cleanup Function
    return () => {
      console.log("Cleaning up waiting room listeners...");
      socket.off("joinSuccess", onJoinSuccess);
      socket.off("opponentJoined", onOpponentJoined);
      socket.off("opponentLeft", onOpponentLeft);
      socket.off("gameStarted", onGameStarted);
      socket.off("roomError", onRoomError);
    };
  }, [socket, roomId, navigate]); // 4. The 'socket' dependency is now correctly fulfilled by context

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-lg">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-linear-to-br from-pink-500 to-rose-600">
              <span className="text-4xl">⏳</span>
            </div>
            <h2 className="mb-2 text-3xl font-bold text-white">
              Waiting for Opponent
            </h2>
            <p className="text-gray-300">Share the room ID with your friend</p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-linear-to-r from-pink-500 to-rose-500 p-6">
              <p className="mb-2 text-center text-sm text-white">Room ID</p>
              <div className="flex items-center justify-between rounded-xl bg-white/20 px-4 py-3">
                <span className="text-3xl font-bold tracking-wider text-white">
                  {roomId}
                </span>
                <button
                  onClick={copyRoomId}
                  className="cursor-pointer rounded-lg bg-white/20 p-3 text-white transition-all duration-300 hover:scale-110 hover:bg-white/30"
                  title="Copy Room ID"
                >
                  <FaCopy />
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-medium text-white">Players</span>
                <span className="text-gray-400">
                  {opponent ? "2/2" : "1/2"}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3 rounded-lg bg-white/10 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-pink-400 to-rose-500">
                    <span className="font-bold text-white">
                      {mySelf?.sign || "X"}
                    </span>
                  </div>
                  {mySelf && (
                    <>
                      <span className="text-white">
                        {mySelf?.name || "Player X"}
                      </span>
                      <span className="ml-auto text-xs font-medium text-pink-300">
                        (You)
                      </span>
                    </>
                  )}
                </div>
                <div className="flex items-center space-x-3 rounded-lg bg-white/5 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-cyan-400 to-blue-500">
                    <span className="font-bold text-white">
                      {opponent?.sign || "O"}
                    </span>
                  </div>
                  {opponent ? (
                    <span className="text-white">{opponent.name}</span>
                  ) : (
                    <span className="text-gray-400">
                      Waiting for Player O...
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handleCancel}
              className="block w-full rounded-xl bg-white/10 px-6 py-4 text-center font-semibold text-white transition-all duration-300 hover:bg-white/20"
            >
              Cancel
            </button>

            {isAdmin && opponent && (
              <button
                onClick={() => socket.emit("startGame", { roomId })}
                className="w-full cursor-pointer rounded-xl bg-linear-to-br from-cyan-400 to-blue-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:from-blue-500 hover:to-cyan-400"
              >
                Start Game
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default OnlineGameWaiting;
