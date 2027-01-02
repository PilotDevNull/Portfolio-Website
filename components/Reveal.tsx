'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * A project picture that reveals itself with an animation drawn from the project:
 *   print     CropMark: crop marks draw in, then a print head sweeps left to right laying the image down
 *   record    Moodonic: a vinyl record rolls in, settles, and the image opens out from its label
 *   verify    Confident Agent: a scan line checks six layers top to bottom, then a "verified" stamp
 *   shatter   CoreBuster: armour plating cracks and bursts off to expose the art ("Core Bust")
 *   sentiment NLP: review bubbles pop up and sort themselves into negative and positive
 *   threads   Nexus Logistics: worker threads drain in parallel lanes at different speeds
 *   mood      Music Square: the four mood quadrants slide apart from the centre
 *   curtain   Starlight Carnival: striped tent curtains pull open
 *   shader    This site: the hero's blue and amber glow dissolves outwards
 * It plays once, when the picture scrolls into view. Without JavaScript, or with reduced motion,
 * the picture simply shows.
 */
export type RevealKind = 'print' | 'record' | 'verify' | 'shatter' | 'sentiment' | 'threads' | 'mood' | 'curtain' | 'shader';

const SHARDS = { cols: 5, rows: 3 };
const BUBBLES = [
  { t: 'Loved it', pos: true }, { t: 'Refunded', pos: false }, { t: 'Masterpiece', pos: true },
  { t: 'Buggy', pos: false }, { t: '10/10', pos: true }, { t: 'Boring', pos: false },
  { t: 'Great story', pos: true }, { t: 'Crashes', pos: false },
];
const LAYERS = ['Imports', 'Identifiers', 'Access point', 'Input contract', 'Output contract', 'Security'];

