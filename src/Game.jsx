import { useState, useEffect, useCallback, useRef } from 'react';
import './index.css';
import Board from './Board.jsx';
import UndoRoundedIcon from '@mui/icons-material/UndoRounded';
import RedoRoundedIcon from '@mui/icons-material/RedoRounded';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

// ─── Win Logic ────────────────────────────────────────────
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],             // diagonals
];

function calculateWinner(squares) {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[b] === squares[c]) {
      return { player: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

// ─── Minimax AI ───────────────────────────────────────────
function minimax(squares, isMaximizing, depth = 0) {
  const result = calculateWinner(squares);
  if (result) return result.player === 'O' ? 10 - depth : depth - 10;
  if (squares.every(Boolean)) return 0;

  let best = isMaximizing ? -Infinity : Infinity;
  for (let i = 0; i < 9; i++) {
    if (squares[i]) continue;
    const next = [...squares];
    next[i] = isMaximizing ? 'O' : 'X';
    const score = minimax(next, !isMaximizing, depth + 1);
    best = isMaximizing ? Math.max(best, score) : Math.min(best, score);
  }
  return best;
}

function getBestMove(squares) {
  let bestScore = -Infinity;
  let bestMove = -1;
  for (let i = 0; i < 9; i++) {
    if (squares[i]) continue;
    const next = [...squares];
    next[i] = 'O';
    const score = minimax(next, false);
    if (score > bestScore) { bestScore = score; bestMove = i; }
  }
  return bestMove;
}

// ─── Confetti ─────────────────────────────────────────────
function Confetti({ active }) {
  const pieces = useRef([]);
  const colors = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#f97316'];

  if (!active) return null;

  pieces.current = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 1.5}s`,
    duration: `${2 + Math.random() * 2}s`,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: `${Math.random() * 360}deg`,
    scale: `${0.6 + Math.random() * 0.8}`,
    borderRadius: Math.random() > 0.5 ? '50%' : '2px',
  }));

  return (
    <div className="confetti-container">
      {pieces.current.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: `rotate(${p.rotation}) scale(${p.scale})`,
            borderRadius: p.borderRadius,
          }}
        />
      ))}
    </div>
  );
}

// ─── Main Game ────────────────────────────────────────────
function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currMove, setCurrMove] = useState(0);
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 });
  const [vsAI, setVsAI] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const scoredRef = useRef(false);

  const currSquares = history[currMove];
  const result = calculateWinner(currSquares);
  const winner = result?.player ?? null;
  const winningLine = result?.line ?? [];
  const isXNext = currMove % 2 === 0;
  const isDraw = !winner && currSquares.every(Boolean);
  const gameOver = !!winner || isDraw;

  // Score tracking
  useEffect(() => {
    if (gameOver && !scoredRef.current) {
      scoredRef.current = true;
      setScores((prev) => {
        if (winner === 'X') return { ...prev, X: prev.X + 1 };
        if (winner === 'O') return { ...prev, O: prev.O + 1 };
        return { ...prev, draw: prev.draw + 1 };
      });
      if (winner) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }
    }
  }, [gameOver, winner]);

  // AI Move
  useEffect(() => {
    if (!vsAI || gameOver || isXNext) return;
    setAiThinking(true);
    const timer = setTimeout(() => {
      const move = getBestMove(currSquares);
      if (move !== -1) {
        const next = [...currSquares];
        next[move] = 'O';
        const nextHistory = [...history.slice(0, currMove + 1), next];
        setHistory(nextHistory);
        setCurrMove(nextHistory.length - 1);
      }
      setAiThinking(false);
    }, 550);
    return () => clearTimeout(timer);
  }, [currMove, vsAI, isXNext, gameOver]);

  function handleClick(i) {
    if (currSquares[i] || gameOver) return;
    if (vsAI && !isXNext) return;

    const next = [...currSquares];
    next[i] = isXNext ? 'X' : 'O';
    const nextHistory = [...history.slice(0, currMove + 1), next];
    setHistory(nextHistory);
    setCurrMove(nextHistory.length - 1);
  }

  function resetGame() {
    scoredRef.current = false;
    setHistory([Array(9).fill(null)]);
    setCurrMove(0);
    setShowConfetti(false);
  }

  function resetAll() {
    setScores({ X: 0, O: 0, draw: 0 });
    resetGame();
  }

  // Status
  let statusText = '';
  let statusClass = '';
  if (isDraw) { statusText = "It's a Draw!"; statusClass = 'draw'; }
  else if (winner) { statusText = `${winner} Wins! 🎉`; statusClass = 'win'; }
  else if (aiThinking) { statusText = 'AI is thinking…'; statusClass = 'o-turn'; }
  else { statusText = `${isXNext ? 'X' : 'O'} to play`; statusClass = isXNext ? 'x-turn' : 'o-turn'; }

  const boardDisabled = gameOver || aiThinking || (vsAI && !isXNext);

  const movesLog = history.map((_, idx) => idx === 0 ? 'Game Start' : `Move ${idx}`);

  return (
    <>
      <Confetti active={showConfetti} />

      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">TIC-TAC-TOE</h1>
        <p className="app-subtitle">React · Minimax AI · Time Travel</p>
      </header>

      {/* Scoreboard */}
      <div className="scoreboard">
        <div className="score-item x">
          <span className="score-label">Player X</span>
          <span className="score-value">{scores.X}</span>
        </div>
        <div className="score-divider" />
        <div className="score-item draw">
          <span className="score-label">Draws</span>
          <span className="score-value">{scores.draw}</span>
        </div>
        <div className="score-divider" />
        <div className="score-item o">
          <span className="score-label">{vsAI ? 'AI (O)' : 'Player O'}</span>
          <span className="score-value">{scores.O}</span>
        </div>
      </div>

      {/* Game Layout */}
      <div className="game-layout">
        {/* Left — Board */}
        <div className="game-panel">
          {/* Mode Toggle */}
          <div className="mode-toggle" role="group" aria-label="Game mode">
            <button
              id="mode-pvp"
              className={`mode-btn ${!vsAI ? 'active' : ''}`}
              onClick={() => { setVsAI(false); resetGame(); }}
            >
              vs Human
            </button>
            <button
              id="mode-ai"
              className={`mode-btn ${vsAI ? 'active' : ''}`}
              onClick={() => { setVsAI(true); resetGame(); }}
            >
              vs AI
            </button>
          </div>

          {/* Status */}
          <div className="status-container">
            <div className={`status-badge ${statusClass}`}>
              {!gameOver && !aiThinking && <span className="status-indicator" />}
              {aiThinking
                ? <span className="thinking"><span/><span/><span/></span>
                : statusText}
            </div>

            {/* Turn Indicator */}
            {!gameOver && (
              <div className="turn-indicator">
                <div className={`player-avatar x ${isXNext && !aiThinking ? 'active-x' : ''}`}>X</div>
                <span className="turn-arrow">⟷</span>
                <div className="player-avatar o" style={{ flexDirection: 'column', gap: 0 }}>
                  <div className={`player-avatar o ${!isXNext && !aiThinking ? 'active-o' : ''}`} style={{ width: 38, height: 38 }}>O</div>
                </div>
              </div>
            )}
          </div>

          <Board
            handleClick={handleClick}
            squares={currSquares}
            winningSquares={winningLine}
            disabled={boardDisabled}
          />

          {gameOver && (
            <button id="next-game-btn" className="reset-btn" onClick={resetGame}>
              <RestartAltIcon fontSize="small" />
              Next Game
            </button>
          )}
        </div>

        {/* Right — Side Panel */}
        <div className="side-panel">
          {/* Time Travel */}
          <div className="glass-card">
            <p className="card-title">Time Travel</p>
            <div className="history-controls">
              <button
                id="undo-btn"
                className="icon-btn"
                disabled={currMove === 0}
                onClick={() => { scoredRef.current = false; setCurrMove((m) => m - 1); }}
                title="Undo"
              >
                <UndoRoundedIcon />
              </button>
              <button
                id="redo-btn"
                className="icon-btn"
                disabled={currMove === history.length - 1}
                onClick={() => setCurrMove((m) => m + 1)}
                title="Redo"
              >
                <RedoRoundedIcon />
              </button>
            </div>
            <p className="move-counter">Move {currMove} / {history.length - 1}</p>
          </div>

          {/* Move Log */}
          <div className="glass-card">
            <p className="card-title">Move Log</p>
            <div className="move-list" role="list">
              {movesLog.map((label, idx) => (
                <div
                  key={idx}
                  className={`move-item ${idx === currMove ? 'active' : ''}`}
                  onClick={() => { if (idx < currMove) scoredRef.current = false; setCurrMove(idx); }}
                  role="listitem"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setCurrMove(idx)}
                >
                  <span className="move-dot" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Reset Scores */}
          <button id="reset-all-btn" className="reset-btn" onClick={resetAll} style={{ marginTop: 'auto' }}>
            <RestartAltIcon fontSize="small" />
            Reset All
          </button>
        </div>
      </div>
    </>
  );
}

export default Game;
