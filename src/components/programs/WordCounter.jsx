'use client';

import { useMemo, useState } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had',
  'her', 'was', 'one', 'our', 'out', 'has', 'have', 'this', 'that', 'with',
  'from', 'they', 'been', 'will', 'would', 'there', 'their', 'what', 'about',
  'which', 'when', 'make', 'like', 'time', 'just', 'know', 'take', 'into',
]);

/**
 * Real-time Word & Character Counter (JavaScript JSX).
 */
export default function WordCounter() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/) : [];
    const wordCount = words.length;
    const charCount = text.length;
    const charNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((part) => part.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length
      : 0;

    const readingMinutes = wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 200)) : 0;
    const speakingMinutes = wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 130)) : 0;

    const freq = new Map();
    for (const raw of words) {
      const clean = raw.toLowerCase().replace(/[^a-z0-9']/g, '');
      if (clean.length < 3 || STOP_WORDS.has(clean)) continue;
      freq.set(clean, (freq.get(clean) || 0) + 1);
    }

    const topKeywords = [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      wordCount,
      charCount,
      charNoSpaces,
      sentences,
      paragraphs,
      readingMinutes,
      speakingMinutes,
      topKeywords,
    };
  }, [text]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const metricCards = [
    { label: 'Words', value: stats.wordCount, accent: 'var(--wda-blue-text)' },
    { label: 'Characters', value: stats.charCount, accent: 'var(--wda-green-text)' },
    { label: 'No Spaces', value: stats.charNoSpaces, accent: 'var(--wda-brown-text)' },
    { label: 'Sentences', value: stats.sentences, accent: 'var(--ink)' },
    { label: 'Paragraphs', value: stats.paragraphs, accent: 'var(--ink)' },
    { label: 'Read Time', value: `${stats.readingMinutes} min`, accent: 'var(--ink-secondary)' },
  ];

  return (
    <div className="space-y-5">
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {metricCards.map((card) => (
          <div
            key={card.label}
            className="rounded-lg border p-3.5 text-center"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
          >
            <p className="font-mono text-2xl font-bold tabular-nums" style={{ color: card.accent }}>
              {card.value}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {card.label}
            </p>
          </div>
        ))}
      </div>

      {/* Textarea */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label htmlFor="wc-input" className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
            Enter or paste text
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!text}
              className="wda-btn-secondary py-1.5 text-xs disabled:opacity-50"
            >
              {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              disabled={!text}
              className="wda-btn-secondary py-1.5 text-xs disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          </div>
        </div>
        <textarea
          id="wc-input"
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste an article, essay, or note..."
          className="wda-input font-sans text-[0.95rem] leading-relaxed"
        />
      </div>

      {/* Top Keywords & Speaking Time */}
      <div className="flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-start sm:justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Most frequent keywords
          </h3>
          {stats.topKeywords.length === 0 ? (
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              Add a few sentences to inspect keyword frequency.
            </p>
          ) : (
            <div className="mt-2 flex flex-wrap gap-2">
              {stats.topKeywords.map(([word, count]) => (
                <span
                  key={word}
                  className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--ink)',
                  }}
                >
                  {word}
                  <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--wda-blue-text)' }}>
                    {count}
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
          Est. speaking time: <strong className="font-mono">{stats.speakingMinutes} min</strong> (130 wpm)
        </div>
      </div>
    </div>
  );
}
