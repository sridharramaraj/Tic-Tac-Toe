import { useState } from "react";
import Square from "./Square";

const Board = () => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const handleClick = (index) => {
    if (squares[index] || calculateWinner(squares)) return;

    const newSquares = [...squares];
    newSquares[index] = isXTurn ? "X" : "O";

    setSquares(newSquares);
    setIsXTurn(!isXTurn);
  };

  const winner = calculateWinner(squares);

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div className="board-container">
      <h2>
        {winner
          ? `Winner: ${winner} 🎉`
          : `Turn: ${isXTurn ? "X" : "O"}`}
      </h2>

      <div className="board">
        {squares.map((value, index) => (
          <Square key={index} value={value} onClick={() => handleClick(index)} />
        ))}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        🔄 Restart Game
      </button>
    </div>
  );
};

// Winner Logic
function calculateWinner(squares) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}

export default Board;
