'use client';

import { Fragment, useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';

/** Plays the hero's entrance once on load: words rise out of a mask, then the rest pops in. */
export default function HeroIntro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('is-in');
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => root.classList.add('is-in') });
      tl.fromTo('.w > span', { y: 0, yPercent: 110, rotate: 4 }, { y: 0, yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.06 }, 0.15)
        .fromTo('[data-enter]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 0.55)
        .fromTo('[data-pop]', { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.1 }, 0.9);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="hero__intro">
      {children}
    </div>
  );
}

/** Splits a line into masked words for the entrance. */
export function Words({ text, accent }: { text: string; accent?: string[] }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span className={accent?.includes(w.replace(/[.,]/g, '')) ? 'hl' : undefined}>{w}</span>
          </span>{' '}
        </Fragment>
      ))}
    </>
  );
}
