import Square from "./Square";

const Board = ({ squares, onClick, winningSquares }) => {
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-3 gap-4 p-4">
      {squares.map((square, index) => (
        <Square
          key={index}
          value={square}
          onClick={() => onClick(index)}
          isWinning={winningSquares && winningSquares.includes(index)}
        />
      ))}
    </div>
  );
};

export default Board;
