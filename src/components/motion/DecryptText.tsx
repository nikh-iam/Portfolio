'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

type DecryptTextProps = {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  trigger?: boolean;
  triggerOnce?: boolean;
};

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-+[]';

function scramble(text: string, step: number, steps: number) {
  const revealCount = Math.ceil((text.length * step) / steps);
  return text
    .split('')
    .map((character, index) => {
      if (character === ' ' || index < revealCount) return character;
      return characters[(index + step) % characters.length];
    })
    .join('');
}

export default function DecryptText({
  text,
  className,
  delay = 0,
  duration = 420,
  trigger = true,
  triggerOnce = false,
}: DecryptTextProps) {
  const reducedMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    if (!trigger) {
      setDisplayText(text);
      return undefined;
    }

    if (triggerOnce && hasTriggered) {
      setDisplayText(text);
      return undefined;
    }

    if (reducedMotion) {
      setDisplayText(text);
      setHasTriggered(true);
      return undefined;
    }

    const steps = 11;
    const intervalDuration = Math.max(24, duration / steps);
    let step = 0;
    let interval: number | undefined;
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        step += 1;
        if (step >= steps) {
          setDisplayText(text);
          setHasTriggered(true);
          if (interval) window.clearInterval(interval);
          return;
        }
        setDisplayText(scramble(text, step, steps));
      }, intervalDuration);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
      if (interval) window.clearInterval(interval);
    };
  }, [delay, duration, hasTriggered, reducedMotion, text, trigger, triggerOnce]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
