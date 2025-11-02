import { useState, useEffect } from "react";
import { useParams, useNavigate, useOutletContext } from "react-router-dom";
import Board from "../components/Board";
import { FaHome } from "react-icons/fa";
import toast from "react-hot-toast";

// A modal to show when the game ends
const GameEndModal = ({ status, winnerName, onLeave }) => (
  <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/70 backdrop-blur-sm">
    <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-12 backdrop-blur-lg">
      <h2 className="mb-6 text-4xl font-bold text-white">
        {status === "draw" ? "🤝 It's a Draw!" : `🎉 ${winnerName} Wins!`}
      </h2>
      <div className="flex justify-center space-x-4">
        <button
          onClick={onLeave}
          className="w-full rounded-xl bg-white/10 px-6 py-4 font-semibold text-white transition-all duration-300 hover:bg-white/20"
        >
          Leave Game
        </button>
        {/* You would need server logic for a rematch */}
        {/* <button
          onClick={onNewGame}
          className="w-full rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105"
        >
          Rematch
        </button> */}
      </div>
    </div>
  </div>
);

const OnlineGame = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  // Get contexts from <ProtectRoutes> (user) and <OnlineGameRoutes> (socket)
  const { socket, user: authUser } = useOutletContext();

  // --- State variables ---
  // All game state is "lifted" to the server.
  // We just store a local copy.
  const [room, setRoom] = useState(null);
  const [board, setBoard] = useState(null);
  const [mySelf, setMySelf] = useState(null);
  const [opponent, setOpponent] = useState(null);

  // --- Socket Event Handlers ---
  useEffect(() => {
    // This event should be sent by the server on start, move, or win
    const onGameUpdate = ({ room, board }) => {
      setRoom(room);
      setBoard(board);

      // Find 'me' and 'opponent' from the room.players array
      // This relies on the user objects being populated by the server
      const me = room.players.find((p) => p.user._id === authUser.id);
      const opp = room.players.find((p) => p.user._id !== authUser.id);

      setMySelf(me);
      setOpponent(opp);
    };

    // This event is sent by handleLeaveRoom OR the disconnect handler
    const onOpponentLeft = (opponent) => {
      toast.error(`${opponent.name} has left the game.`);
      setOpponent(null);
      // Reset room to "waiting" state visually
      setRoom((prev) => ({
        ...prev,
        status: "waiting",
        winner: null,
        currentTurn: null,
        // Keep only 'me' in the players array
        players: prev.players.filter((p) => p.user._id === authUser._id),
      }));
    };

    const onRoomError = ({ message }) => {
      toast.error(message || "An error occurred.");
      navigate("/online/menu");
    };

    // --- Setup Listeners ---
    socket.on("gameUpdate", onGameUpdate); // Server sends this on move
    socket.on("gameStarted", onGameUpdate); // Server sends this on start
    socket.on("opponentLeft", onOpponentLeft);
    socket.on("roomError", onRoomError);

    // --- Initial Join ---
    // Emit joinRoom. The server's 'alreadyJoined' logic
    // will handle this and send back the current game state
    socket.emit("joinRoom", { roomId });

    // --- Cleanup ---
    return () => {
      console.log("Cleaning up game room listeners...");
      socket.off("gameUpdate", onGameUpdate);
      socket.off("gameStarted", onGameUpdate);
      socket.off("opponentLeft", onOpponentLeft);
      socket.off("roomError", onRoomError);
      // NOTE: We do NOT emit leaveRoom here.
      // A tab close/refresh is handled by the server's 'disconnect' event.
    };
  }, [roomId, navigate, authUser._id, socket]);

  // --- Handle Click ---
  const handleClick = (index) => {
    // Client-side checks before emitting
    if (
      room.status === "playing" &&
      room.currentTurn === mySelf.user._id &&
      board.cells[index] === null
    ) {
      // Send move to server
      socket.emit("makeMove", { roomId, index });
    } else {
      // Optional: Give feedback
      if (room.status !== "playing") toast.error("Game is not active.");
      else if (room.currentTurn !== mySelf.user._id)
        toast.error("Not your turn!");
      else if (board.cells[index] !== null)
        toast.error("Square already taken!");
    }
  };

  // --- Handle Leave Button Click ---
  const handleLeave = () => {
    socket.emit("leaveRoom", { roomId });
    navigate("/online/menu");
  };

  // --- Loading State ---
  if (!room || !board || !mySelf) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <p className="animate-pulse text-2xl text-white">Loading Game...</p>
      </div>
    );
  }

  // --- Derived State for UI ---
  const isMyTurn = room.currentTurn === mySelf.user._id;
  const isGameFinished = room.status === "finished";

  // TODO: Your server should calculate and send this.
  const winningSquares = [];

  const getStatusMessage = () => {
    if (isGameFinished) {
      if (room.winner) {
        const winnerName =
          room.winner === mySelf.user._id
            ? mySelf.user.name
            : opponent?.user.name || "Opponent";
        return `🎉 ${winnerName} Wins!`;
      }
      return "🤝 It's a Draw!";
    }
    if (room.status === "waiting") {
      return "Waiting for opponent...";
    }
    const currentPlayerName = isMyTurn
      ? mySelf.user.name
      : opponent?.user.name || "Opponent";
    return `${currentPlayerName}'s Turn`;
  };

  // Get player objects safely
  const player1 = mySelf;
  const player2 = opponent;

  // Determine player box colors/styles
  const player1Sign = player1.sign === "X" ? "cyan" : "pink";
  const player2Sign = player2?.sign === "X" ? "cyan" : "pink";

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8">
      {isGameFinished && (
        <GameEndModal
          status={room.winner ? "win" : "draw"}
          winnerName={
            room.winner === mySelf.user._id
              ? mySelf.user.name
              : opponent?.user.name || "Opponent"
          }
          onLeave={handleLeave}
        />
      )}

      <div className="w-full max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Player 1 (Me) */}
          <div
            className={`rounded-3xl border-2 bg-white/10 p-6 backdrop-blur-lg transition-all duration-300 ${
              isMyTurn && !isGameFinished
                ? `border-${player1Sign}-400/80 shadow-lg shadow-${player1Sign}-500/50`
                : `border-${player1Sign}-400/30`
            }`}
          >
            <div className="text-center">
              <div
                className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-${player1Sign}-400 to-${player1Sign === "cyan" ? "blue" : "rose"}-500`}
              >
                <span className="text-4xl font-bold text-white">
                  {player1.sign}
                </span>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">
                {player1.user.name} (You)
              </h3>
              {isMyTurn && !isGameFinished ? (
                <div
                  className={`mb-4 animate-pulse rounded-xl bg-${player1Sign}-500/30 p-3`}
                >
                  <p
                    className={`text-sm font-semibold text-${player1Sign}-300`}
                  >
                    Your Turn
                  </p>
                </div>
              ) : (
                <div className="mb-4 rounded-xl bg-gray-500/20 p-3">
                  <p className="text-sm text-gray-400">Waiting...</p>
                </div>
              )}
            </div>
          </div>

          {/* Game Board */}
          <div className="lg:col-span-1">
            <div className="mb-6 rounded-3xl border-2 border-white/20 bg-white/10 p-6 backdrop-blur-lg">
              <div className="mb-6 text-center">
                <h2 className="mb-2 text-2xl font-bold text-white">
                  Game Board
                </h2>
                <p className="text-lg">
                  <span className="text-gray-300">{getStatusMessage()}</span>
                </p>
              </div>
              <Board
                squares={board.cells}
                onClick={handleClick}
                winningSquares={winningSquares} // This will light up winning squares
              />
            </div>
            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={handleLeave}
                className="flex items-center justify-center space-x-2 rounded-xl bg-white/10 px-4 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-red-500/50 active:scale-95"
              >
                <FaHome />
                <span>Leave Game</span>
              </button>
            </div>
          </div>

          {/* Player 2 (Opponent) */}
          <div
            className={`rounded-3xl border-2 bg-white/10 p-6 backdrop-blur-lg transition-all duration-300 ${
              !isMyTurn && !isGameFinished
                ? `border-${player2Sign}-400/80 shadow-lg shadow-${player2Sign}-500/50`
                : `border-${player2Sign}-400/30`
            }`}
          >
            {player2 ? (
              <div className="text-center">
                <div
                  className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-${player2Sign}-400 to-${player2Sign === "cyan" ? "blue" : "rose"}-500`}
                >
                  <span className="text-4xl font-bold text-white">
                    {player2.sign}
                  </span>
                </div>
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {player2.user.name}
                </h3>
                {!isMyTurn && !isGameFinished ? (
                  <div
                    className={`mb-4 animate-pulse rounded-xl bg-${player2Sign}-500/30 p-3`}
                  >
                    <p
                      className={`text-sm font-semibold text-${player2Sign}-300`}
                    >
                      Opponent's Turn
                    </p>
                  </div>
                ) : (
                  <div className="mb-4 rounded-xl bg-gray-500/20 p-3">
                    <p className="text-sm text-gray-400">Waiting...</p>
                  </div>
                )}
              </div>
            ) : (
              // This renders if the opponent has left
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-600">
                  <span className="text-4xl font-bold text-white">?</span>
                </div>
                <h3 className="mb-2 text-2xl font-bold text-gray-400">
                  Waiting...
                </h3>
                <p className="text-gray-500">Opponent has left.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineGame;
