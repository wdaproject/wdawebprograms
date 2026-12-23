'use client';

import { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLocalState } from '@/lib/utils/useLocalState';

const DEFAULT_SCORES = { X: 0, O: 0, draw: 0 };

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  return null;
}

function minimax(board, isMaximizing) {
  const result = checkWinner(board);
  if (result?.winner === 'O') return 10;
  if (result?.winner === 'X') return -10;
  if (board.every(Boolean)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, false));
        board[i] = null;
      }
    }
    return best;
  }

  let best = Infinity;
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'X';
      best = Math.min(best, minimax(board, true));
      board[i] = null;
    }
  }
  return best;
}

function findBestMove(board) {
  let bestScore = -Infinity;
  let move = -1;
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      const next = [...board];
      next[i] = 'O';
      const score = minimax(next, false);
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

/**
 * Tic-Tac-Toe game with Local 2-Player and unbeatable Minimax AI (JavaScript JSX).
 */
export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [mode, setMode] = useState('ai'); // 'ai' | 'pvp'
  const [storedScores, setScores] = useLocalState('wda-prog-tic-tac-toe', DEFAULT_SCORES);

  const scores = {
    X: Number(storedScores?.X) || 0,
    O: Number(storedScores?.O) || 0,
    draw: Number(storedScores?.draw) || 0,
  };

  const winInfo = checkWinner(board);
  const isDraw = !winInfo && board.every(Boolean);

  const commitBoard = useCallback(
    (nextBoard, nextTurnIsX) => {
      setBoard(nextBoard);
      setIsXNext(nextTurnIsX);
      const result = checkWinner(nextBoard);
      if (result) {
        setScores((prev) => {
          const base = prev ?? DEFAULT_SCORES;
          return { ...base, [result.winner]: (Number(base[result.winner]) || 0) + 1 };
        });
      } else if (nextBoard.every(Boolean)) {
        setScores((prev) => {
          const base = prev ?? DEFAULT_SCORES;
          return { ...base, draw: (Number(base.draw) || 0) + 1 };
        });
      }
    },
    [setScores],
  );

  const handleCellClick = (index) => {
    if (board[index] || winInfo || isDraw) return;
    if (mode === 'ai' && !isXNext) return;

    const nextBoard = [...board];
    nextBoard[index] = isXNext ? 'X' : 'O';
    commitBoard(nextBoard, !isXNext);
  };

  useEffect(() => {
    if (mode !== 'ai' || isXNext || winInfo || isDraw) return;
    const timer = window.setTimeout(() => {
      const move = findBestMove(board);
      if (move >= 0) {
        const nextBoard = [...board];
        nextBoard[move] = 'O';
        commitBoard(nextBoard, true);
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [board, isXNext, mode, winInfo, isDraw, commitBoard]);

  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const statusText = winInfo
    ? `${winInfo.winner} wins!`
    : isDraw
      ? 'It is a draw!'
      : mode === 'ai'
        ? isXNext
          ? 'Your turn (X)'
          : 'Computer thinking (O)...'
        : `Player ${isXNext ? 'X' : 'O'} turn`;

  return (
    <div className="mx-auto flex max-w-md flex-col items-center space-y-6 py-2">
      {/* Mode Switch */}
      <div
        className="inline-flex gap-1.5 rounded-lg border p-1"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <button
          type="button"
          onClick={() => {
            setMode('ai');
            resetBoard();
          }}
          className="cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold"
          style={{
            backgroundColor: mode === 'ai' ? 'var(--wda-blue)' : 'transparent',
            color: mode === 'ai' ? '#ffffff' : 'var(--ink-secondary)',
          }}
        >
          vs. Computer (AI)
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('pvp');
            resetBoard();
          }}
          className="cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold"
          style={{
            backgroundColor: mode === 'pvp' ? 'var(--wda-blue)' : 'transparent',
            color: mode === 'pvp' ? '#ffffff' : 'var(--ink-secondary)',
          }}
        >
          Local 2-Player
        </button>
      </div>

      {/* Status */}
      <p className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }} aria-live="polite">
        {statusText}
      </p>

      {/* 3x3 Board */}
      <div className="grid w-full max-w-xs grid-cols-3 gap-2.5" role="grid" aria-label="Tic-Tac-Toe board">
        {board.map((cell, idx) => {
          const isWinCell = winInfo?.line.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellClick(idx)}
              disabled={Boolean(cell) || Boolean(winInfo) || isDraw}
              aria-label={`Row ${Math.floor(idx / 3) + 1}, Column ${(idx % 3) + 1}, ${cell ? cell : 'empty'}`}
              className="flex aspect-square cursor-pointer items-center justify-center rounded-lg border font-mono text-4xl font-bold transition-colors disabled:cursor-default sm:text-5xl"
              style={{
                backgroundColor: isWinCell ? 'var(--wda-green-soft)' : 'var(--bg-subtle)',
                borderColor: isWinCell ? 'var(--wda-green)' : 'var(--border-strong)',
                color: cell === 'X' ? 'var(--wda-blue-text)' : 'var(--wda-brown-text)',
              }}
            >
              {cell}
            </button>
          );
        })}
      </div>

      {/* Scores */}
      <div className="grid w-full max-w-xs grid-cols-3 gap-2.5 text-center">
        <div className="rounded-lg border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
          <p className="text-[11px] font-semibold uppercase" style={{ color: 'var(--wda-blue-text)' }}>X Wins</p>
          <p className="font-mono text-xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>{scores.X}</p>
        </div>
        <div className="rounded-lg border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
          <p className="text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>Draws</p>
          <p className="font-mono text-xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>{scores.draw}</p>
        </div>
        <div className="rounded-lg border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
          <p className="text-[11px] font-semibold uppercase" style={{ color: 'var(--wda-brown-text)' }}>O Wins</p>
          <p className="font-mono text-xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>{scores.O}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button type="button" onClick={resetBoard} className="wda-btn-primary">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          New Round
        </button>
        <button
          type="button"
          onClick={() => {
            setScores({ X: 0, O: 0, draw: 0 });
            resetBoard();
          }}
          className="wda-btn-secondary"
        >
          Reset Scores
        </button>
      </div>
    </div>
  );
}
