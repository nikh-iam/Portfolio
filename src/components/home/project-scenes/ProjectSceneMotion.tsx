'use client';

import { useEffect } from 'react';

type ProjectSceneMotionProps = {
  sceneId: string;
  pinVisual?: boolean;
};

export default function ProjectSceneMotion({ sceneId, pinVisual = false }: ProjectSceneMotionProps) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`[data-project-scene="${sceneId}"]`);
    if (!root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return undefined;

    let cleanup = () => undefined;
    let cancelled = false;

    void import('@/lib/gsap').then(({ getGsap }) => {
      if (cancelled) return;
      const { gsap, ScrollTrigger } = getGsap();
      const context = gsap.context(() => {
        const paths = gsap.utils.toArray<SVGPathElement>('[data-scene-path]');
        const nodes = gsap.utils.toArray<SVGElement>('[data-scene-node]');
        const labels = gsap.utils.toArray<HTMLElement>('[data-scene-label]');
        const cta = root.querySelector<HTMLElement>('.project-scene__cta');

        paths.forEach((path) => {
          const length = path.getTotalLength?.() || 1;
          path.style.strokeDasharray = `${length}`;
          path.style.strokeDashoffset = `${length}`;
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 72%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        });

        timeline
          .to(paths, { strokeDashoffset: 0, duration: 0.8, stagger: 0.08 })
          .fromTo(nodes, { opacity: 0, scale: 0.82 }, { opacity: 1, scale: 1, duration: 0.36, stagger: 0.08 }, 0.22)
          .fromTo(labels, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32, stagger: 0.04 }, 0.38);

        if (cta) {
          timeline.fromTo(cta, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32 }, 0.7);
        }

        if (pinVisual) {
          const visual = root.querySelector<HTMLElement>('.project-scene__visual-link');
          if (visual) {
            ScrollTrigger.matchMedia({
              '(min-width: 1100px) and (hover: hover) and (pointer: fine)': () => {
                const trigger = ScrollTrigger.create({
                  trigger: root,
                  pin: visual,
                  start: 'top 12%',
                  end: '+=45%',
                  pinSpacing: false,
                  anticipatePin: 0.5,
                });

                return () => trigger.kill();
              },
            });
          }
        }
      }, root);

      cleanup = () => {
        context.revert();
        ScrollTrigger.refresh();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [pinVisual, sceneId]);

  return null;
}
