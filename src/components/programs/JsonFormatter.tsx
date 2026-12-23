'use client';

import { useState } from 'react';
import { Check, CheckCircle2, Copy, Download, Minimize2, Sparkles, Trash2, XCircle } from 'lucide-react';

const SAMPLE_JSON = JSON.stringify(
  {
    platform: 'WDA Web Programs',
    ecosystem: 'World Data Analysis Project',
    version: '1.0.0',
    localFirst: true,
    categories: ['Clocks & Time', 'Productivity', 'Games', 'Text & Developer Tools'],
  },
  null,
  2,
);

export default function JsonFormatter() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<'2' | '4' | 'tab'>('2');
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>({
    ok: true,
    message: 'Valid JSON (sample loaded)',
  });
  const [copied, setCopied] = useState(false);

  const getIndentValue = () => (indent === 'tab' ? '\t' : Number(indent));

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed, null, getIndentValue()));
      setStatus({ ok: true, message: 'Valid JSON — formatted cleanly.' });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      });
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed));
      setStatus({ ok: true, message: 'Valid JSON — minified.' });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      });
    }
  };

  const handleValidate = () => {
    try {
      JSON.parse(input);
      setStatus({ ok: true, message: 'Valid JSON syntax.' });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleDownload = () => {
    const blob = new Blob([input], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'formatted.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={handleFormat} className="wda-btn-primary py-2 text-xs">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Format
        </button>
        <button type="button" onClick={handleMinify} className="wda-btn-secondary py-2 text-xs">
          <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
          Minify
        </button>
        <button type="button" onClick={handleValidate} className="wda-btn-secondary py-2 text-xs">
          Validate
        </button>

        <select
          value={indent}
          onChange={(e) => setIndent(e.target.value as '2' | '4' | 'tab')}
          aria-label="Indentation style"
          className="wda-input w-28 py-2 text-xs"
        >
          <option value="2">2 Spaces</option>
          <option value="4">4 Spaces</option>
          <option value="tab">Tab</option>
        </select>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(SAMPLE_JSON);
              setStatus({ ok: true, message: 'Sample JSON loaded.' });
            }}
            className="wda-btn-secondary py-2 text-xs"
          >
            Sample
          </button>
          <button type="button" onClick={handleCopy} disabled={!input} className="wda-btn-secondary py-2 text-xs disabled:opacity-50">
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button type="button" onClick={handleDownload} disabled={!input} className="wda-btn-secondary py-2 text-xs disabled:opacity-50">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setStatus(null);
            }}
            disabled={!input}
            className="wda-btn-secondary py-2 text-xs disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>

      {/* Status Banner */}
      {status && (
        <div
          role={status.ok ? 'status' : 'alert'}
          className="flex items-center gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium"
          style={{
            backgroundColor: status.ok ? 'var(--wda-green-soft)' : 'var(--negative-soft)',
            borderColor: status.ok ? 'var(--wda-green)' : 'var(--negative)',
            color: status.ok ? 'var(--wda-green-text)' : 'var(--negative)',
          }}
        >
          {status.ok ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span className="font-mono break-all">{status.message}</span>
        </div>
      )}

      {/* Editor */}
      <div>
        <label htmlFor="json-editor" className="sr-only">
          JSON input editor
        </label>
        <textarea
          id="json-editor"
          rows={16}
          spellCheck={false}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"hello": "world"}'
          className="wda-input font-mono text-xs leading-relaxed sm:text-sm"
        />
      </div>
    </div>
  );
}
