'use client';

import { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';

/**
 * Contact form component (JavaScript JSX).
 * Client-side validation only — clearly informs users that backend delivery
 * is scheduled for a future phase.
 */
export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Suggest a Web Program');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  function handleReset() {
    setName('');
    setEmail('');
    setTopic('Suggest a Web Program');
    setMessage('');
    setError('');
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="wda-card p-6 sm:p-8" style={{ backgroundColor: 'var(--surface)' }}>
        <div
          className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full"
          style={{ backgroundColor: 'var(--wda-green-soft)', color: 'var(--wda-green-text)' }}
        >
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-semibold" style={{ color: 'var(--ink)' }}>
          Form validated (preview only)
        </h3>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Thank you, <strong>{name}</strong>. Because the WDA Web Programs backend API is scheduled
          for a later phase, this message was <strong>not transmitted to a server</strong>. Once
          backend delivery is connected, submissions like this will be routed directly to the WDA
          team.
        </p>
        <button type="button" onClick={handleReset} className="wda-btn-secondary mt-5">
          Reset form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="wda-card space-y-5 p-6 sm:p-8" noValidate>
      <div
        className="flex items-start gap-2.5 rounded-md border p-3.5 text-xs leading-relaxed"
        style={{
          backgroundColor: 'var(--demo-bg)',
          borderColor: 'var(--demo-border)',
          color: 'var(--demo-text)',
        }}
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>Frontend preview:</strong> Form submission is validated locally in your browser.
          No backend email service is connected in this initial release.
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border px-3.5 py-2.5 text-sm font-medium"
          style={{
            backgroundColor: 'var(--negative-soft)',
            borderColor: 'var(--negative)',
            color: 'var(--negative)',
          }}
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--ink)' }}>
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="wda-input"
            required
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--ink)' }}>
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="wda-input"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--ink)' }}>
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="wda-input"
        >
          <option>Suggest a Web Program</option>
          <option>Report a Bug</option>
          <option>Accessibility Feedback</option>
          <option>Ecosystem &amp; Collaboration</option>
          <option>General Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--ink)' }}>
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the program idea, bug, or question..."
          className="wda-input"
          required
        />
      </div>

      <button type="submit" className="wda-btn-primary">
        Validate message
      </button>
    </form>
  );
}
