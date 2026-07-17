'use client';

import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Failed to send message');

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '', website: '' });
      window.setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          autoComplete="off"
          tabIndex={-1}
        />
      </div>
      <div>
        <label className="metadata mb-2 block text-muted" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused(null)}
          className="min-h-12 w-full border border-line bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-signal"
          required
          maxLength={80}
          autoComplete="name"
          data-focused={focused === 'name'}
        />
      </div>

      <div>
        <label className="metadata mb-2 block text-muted" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused(null)}
          className="min-h-12 w-full border border-line bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-signal"
          required
          maxLength={254}
          autoComplete="email"
          data-focused={focused === 'email'}
        />
      </div>

      <div>
        <label className="metadata mb-2 block text-muted" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
          className="w-full resize-none border border-line bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-signal"
          rows={5}
          required
          minLength={10}
          maxLength={3000}
          autoComplete="off"
          aria-describedby="contact-status"
          data-focused={focused === 'message'}
        />
      </div>

      <button
        type="submit"
        className="metadata mt-2 border border-signal bg-signal px-4 py-3 text-background transition-colors hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-70"
        disabled={loading || submitted}
        data-cursor="submit"
      >
        {loading ? 'SENDING' : submitted ? 'MESSAGE SENT' : 'SEND MESSAGE'}
      </button>

      <div id="contact-status" className="min-h-5" aria-live="polite">
        {error ? (
          <p className="metadata text-signal" role="alert">
            COULD NOT SEND - TRY AGAIN
          </p>
        ) : submitted ? (
          <p className="metadata text-signal">MESSAGE SENT</p>
        ) : null}
      </div>
    </form>
  );
}
