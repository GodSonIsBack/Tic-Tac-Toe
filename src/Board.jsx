import { useState } from 'react';

function Square({ value, handleClick, isWinning, disabled }) {
  const [clicked, setClicked] = useState(false);

  function onPress() {
    if (disabled || value) return;
    setClicked(true);
    setTimeout(() => setClicked(false), 400);
    handleClick();
  }

  const valueClass = value === 'X' ? 'x-value' : value === 'O' ? 'o-value' : '';

  return (
    <button
      className={`squares ${valueClass} ${isWinning ? 'win' : ''} ${clicked ? 'clicked' : ''}`}
      onClick={onPress}
      disabled={disabled}
      aria-label={value ? `Square with ${value}` : 'Empty square'}
    >
      {value && <span className="symbol">{value}</span>}
    </button>
  );
}

function Row({ row, value, handleClick, winningLine, disabled }) {
  return (
    <div className="board-row">
      {[0, 1, 2].map((col) => {
        const index = row * 3 + col;
        return (
          <Square
            key={index}
            value={value[index]}
            handleClick={() => handleClick(index)}
            isWinning={winningLine?.includes(index)}
            disabled={disabled}
          />
        );
      })}
    </div>
  );
}

export default function Board({ handleClick, squares, winningSquares, disabled }) {
  return (
    <div className="board">
      {[0, 1, 2].map((row) => (
        <Row
          key={row}
          row={row}
          handleClick={handleClick}
          value={squares}
          winningLine={winningSquares}
          disabled={disabled}
        />
      ))}
    </div>
  );
}