export default function Reveal({
  kind,
  children,
  className = '',
  immediate = false,
}: {
  kind?: RevealKind;
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !kind) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('fx--done');
      return;
    }
    const img = root.querySelector<HTMLElement>('.fx__img')!;
    const q = gsap.utils.selector(root);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.inOut' },
        onComplete: () => root.classList.add('fx--done'),
      });

      switch (kind) {
        case 'print': {
          gsap.set(img, { clipPath: 'inset(0 100% 0 0)' });
          gsap.set(q('.fx-mark'), { opacity: 0, scale: 0.4 });
          gsap.set(q('.fx-head'), { left: '-6%' });
          tl.to(q('.fx-mark'), { opacity: 1, scale: 1, duration: 0.45, stagger: 0.08, ease: 'back.out(2)' })
            .to(q('.fx-head'), { left: '100%', duration: 1.7, ease: 'power1.inOut' }, '+=0.1')
            .to(img, { clipPath: 'inset(0 0% 0 0)', duration: 1.7, ease: 'power1.inOut' }, '<')
            .to(q('.fx-head'), { opacity: 0, duration: 0.3 })
            .to(q('.fx-mark'), { opacity: 0.55, duration: 0.4 }, '<');
          break;
        }
        case 'record': {
          const w = root.clientWidth;
          const disc = q('.fx-disc')[0] as HTMLElement;
          const d = disc.offsetWidth;
          const endX = w * 0.5 - d / 2;
          const startX = -d * 1.1;
          const turns = ((endX - startX) / (Math.PI * d)) * 360;
          gsap.set(img, { clipPath: 'circle(0% at 50% 50%)' });
          gsap.set(disc, { x: startX, rotation: 0, opacity: 1 });
          tl.to(disc, { x: endX, rotation: turns, duration: 1.4, ease: 'power3.out' })
            .to(disc, { rotation: `+=${120}`, duration: 0.6, ease: 'none' })
            .to(img, { clipPath: 'circle(75% at 50% 50%)', duration: 1.1, ease: 'power3.inOut' }, '-=0.2')
            .to(disc, { scale: 0.2, opacity: 0, duration: 0.7, ease: 'power2.in' }, '<');
          break;
        }
        case 'verify': {
          gsap.set(img, { clipPath: 'inset(0 0 100% 0)' });
          gsap.set(q('.fx-scan'), { top: '0%', opacity: 1 });
          gsap.set(q('.fx-check'), { opacity: 0, x: -10 });
          gsap.set(q('.fx-stamp'), { opacity: 0, scale: 1.8, rotation: -14 });
          tl.to(q('.fx-scan'), { top: '100%', duration: 1.8, ease: 'none' })
            .to(img, { clipPath: 'inset(0 0 0% 0)', duration: 1.8, ease: 'none' }, '<')
            .to(q('.fx-check'), { opacity: 1, x: 0, duration: 0.25, stagger: 0.28, ease: 'power2.out' }, '<0.1')
            .to(q('.fx-scan'), { opacity: 0, duration: 0.2 })
            .to(q('.fx-stamp'), { opacity: 1, scale: 1, rotation: -8, duration: 0.45, ease: 'back.out(2.2)' }, '<')
            .to(q('.fx-checks'), { opacity: 0, duration: 0.5 }, '+=0.9')
            .to(q('.fx-stamp'), { opacity: 0, y: -10, duration: 0.5 }, '<0.6');
          break;
        }
        case 'shatter': {
          const shards = q('.fx-shard');
          tl.to(shards, { x: () => gsap.utils.random(-3, 3), duration: 0.05, repeat: 7, yoyo: true, ease: 'none' })
            .to(q('.fx-crack'), { opacity: 1, duration: 0.15 }, 0.15)
            .to(shards, {
              x: (i: number) => ((i % SHARDS.cols) - (SHARDS.cols - 1) / 2) * gsap.utils.random(90, 160),
              y: (i: number) => (Math.floor(i / SHARDS.cols) - (SHARDS.rows - 1) / 2) * gsap.utils.random(90, 160) + 60,
              rotation: () => gsap.utils.random(-70, 70),
              opacity: 0,
              duration: 1.1,
              ease: 'power3.out',
              stagger: { each: 0.03, from: 'center', grid: [SHARDS.rows, SHARDS.cols] },
            }, '+=0.05')
            .fromTo(img, { scale: 1.08, filter: 'brightness(1.6)' }, { scale: 1, filter: 'brightness(1)', duration: 0.9, ease: 'power2.out' }, '<');
          break;
        }
        case 'sentiment': {
          const bubbles = q('.fx-bubble');
          gsap.set(bubbles, { scale: 0, opacity: 0 });
          tl.to(bubbles, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.09, ease: 'back.out(2.4)' })
            .to(bubbles, {
              left: (i: number) => (BUBBLES[i].pos ? '74%' : '8%'),
              top: (i: number) => `${14 + Math.floor(i / 2) * 19}%`,
              duration: 0.8,
              ease: 'power3.inOut',
            }, '+=0.2')
            .to(q('.fx-cover'), { opacity: 0, duration: 0.7 }, '+=0.15')
            .to(bubbles, { opacity: 0, scale: 0.6, duration: 0.5, stagger: 0.03 }, '<');
          break;
        }
        case 'threads': {
          const lanes = q('.fx-lane');
          tl.to(lanes, {
            scaleX: 0,
            duration: () => gsap.utils.random(0.7, 1.6),
            delay: () => gsap.utils.random(0, 0.35),
            ease: 'power2.in',
          });
          break;
        }
        case 'mood': {
          const off = 55;
          tl.to(q('.fx-quad--tl'), { xPercent: -off, yPercent: -off, duration: 1.1, ease: 'power3.inOut' })
            .to(q('.fx-quad--tr'), { xPercent: off, yPercent: -off, duration: 1.1, ease: 'power3.inOut' }, '<')
            .to(q('.fx-quad--bl'), { xPercent: -off, yPercent: off, duration: 1.1, ease: 'power3.inOut' }, '<')
            .to(q('.fx-quad--br'), { xPercent: off, yPercent: off, duration: 1.1, ease: 'power3.inOut' }, '<')
            .to(q('.fx-quad'), { opacity: 0, duration: 0.4 }, '-=0.35');
          break;
        }
        case 'curtain': {
          tl.to(q('.fx-curtain--l'), { xPercent: -100, skewY: 4, duration: 1.3, ease: 'power3.inOut' })
            .to(q('.fx-curtain--r'), { xPercent: 100, skewY: -4, duration: 1.3, ease: 'power3.inOut' }, '<')
            .to(q('.fx-valance'), { yPercent: -100, duration: 0.6, ease: 'power2.in' }, '-=0.4');
          break;
        }
        case 'shader': {
          gsap.set(img, { clipPath: 'circle(0% at 50% 55%)', filter: 'blur(14px) saturate(1.6)' });
          tl.to(q('.fx-blob'), { scale: 1.6, opacity: 0, duration: 1.4, stagger: 0.1, ease: 'power2.out' })
            .to(img, { clipPath: 'circle(80% at 50% 55%)', filter: 'blur(0px) saturate(1)', duration: 1.3, ease: 'power3.out' }, 0.1)
            .to(q('.fx-layer'), { opacity: 0, duration: 0.8, ease: 'power2.out' }, 0.3);
          break;
        }
      }

      tl.set(img, { clearProps: 'transform,filter,clipPath' });

      if (immediate) {
        tl.play(0.001);
      } else {
        ScrollTrigger.create({ trigger: root, start: 'top 78%', once: true, onEnter: () => tl.play() });
      }
    }, root);
    root.classList.add('fx--armed');
    return () => ctx.revert();
  }, [kind, immediate]);

  return (
    <div ref={ref} className={`fx ${className}`} data-fx={kind}>
      <div className="fx__img">{children}</div>
      {kind ? <Layers kind={kind} /> : null}
    </div>
  );
}

