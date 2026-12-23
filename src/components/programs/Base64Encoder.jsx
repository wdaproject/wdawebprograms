'use client';

import { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Trash2 } from 'lucide-react';

function encodeBase64(text, urlSafe) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const encoded = btoa(binary);
  if (!urlSafe) return encoded;
  return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64(input) {
  const normalized = input.trim().replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=');
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

/**
 * UTF-8 safe Base64 Encoder & Decoder (JavaScript JSX).
 */
export default function Base64Encoder() {
  const [mode, setMode] = useState('encode');
  const [input, setInput] = useState('WDA Web Programs — local-first tools.');
  const [urlSafe, setUrlSafe] = useState(false);
  const [copied, setCopied] = useState(false);

  const { output, error } = useMemo(() => {
    if (!input) return { output: '', error: '' };
    try {
      const value = mode === 'encode' ? encodeBase64(input, urlSafe) : decodeBase64(input);
      return { output: value, error: '' };
    } catch {
      return {
        output: '',
        error:
          mode === 'decode'
            ? 'Input is not valid UTF-8 Base64 text.'
            : 'Unable to encode this input.',
      };
    }
  }, [input, mode, urlSafe]);

  const handleSwap = () => {
    if (!output) return;
    setMode((prev) => (prev === 'encode' ? 'decode' : 'encode'));
    setInput(output);
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <div
          className="inline-flex rounded-lg border p-1"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setMode('encode')}
            className="cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: mode === 'encode' ? 'var(--wda-blue)' : 'transparent',
              color: mode === 'encode' ? '#ffffff' : 'var(--ink-secondary)',
            }}
          >
            Encode
          </button>
          <button
            type="button"
            onClick={() => setMode('decode')}
            className="cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: mode === 'decode' ? 'var(--wda-blue)' : 'transparent',
              color: mode === 'decode' ? '#ffffff' : 'var(--ink-secondary)',
            }}
          >
            Decode
          </button>
        </div>

        {mode === 'encode' && (
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
            <input
              type="checkbox"
              checked={urlSafe}
              onChange={(e) => setUrlSafe(e.target.checked)}
              className="h-4 w-4 accent-[var(--wda-blue)]"
            />
            URL-safe output (- and _)
          </label>
        )}

        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={handleSwap} disabled={!output} className="wda-btn-secondary py-1.5 text-xs disabled:opacity-50">
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            Swap
          </button>
          <button type="button" onClick={() => setInput('')} disabled={!input} className="wda-btn-secondary py-1.5 text-xs disabled:opacity-50">
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="b64-input" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            {mode === 'encode' ? 'Plain text input' : 'Base64 input'}
          </label>
          <textarea
            id="b64-input"
            rows={8}
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="wda-input font-mono text-sm"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="b64-output" className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {mode === 'encode' ? 'Base64 output' : 'Decoded text'}
            </label>
            <button type="button" onClick={handleCopy} disabled={!output} className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold hover:underline disabled:opacity-50" style={{ color: 'var(--wda-blue-text)' }}>
              {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy output'}
            </button>
          </div>
          <textarea
            id="b64-output"
            rows={8}
            readOnly
            value={output}
            className="wda-input font-mono text-sm"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border px-3.5 py-2.5 text-xs font-medium"
          style={{
            backgroundColor: 'var(--negative-soft)',
            borderColor: 'var(--negative)',
            color: 'var(--negative)',
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}
