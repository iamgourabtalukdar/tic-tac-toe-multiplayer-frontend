import { useState, useEffect } from "react";
import Board from "../components/Board";
import { FaRedo, FaHome } from "react-icons/fa";
import { Link, useOutletContext } from "react-router-dom";

const OfflineGame = () => {
  const context = useOutletContext();
  const player1Name = context.player1Name || "John";
  const player2Name = context.player2Name || "Alice";
  // Game state
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningSquares, setWinningSquares] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  // Score tracking
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [draws, setDraws] = useState(0);

  // Game history
  const [gameHistory, setGameHistory] = useState([]);

  // Calculate winner function
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], // Top row
      [3, 4, 5], // Middle row
      [6, 7, 8], // Bottom row
      [0, 3, 6], // Left column
      [1, 4, 7], // Middle column
      [2, 5, 8], // Right column
      [0, 4, 8], // Diagonal top-left to bottom-right
      [2, 4, 6], // Diagonal top-right to bottom-left
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return {
          winner: squares[a],
          line: [a, b, c],
        };
      }
    }
    return null;
  };

  // Check for draw
  const checkDraw = (squares) => {
    return squares.every((square) => square !== null);
  };

  // Handle square click
  const handleClick = (index) => {
    // Prevent click if game is over or square is already filled
    if (winner || squares[index] || isDraw) {
      return;
    }

    const newSquares = squares.slice();
    newSquares[index] = xIsNext ? "X" : "O";
    setSquares(newSquares);
    setXIsNext(!xIsNext);
  };

  // Check for winner or draw after each move
  useEffect(() => {
    const result = calculateWinner(squares);

    if (result) {
      setWinner(result.winner);
      setWinningSquares(result.line);

      // Update scores
      if (result.winner === "X") {
        setPlayer1Score((prev) => prev + 1);
      } else {
        setPlayer2Score((prev) => prev + 1);
      }

      // Add to game history
      addToHistory(result.winner === "X" ? player1Name : player2Name, "win");
      setTimeout(resetGame, 3000);
    } else if (checkDraw(squares) && !winner) {
      setIsDraw(true);
      setDraws((prev) => prev + 1);
      addToHistory(null, "draw");
      setTimeout(resetGame, 3000);
    }
  }, [squares]);

  // Add game result to history
  const addToHistory = (winnerName, resultType) => {
    const newGame = {
      id: gameHistory.length + 1,
      winner: winnerName,
      result: resultType,
      timestamp: new Date().toLocaleTimeString(),
      player1: player1Name,
      player2: player2Name,
    };

    setGameHistory((prev) => [newGame, ...prev]);
  };

  // Reset game board for a new round
  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
    setWinningSquares(null);
    setIsDraw(false);
  };

  // Reset entire game (including scores and history)
  const resetAll = () => {
    resetGame();
    setPlayer1Score(0);
    setPlayer2Score(0);
    setDraws(0);
    setGameHistory([]);
  };

  // Get current player name
  const getCurrentPlayer = () => {
    return xIsNext ? player1Name : player2Name;
  };

  // Get game status message
  const getStatusMessage = () => {
    if (winner) {
      const winnerName = winner === "X" ? player1Name : player2Name;
      return `🎉 ${winnerName} Wins!`;
    } else if (isDraw) {
      return `🤝 It's a Draw!`;
    } else {
      return `${getCurrentPlayer()}'s Turn`;
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Player 1 Info */}
          <div
            className={`rounded-3xl border-2 bg-white/10 p-6 backdrop-blur-lg transition-all duration-300 ${
              xIsNext && !winner && !isDraw
                ? " border-cyan-400/80 shadow-lg shadow-cyan-500/50"
                : " border-cyan-400/30"
            }`}
          >
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-cyan-400 to-blue-500">
                <span className="text-4xl font-bold text-white">X</span>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">
                {player1Name}
              </h3>

              {/* Turn Indicator */}
              {xIsNext && !winner && !isDraw ? (
                <div className="mb-4 animate-pulse rounded-xl bg-cyan-500/30 p-3">
                  <p className="text-sm font-semibold text-cyan-300">
                    Your Turn
                  </p>
                </div>
              ) : (
                <div className="mb-4 rounded-xl bg-gray-500/20 p-3">
                  <p className="text-sm text-gray-400">Waiting...</p>
                </div>
              )}

              {/* Stats */}
              <div className="space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span>Wins:</span>
                  <span className="font-bold text-green-400">
                    {player1Score}
                  </span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Symbol:</span>
                  <span className="font-bold text-cyan-400">X</span>
                </div>
              </div>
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
                  {winner ? (
                    <span className="font-bold text-green-400">
                      {getStatusMessage()}
                    </span>
                  ) : isDraw ? (
                    <span className="font-bold text-yellow-400">
                      {getStatusMessage()}
                    </span>
                  ) : (
                    <span className="text-gray-300">
                      Turn:{" "}
                      <span
                        className={
                          xIsNext
                            ? "font-semibold text-cyan-400"
                            : "font-semibold text-pink-400"
                        }
                      >
                        {getStatusMessage()}
                      </span>
                    </span>
                  )}
                </p>
              </div>
              <Board
                squares={squares}
                onClick={handleClick}
                winningSquares={winningSquares}
              />
            </div>

            {/* Game Controls */}
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={resetGame}
                className="flex cursor-pointer items-center justify-center space-x-2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-4 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-cyan-600 hover:to-blue-600 active:scale-95"
              >
                <FaRedo />
                <span className="hidden sm:inline">New</span>
              </button>
              <button
                onClick={resetAll}
                className="flex cursor-pointer items-center justify-center rounded-xl bg-linear-to-r from-pink-500 to-rose-500 px-4 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-pink-600 hover:to-rose-600 active:scale-95"
              >
                <span className="text-sm">Reset All</span>
              </button>
              <Link
                to="/"
                className="flex items-center justify-center space-x-2 rounded-xl bg-white/10 px-4 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white/20 active:scale-95"
              >
                <FaHome />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </div>
          </div>

          {/* Player 2 Info */}
          <div
            className={`rounded-3xl border-2 bg-white/10 p-6 backdrop-blur-lg transition-all duration-300 ${
              !xIsNext && !winner && !isDraw
                ? " border-pink-400/80 shadow-lg shadow-pink-500/50"
                : " border-pink-400/30"
            }`}
          >
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-pink-400 to-rose-500">
                <span className="text-4xl font-bold text-white">O</span>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">
                {player2Name}
              </h3>

              {/* Turn Indicator */}
              {!xIsNext && !winner && !isDraw ? (
                <div className="mb-4 animate-pulse rounded-xl bg-pink-500/30 p-3">
                  <p className="text-sm font-semibold text-pink-300">
                    Your Turn
                  </p>
                </div>
              ) : (
                <div className="mb-4 rounded-xl bg-gray-500/20 p-3">
                  <p className="text-sm text-gray-400">Waiting...</p>
                </div>
              )}

              {/* Stats */}
              <div className="space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span>Wins:</span>
                  <span className="font-bold text-green-400">
                    {player2Score}
                  </span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Symbol:</span>
                  <span className="font-bold text-pink-400">O</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-lg">
            <p className="mb-1 text-sm text-gray-400">Total Games</p>
            <p className="text-3xl font-bold text-white">
              {player1Score + player2Score + draws}
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-lg">
            <p className="mb-1 text-sm text-gray-400">Draws</p>
            <p className="text-3xl font-bold text-yellow-400">{draws}</p>
          </div>
        </div>

        {/* Game History */}
        <div className="mt-8 rounded-3xl border-2 border-white/20 bg-white/10 p-6 backdrop-blur-lg">
          <h3 className="mb-4 text-2xl font-bold text-white">Match History</h3>
          <div className="max-h-64 space-y-3 overflow-y-auto">
            {gameHistory.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-gray-400">No games played yet</p>
              </div>
            ) : (
              gameHistory.map((game) => (
                <div
                  key={game.id}
                  className="flex items-center justify-between rounded-xl bg-white/5 p-4 transition-all duration-300 hover:bg-white/10"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        game.result === "win" ? "bg-green-500" : "bg-yellow-500"
                      }`}
                    >
                      <span className="font-bold text-white">{game.id}</span>
                    </div>
                    <div>
                      <p className="font-medium text-white">
                        {game.result === "win" ? `${game.winner} Won` : "Draw"}
                      </p>
                      <p className="text-sm text-gray-400">{game.timestamp}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">
                      {game.player1} vs {game.player2}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfflineGame;
