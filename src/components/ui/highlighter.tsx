import React from 'react';

type HighlighterProps = React.HTMLAttributes<HTMLSpanElement> & {
  action?: 'highlight' | 'underline';
  color?: string;
};

export function Highlighter({
  action = 'highlight',
  color = 'var(--accent)',
  className = '',
  style,
  children,
  ...props
}: HighlighterProps) {
  const baseStyle =
    action === 'underline'
      ? {
          backgroundImage: `linear-gradient(90deg, ${color}, ${color})`,
          backgroundPosition: '0 100%',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% 0.14em',
        }
      : {
          background: `linear-gradient(105deg, transparent 4%, color-mix(in srgb, ${color} 28%, transparent) 4%, color-mix(in srgb, ${color} 28%, transparent) 96%, transparent 96%)`,
        };

  return (
    <span
      className={`rounded-[0.18em] px-[0.08em] font-semibold text-foreground ${className}`}
      style={{ ...baseStyle, ...style }}
      {...props}
    >
      {children}
    </span>
  );
}
