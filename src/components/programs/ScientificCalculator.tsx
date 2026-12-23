'use client';

import { useState } from 'react';
import { Delete, History } from 'lucide-react';
import { formatNumber } from '@/lib/utils/formatters';

/**
 * Safe recursive-descent math expression evaluator.
 * Strictly avoids eval() and new Function() for security.
 */
function safeEvaluate(rawExpr: string, angleMode: 'deg' | 'rad'): number {
  const expr = rawExpr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√\(/g, 'sqrt(')
    .replace(/\s+/g, '');

  if (!expr) throw new Error('Empty expression');

  let pos = 0;

  const toRad = (v: number) => (angleMode === 'deg' ? (v * Math.PI) / 180 : v);

  const factorial = (n: number): number => {
    if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error('Invalid factorial');
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  };

  function parseExpression(): number {
    let left = parseTerm();
    while (pos < expr.length && (expr[pos] === '+' || expr[pos] === '-')) {
      const op = expr[pos++];
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parsePower();
    while (pos < expr.length && (expr[pos] === '*' || expr[pos] === '/')) {
      const op = expr[pos++];
      const right = parsePower();
      if (op === '/') {
        if (right === 0) throw new Error('Division by zero');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parsePower(): number {
    let base = parseUnary();
    if (pos < expr.length && expr[pos] === '^') {
      pos++;
      const exponent = parsePower();
      base = Math.pow(base, exponent);
    }
    return base;
  }

  function parseUnary(): number {
    if (expr[pos] === '+') {
      pos++;
      return parseUnary();
    }
    if (expr[pos] === '-') {
      pos++;
      return -parseUnary();
    }
    return parsePostfix();
  }

  function parsePostfix(): number {
    let value = parsePrimary();
    while (pos < expr.length && (expr[pos] === '!' || expr[pos] === '%')) {
      const ch = expr[pos++];
      if (ch === '!') value = factorial(value);
      else value = value / 100;
    }
    return value;
  }

  function parsePrimary(): number {
    if (expr[pos] === '(') {
      pos++;
      const val = parseExpression();
      if (expr[pos] !== ')') throw new Error('Unclosed parenthesis');
      pos++;
      return val;
    }

    // Number literal
    if (/[0-9.]/.test(expr[pos] ?? '')) {
      const start = pos;
      while (pos < expr.length && /[0-9.]/.test(expr[pos])) pos++;
      const num = Number(expr.slice(start, pos));
      if (!Number.isFinite(num)) throw new Error('Invalid number');
      return num;
    }

    // Identifier (function or constant)
    if (/[a-zA-Z]/.test(expr[pos] ?? '')) {
      const start = pos;
      while (pos < expr.length && /[a-zA-Z]/.test(expr[pos])) pos++;
      const name = expr.slice(start, pos).toLowerCase();

      if (name === 'pi') return Math.PI;
      if (name === 'e') return Math.E;

      if (expr[pos] !== '(') throw new Error(`Unknown token: ${name}`);
      pos++;
      const arg = parseExpression();
      if (expr[pos] !== ')') throw new Error('Unclosed parenthesis');
      pos++;

      switch (name) {
        case 'sin':
          return Math.sin(toRad(arg));
        case 'cos':
          return Math.cos(toRad(arg));
        case 'tan':
          return Math.tan(toRad(arg));
        case 'sqrt':
          if (arg < 0) throw new Error('Square root of negative');
          return Math.sqrt(arg);
        case 'ln':
          if (arg <= 0) throw new Error('Log of non-positive');
          return Math.log(arg);
        case 'log':
          if (arg <= 0) throw new Error('Log of non-positive');
          return Math.log10(arg);
        case 'abs':
          return Math.abs(arg);
        default:
          throw new Error(`Unknown function: ${name}`);
      }
    }

    throw new Error('Syntax error');
  }

  const result = parseExpression();
  if (pos < expr.length) throw new Error('Unexpected character');
  if (!Number.isFinite(result)) throw new Error('Result is not finite');
  return result;
}

interface HistoryEntry {
  expression: string;
  result: string;
}

export default function ScientificCalculator() {
  const [expression, setExpression] = useState('');
  const [output, setOutput] = useState('0');
  const [error, setError] = useState('');
  const [angleMode, setAngleMode] = useState<'deg' | 'rad'>('deg');
  const [memory, setMemory] = useState(0);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const append = (token: string) => {
    setError('');
    setExpression((prev) => prev + token);
  };

  const handleClear = () => {
    setExpression('');
    setOutput('0');
    setError('');
  };

  const handleBackspace = () => {
    setError('');
    setExpression((prev) => prev.slice(0, -1));
  };

  const handleEvaluate = () => {
    if (!expression.trim()) return;
    try {
      const value = safeEvaluate(expression, angleMode);
      const formatted = formatNumber(value, 8);
      setOutput(formatted);
      setError('');
      setHistory((prev) => [{ expression, result: formatted }, ...prev].slice(0, 10));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid expression');
    }
  };

  const handleMemory = (action: 'MC' | 'MR' | 'M+' | 'M-') => {
    const current = Number(output.replace(/,/g, '')) || 0;
    if (action === 'MC') setMemory(0);
    if (action === 'MR') append(String(memory));
    if (action === 'M+') setMemory((m) => m + current);
    if (action === 'M-') setMemory((m) => m - current);
  };

  const sciButtons = [
    { label: 'sin', value: 'sin(' },
    { label: 'cos', value: 'cos(' },
    { label: 'tan', value: 'tan(' },
    { label: '√', value: 'sqrt(' },
    { label: 'log', value: 'log(' },
    { label: 'ln', value: 'ln(' },
    { label: '^', value: '^' },
    { label: '!', value: '!' },
    { label: 'π', value: 'π' },
    { label: 'e', value: 'e' },
    { label: '(', value: '(' },
    { label: ')', value: ')' },
  ];

  const mainButtons = [
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '9', value: '9' },
    { label: '÷', value: '÷', accent: true },
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '×', value: '×', accent: true },
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '−', value: '−', accent: true },
    { label: '0', value: '0' },
    { label: '.', value: '.' },
    { label: '%', value: '%' },
    { label: '+', value: '+', accent: true },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Calculator Pad */}
      <div className="space-y-4 lg:col-span-8">
        {/* Display */}
        <div
          className="rounded-lg border p-4 text-right"
          style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
        >
          <div className="mb-1 flex items-center justify-between text-[11px] font-mono" style={{ color: 'var(--ink-muted)' }}>
            <span>{angleMode.toUpperCase()} · M={formatNumber(memory, 4)}</span>
            {error && <span style={{ color: 'var(--negative)' }}>{error}</span>}
          </div>
          <input
            type="text"
            value={expression}
            onChange={(e) => {
              setError('');
              setExpression(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleEvaluate();
              } else if (e.key === 'Escape') {
                handleClear();
              }
            }}
            placeholder="Type expression (e.g., sin(30) + 5^2)"
            aria-label="Calculator expression input"
            className="w-full bg-transparent text-right font-mono text-base outline-none sm:text-lg"
            style={{ color: 'var(--ink-secondary)' }}
          />
          <p
            className="mt-1 truncate font-mono text-3xl font-bold tabular-nums sm:text-4xl"
            style={{ color: 'var(--ink)' }}
            aria-live="polite"
          >
            {output}
          </p>
        </div>

        {/* Mode & Memory Row */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAngleMode((m) => (m === 'deg' ? 'rad' : 'deg'))}
            className="cursor-pointer rounded border px-3 py-1.5 font-mono text-xs font-semibold"
            style={{
              backgroundColor: 'var(--wda-blue-soft)',
              borderColor: 'var(--wda-blue)',
              color: 'var(--wda-blue-text)',
            }}
          >
            {angleMode.toUpperCase()}
          </button>
          {(['MC', 'MR', 'M+', 'M-'] as const).map((mem) => (
            <button
              key={mem}
              type="button"
              onClick={() => handleMemory(mem)}
              className="cursor-pointer rounded border px-3 py-1.5 font-mono text-xs font-semibold hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
            >
              {mem}
            </button>
          ))}
          <button
            type="button"
            onClick={handleClear}
            className="ml-auto cursor-pointer rounded border px-3 py-1.5 text-xs font-semibold"
            style={{
              borderColor: 'var(--negative)',
              backgroundColor: 'var(--negative-soft)',
              color: 'var(--negative)',
            }}
          >
            AC
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            aria-label="Backspace"
            className="inline-flex cursor-pointer items-center justify-center rounded border px-3 py-1.5 hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
          >
            <Delete className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scientific Keys */}
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {sciButtons.map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => append(btn.value)}
              className="cursor-pointer rounded-md border py-2.5 font-mono text-xs font-semibold hover:bg-[var(--bg-subtle)] sm:text-sm"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Main Keypad */}
        <div className="grid grid-cols-4 gap-2">
          {mainButtons.map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => append(btn.value)}
              className="cursor-pointer rounded-md border py-3.5 font-mono text-base font-semibold transition-colors hover:opacity-90 sm:text-lg"
              style={{
                borderColor: btn.accent ? 'var(--wda-blue)' : 'var(--border-strong)',
                backgroundColor: btn.accent ? 'var(--wda-blue-soft)' : 'var(--bg-subtle)',
                color: btn.accent ? 'var(--wda-blue-text)' : 'var(--ink)',
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleEvaluate}
          className="wda-btn-primary w-full py-3.5 font-mono text-base"
        >
          = Calculate
        </button>
      </div>

      {/* History Panel */}
      <div
        className="rounded-lg border p-4 lg:col-span-4"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            History
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory([])}
              className="cursor-pointer text-xs font-medium hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              Clear
            </button>
          )}
        </div>
        {history.length === 0 ? (
          <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            Calculations you evaluate will appear here for quick reuse.
          </p>
        ) : (
          <ul className="space-y-2">
            {history.map((item, idx) => (
              <li key={`${item.expression}-${idx}`}>
                <button
                  type="button"
                  onClick={() => {
                    setExpression(item.expression);
                    setOutput(item.result);
                    setError('');
                  }}
                  className="w-full cursor-pointer rounded border p-2.5 text-right hover:bg-[var(--surface)]"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <span className="block truncate font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {item.expression}
                  </span>
                  <span className="block font-mono text-sm font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                    = {item.result}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
