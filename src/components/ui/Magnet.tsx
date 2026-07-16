'use client';

import React, { useEffect, useRef } from 'react';

type MagnetProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  wrapperClassName?: string;
  innerClassName?: string;
  maxPull?: number;
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export default function Magnet({
  children,
  padding = 48,
  disabled = false,
  magnetStrength = 28,
  activeTransition: _activeTransition = 'none',
  inactiveTransition: _inactiveTransition = 'none',
  wrapperClassName = '',
  innerClassName = '',
  maxPull = 10,
  ...props
}: MagnetProps) {
  const magnetRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const currentRef = useRef({ x: 0, y: 0, scale: 1 });
  const velocityRef = useRef({ x: 0, y: 0, scale: 0 });
  const lastTimeRef = useRef(0);

  useEffect(() => {
    if (disabled) {
      pointerRef.current.active = false;
      return undefined;
    }

    const handleMouseMove = (event: MouseEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    const minFrameTime = 1000 / 30; // cap to ~30fps
    const animate = (time: number) => {
      if (document.hidden) {
        frameRef.current = window.requestAnimationFrame(animate);
        return;
      }

      if (lastTimeRef.current && time - lastTimeRef.current < minFrameTime) {
        frameRef.current = window.requestAnimationFrame(animate);
        return;
      }

      const deltaTime = lastTimeRef.current ? Math.min((time - lastTimeRef.current) / 16.67, 2) : 1;
      lastTimeRef.current = time;

      let target = { x: 0, y: 0, scale: 1 };

      if (magnetRef.current && pointerRef.current.active) {
        const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const deltaX = pointerRef.current.x - centerX;
        const deltaY = pointerRef.current.y - centerY;
        const distance = Math.hypot(deltaX, deltaY);
        const radius = Math.max(width, height) / 2 + padding;

        if (distance < radius) {
          const influence = Math.pow(1 - distance / radius, 0.85);
          const strength = magnetStrength / 100;

          target = {
            x: clamp(deltaX * influence * strength, -maxPull, maxPull),
            y: clamp(deltaY * influence * strength, -maxPull, maxPull),
            scale: 1 + influence * 0.012,
          };
        }
      }

      const current = currentRef.current;
      const velocity = velocityRef.current;
      const stiffness = 0.06;
      const damping = 0.68;

      velocity.x = (velocity.x + (target.x - current.x) * stiffness * deltaTime) * damping;
      velocity.y = (velocity.y + (target.y - current.y) * stiffness * deltaTime) * damping;
      velocity.scale =
        (velocity.scale + (target.scale - current.scale) * stiffness * deltaTime) * damping;

      current.x += velocity.x * deltaTime;
      current.y += velocity.y * deltaTime;
      current.scale += velocity.scale * deltaTime;

      if (Math.abs(current.x) < 0.01) current.x = 0;
      if (Math.abs(current.y) < 0.01) current.y = 0;
      if (Math.abs(current.scale - 1) < 0.001) current.scale = 1;

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) scale(${current.scale})`;
      }

      frameRef.current = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    frameRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [disabled, magnetStrength, maxPull, padding]);

  return (
    <div
      ref={magnetRef}
      className={wrapperClassName}
      style={{ display: 'inline-block', position: 'relative' }}
      {...props}
    >
      <div
        ref={innerRef}
        className={innerClassName}
        style={{
          transform: 'translate3d(0, 0, 0) scale(1)',
          transition: 'filter 0.2s ease',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