function Layers({ kind }: { kind: RevealKind }) {
  switch (kind) {
    case 'print':
      return (
        <div className="fx-layer" aria-hidden="true">
          {['tl', 'tr', 'bl', 'br'].map((c) => (
            <span key={c} className={`fx-mark fx-mark--${c}`} />
          ))}
          <div className="fx-head">
            <span className="fx-nozzles">
              <i style={{ background: '#00aeef' }} />
              <i style={{ background: '#ec008c' }} />
              <i style={{ background: '#fff200' }} />
              <i style={{ background: '#231f20' }} />
            </span>
          </div>
        </div>
      );
    case 'record':
      return (
        <div className="fx-layer" aria-hidden="true">
          <div className="fx-disc">
            <span className="fx-disc__label" />
          </div>
        </div>
      );
    case 'verify':
      return (
        <div className="fx-layer" aria-hidden="true">
          <div className="fx-scan" />
          <ul className="fx-checks">
            {LAYERS.map((l) => (
              <li key={l} className="fx-check">✓ {l}</li>
            ))}
          </ul>
          <span className="fx-stamp">Verified</span>
        </div>
      );
    case 'shatter':
      return (
        <div className="fx-layer fx-layer--grid" aria-hidden="true" style={{ ['--c' as string]: SHARDS.cols, ['--r' as string]: SHARDS.rows }}>
          {Array.from({ length: SHARDS.cols * SHARDS.rows }, (_, i) => (
            <span key={i} className="fx-shard" />
          ))}
          <svg className="fx-crack" viewBox="0 0 100 62.5" preserveAspectRatio="none">
            <path d="M50 31 L38 12 L30 0 M50 31 L66 18 L80 4 M50 31 L74 38 L100 44 M50 31 L40 48 L34 62.5 M50 31 L18 34 L0 30 M50 31 L58 52 L64 62.5" />
          </svg>
        </div>
      );
    case 'sentiment':
      return (
        <div className="fx-layer" aria-hidden="true">
          <div className="fx-cover" />
          {BUBBLES.map((b, i) => (
            <span
              key={b.t}
              className={`fx-bubble ${b.pos ? 'is-pos' : 'is-neg'}`}
              style={{ left: `${18 + ((i * 37) % 60)}%`, top: `${12 + ((i * 23) % 70)}%` }}
            >
              {b.t}
            </span>
          ))}
        </div>
      );
    case 'threads':
      return (
        <div className="fx-layer fx-layer--lanes" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="fx-lane" />
          ))}
        </div>
      );
    case 'mood':
      return (
        <div className="fx-layer" aria-hidden="true">
          {['tl', 'tr', 'bl', 'br'].map((c) => (
            <span key={c} className={`fx-quad fx-quad--${c}`} />
          ))}
        </div>
      );
    case 'curtain':
      return (
        <div className="fx-layer" aria-hidden="true">
          <span className="fx-curtain fx-curtain--l" />
          <span className="fx-curtain fx-curtain--r" />
          <span className="fx-valance" />
        </div>
      );
    case 'shader':
      return (
        <div className="fx-layer fx-layer--ground" aria-hidden="true">
          <span className="fx-blob fx-blob--a" />
          <span className="fx-blob fx-blob--b" />
          <span className="fx-blob fx-blob--c" />
        </div>
      );
  }
}
