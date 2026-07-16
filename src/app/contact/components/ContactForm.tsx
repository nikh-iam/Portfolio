'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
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
      if (!response.ok) throw new Error(result.error || 'Failed to send message');

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      window.setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="relative">
        {focused === 'name' && (
          <span className="absolute -top-2 left-3 z-10 bg-card px-1 text-[10px] font-mono uppercase tracking-wider text-primary">
            Name
          </span>
        )}
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused(null)}
          className="form-input"
          required
          autoComplete="name"
        />
      </div>

      <div className="relative">
        {focused === 'email' && (
          <span className="absolute -top-2 left-3 z-10 bg-card px-1 text-[10px] font-mono uppercase tracking-wider text-primary">
            Email
          </span>
        )}
        <input
          type="email"
          name="email"
          placeholder="Your email id"
          value={formData.email}
          onChange={handleChange}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused(null)}
          className="form-input"
          required
          autoComplete="email"
        />
      </div>

      <div className="relative">
        {focused === 'message' && (
          <span className="absolute -top-2 left-3 z-10 bg-card px-1 text-[10px] font-mono uppercase tracking-wider text-primary">
            Message
          </span>
        )}
        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
          className="form-input resize-none"
          rows={5}
          required
        />
      </div>

      <button
        type="submit"
        className="send-btn disabled:cursor-not-allowed disabled:opacity-70"
        disabled={loading || submitted}
      >
        {loading ? (
          <span className="send-spinner" aria-hidden="true" />
        ) : (
          <Icon
            name={submitted ? 'CheckCircleIcon' : 'PaperAirplaneIcon'}
            size={16}
            className="text-primary"
          />
        )}
        {loading ? 'Sending...' : submitted ? "Thanks! I'll get back to you soon." : 'Send Message'}
      </button>

      {error && (
        <p className="text-center text-sm font-medium font-mono text-red-500">Error: {error}</p>
      )}
    </form>
  );
}
