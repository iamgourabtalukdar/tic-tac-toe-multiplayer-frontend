const Square = ({ value, onClick, isWinning }) => {
  return (
    <button
      onClick={onClick}
      className={`group flex aspect-square w-full items-center justify-center rounded-2xl border-2 border-white/20 bg-white/10 text-6xl font-bold backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/20 active:scale-95 ${isWinning ? "animate-pulse bg-linear-to-br from-green-400 to-emerald-500" : ""} `}
    >
      {value === "X" && (
        <span className="bg-linear-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
          X
        </span>
      )}
      {value === "O" && (
        <span className="bg-linear-to-br from-pink-400 to-rose-500 bg-clip-text text-transparent drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
          O
        </span>
      )}
    </button>
  );
};

export default Square;
