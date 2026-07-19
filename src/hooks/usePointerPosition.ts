'use client';

import { useEffect } from 'react';

export type PointerPoint = {
  x: number;
  y: number;
};

type PointerSubscriber = (point: PointerPoint) => void;

const point: PointerPoint = { x: -100, y: -100 };
const subscribers = new Set<PointerSubscriber>();
let listening = false;
let frame: number | null = null;

function emit() {
  frame = null;
  subscribers.forEach((subscriber) => subscriber(point));
}

function handlePointerMove(event: PointerEvent) {
  point.x = event.clientX;
  point.y = event.clientY;
  if (frame === null) frame = window.requestAnimationFrame(emit);
}

function start() {
  if (listening || typeof window === 'undefined') return;
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  listening = true;
}

function stop() {
  if (!listening || subscribers.size > 0 || typeof window === 'undefined') return;
  window.removeEventListener('pointermove', handlePointerMove);
  if (frame !== null) window.cancelAnimationFrame(frame);
  frame = null;
  listening = false;
}

export function subscribePointerPosition(subscriber: PointerSubscriber) {
  subscribers.add(subscriber);
  start();

  return () => {
    subscribers.delete(subscriber);
    stop();
  };
}

export function getPointerPosition() {
  return point;
}

export function usePointerPosition(subscriber: PointerSubscriber | null) {
  useEffect(() => {
    if (!subscriber) return undefined;
    return subscribePointerPosition(subscriber);
  }, [subscriber]);
}
