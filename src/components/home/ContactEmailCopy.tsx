'use client';

import { useEffect, useRef, useState } from 'react';

type ContactEmailCopyProps = {
  email: string;
};

export default function ContactEmailCopy({ email }: ContactEmailCopyProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="contact-email-copy">
      <button
        type="button"
        className="contact-email-copy__button"
        onClick={copyEmail}
        data-cursor="link"
      >
        <span className="contact-email-copy__address">{email}</span>
        <span className="contact-email-copy__hint">{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied' : ''}
      </span>
    </div>
  );
}
