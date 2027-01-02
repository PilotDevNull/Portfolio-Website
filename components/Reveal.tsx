'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * A project picture that reveals itself with an animation drawn from the project:
 *   print     CropMark: crop marks draw in, then a print head sweeps left to right laying the image down
 *   record    Moodonic: a record in the mood colours rolls across, drawing the Saturn heartbeat, and lays the picture down behind it
 *   verify    Confident Agent: a scan line checks six layers top to bottom, then a "verified" stamp
 *   shatter   CoreBuster: armour plating cracks and bursts off to expose the art ("Core Bust")
 *   sentiment NLP: review bubbles pop up and sort themselves into negative and positive
 *   threads   Nexus Logistics: orders drop onto three conveyor belts, get scanned and ship out, each belt at its own pace
 *   mood      Music Square: a lit mood grid with a wandering playhead and a bouncing equaliser, then the tiles flip away
 *   curtain   Starlight Carnival: marquee bulbs chase, fireworks go up, the tent curtains open
 *   shader    This site: its own code types out, the build runs, and the editor opens onto the page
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
const MOOD = { n: 6 };
const MOODC = [[0x5a, 0xe0, 0xd0], [0xff, 0xc2, 0x5a], [0x6a, 0x7c, 0xff], [0xff, 0x5a, 0xa8]];
const moodColour = (u: number, v: number) => {
  const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * t);
  const c = mix(mix(MOODC[0], MOODC[1], u), mix(MOODC[2], MOODC[3], u), v);
  return `rgb(${c.map(Math.round).join(',')})`;
};
// Moodonic's Saturn icon: a heartbeat in the mood colours (flat blue, yellow spike, pink dip, white tail).
// Points are in a 100 x 40 box and are scaled to the frame, so the line keeps an even width.
const BEAT = [
  { cls: 'b-moody', pts: [[0, 20], [30, 20], [36, 27]], span: [0, 36] },
  { cls: 'b-upbeat', pts: [[36, 27], [44, 4]], span: [36, 44] },
  { cls: 'b-intense', pts: [[44, 4], [53, 36], [58, 20]], span: [44, 58] },
  { cls: 'b-white', pts: [[58, 20], [100, 20]], span: [58, 100] },
];
const beatPath = (pts: number[][], w: number, h: number) =>
  pts.map(([x, y], i) => `${i ? 'L' : 'M'}${((x / 100) * w).toFixed(1)} ${((y / 40) * h).toFixed(1)}`).join(' ');
const SPARKS = 16;
const FIREWORKS = [
  { x: 28, y: 30, c: '#ffd166' },
  { x: 70, y: 22, c: '#ff5aa8' },
  { x: 52, y: 44, c: '#5ae0d0' },
];
const BULBS = (() => {
  const out: { x: number; y: number }[] = [];
  const nx = 16, ny = 9;
  for (let i = 0; i < nx; i++) out.push({ x: 3 + (94 * i) / (nx - 1), y: 4 });
  for (let i = 1; i < ny; i++) out.push({ x: 97, y: 4 + (92 * i) / (ny - 1) });
  for (let i = nx - 2; i >= 0; i--) out.push({ x: 3 + (94 * i) / (nx - 1), y: 96 });
  for (let i = ny - 2; i >= 1; i--) out.push({ x: 3, y: 4 + (92 * i) / (ny - 1) });
  return out;
})();
const ORDERS = [
  ['#1042', '#1043', '#1044', '#1045'],
  ['#2210', '#2211', '#2212'],
  ['#3307', '#3308', '#3309', '#3310'],
];
const CODE: [string, string][][] = [
  [['k', 'export default function'], ['f', ' Home'], ['p', '() {']],
  [['k', '  return'], ['p', ' (']],
  [['t', '    <main>']],
  [['t', '      <Hero'], ['a', ' shader'], ['t', ' />']],
  [['t', '      <Work'], ['a', ' projects'], ['p', '={'], ['f', 'featured'], ['p', '}'], ['t', ' />']],
  [['t', '      <Reveal'], ['a', ' kind'], ['p', '='], ['s', '"print"'], ['t', ' />']],
  [['t', '    </main>']],
  [['p', '  );']],
  [['p', '}']],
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
          // The record rolls right across the frame; the picture is laid down behind it.
          // Sizes are read on every frame, so a picture that loads late still gets the right disc.
          const disc = q('.fx-disc')[0] as HTMLElement;
          const beatSvg = root.querySelector<SVGSVGElement>('.fx-beat')!;
          const beat = Array.from(beatSvg.querySelectorAll<SVGPathElement>('path'));
          let beatSize = '';
          const p = { t: 0 };
          const draw = () => {
            const w = root.clientWidth;
            const h = root.clientHeight;
            const d = Math.round(Math.min(h * 0.82, w * 0.62));
            const startX = -d * 1.05;
            const endX = w + d * 0.05;
            const x = startX + (endX - startX) * p.t;
            Object.assign(disc.style, { width: `${d}px`, height: `${d}px`, top: `${Math.round((h - d) / 2)}px` });
            gsap.set(disc, { x, rotation: d ? ((x - startX) / (Math.PI * d)) * 360 : 0 });
            const shown = w ? Math.max(0, Math.min(100, ((x + d / 2) / w) * 100)) : 0;
            img.style.clipPath = `inset(0 ${100 - shown}% 0 0)`;
            // The Saturn heartbeat draws itself behind the record, one mood stroke at a time.
            const bw = beatSvg.clientWidth;
            const bh = beatSvg.clientHeight;
            if (`${bw}x${bh}` !== beatSize && bw && bh) {
              beatSize = `${bw}x${bh}`;
              beatSvg.setAttribute('viewBox', `0 0 ${bw} ${bh}`);
              beat.forEach((seg, k) => seg.setAttribute('d', beatPath(BEAT[k].pts, bw, bh)));
            }
            beat.forEach((seg, k) => {
              const [a, b] = BEAT[k].span;
              seg.style.strokeDashoffset = String(1 - Math.max(0, Math.min(1, (shown - a) / (b - a))));
            });
          };
          gsap.set(disc, { opacity: 1 });
          draw();
          tl.to(p, { t: 1, duration: 2.1, ease: 'power1.inOut', onUpdate: draw })
            .set(disc, { opacity: 0 })
            .to(q('.fx-beat'), { opacity: 0, duration: 0.6, ease: 'power2.out' }, '+=0.15');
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
            .to(q('.fx-crack'), { opacity: 0, duration: 0.45, ease: 'power2.out' }, '<0.15')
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
          // Orders land on three conveyor belts; each belt is its own worker thread and ships at its own pace.
          const belts = q('.fx-belt');
          const boxes = q('.fx-box');
          gsap.set(boxes, { y: -60, opacity: 0, rotation: () => gsap.utils.random(-8, 8) });
          gsap.set(q('.fx-scanbeam'), { opacity: 0 });
          tl.to(boxes, { y: 0, opacity: 1, rotation: 0, duration: 0.45, ease: 'bounce.out', stagger: { each: 0.06, from: 'random' } })
            .to(q('.fx-rollers'), { backgroundPositionX: '+=120px', duration: 2.4, ease: 'none' }, 0)
            .to(q('.fx-scanbeam'), { opacity: 1, duration: 0.12, yoyo: true, repeat: 3 }, 0.55)
            .to(q('.fx-tick'), { opacity: 1, scale: 1, duration: 0.25, stagger: 0.12, ease: 'back.out(3)' }, 0.75);
          belts.forEach((belt, i) => {
            tl.to(belt, { xPercent: 105, duration: gsap.utils.random(0.8, 1.3), ease: 'power2.in' }, 1.15 + i * gsap.utils.random(0.05, 0.3));
          });
          break;
        }
        case 'mood': {
          // A lit mood grid: tiles glow in, a playhead wanders the square, the equaliser bounces, tiles flip away.
          const tiles = q('.fx-tile');
          const dot = q('.fx-playhead');
          gsap.set(tiles, { scale: 0, opacity: 0 });
          gsap.set(dot, { left: '20%', top: '70%', scale: 0 });
          gsap.set(q('.fx-eq i'), { scaleY: 0.15 });
          tl.to(tiles, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)', stagger: { each: 0.03, from: 'center', grid: [MOOD.n, MOOD.n] } })
            .to(q('.fx-eq i'), { scaleY: () => gsap.utils.random(0.3, 1), duration: 0.18, repeat: 7, yoyo: true, repeatRefresh: true, ease: 'sine.inOut', stagger: 0.02 }, 0.2)
            .to(dot, { scale: 1, duration: 0.25, ease: 'back.out(3)' }, 0.45)
            .to(dot, { keyframes: [{ left: '35%', top: '40%' }, { left: '62%', top: '30%' }, { left: '78%', top: '62%' }], duration: 1.2, ease: 'sine.inOut' }, 0.6)
            .to(tiles, { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1, stagger: { each: 0.025, from: 'start', grid: [MOOD.n, MOOD.n], axis: 'x' } }, 0.6)
            .to(tiles, { rotateY: 90, opacity: 0, duration: 0.45, ease: 'power2.in', stagger: { each: 0.035, from: MOOD.n * (MOOD.n - 2) + (MOOD.n - 2), grid: [MOOD.n, MOOD.n] } }, 1.85)
            .to([dot, q('.fx-eq'), q('.fx-moodground')], { opacity: 0, duration: 0.4 }, 2.2);
          break;
        }
        case 'curtain': {
          // Marquee bulbs chase round the frame, fireworks go up, the tent curtains open.
          const bulbs = q('.fx-bulb');
          gsap.set(bulbs, { opacity: 0.25 });
          gsap.set(q('.fx-spark'), { x: 0, y: 0, opacity: 0, scale: 0.4 });
          tl.to(bulbs, { opacity: 1, duration: 0.08, stagger: { each: 0.025, repeat: 1, yoyo: true } })
            .to(bulbs, { opacity: 1, duration: 0.2 })
            .to(q('.fx-firework'), { opacity: 1, duration: 0.01, stagger: 0.25 }, 0.5)
            .to(q('.fx-spark'), {
              x: (i: number) => Math.cos(((i % SPARKS) / SPARKS) * Math.PI * 2) * 95,
              y: (i: number) => Math.sin(((i % SPARKS) / SPARKS) * Math.PI * 2) * 95 + 10,
              opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out',
              stagger: (i: number) => Math.floor(i / SPARKS) * 0.25,
            }, 0.5)
            .to(q('.fx-spark'), { opacity: 0, y: '+=18', duration: 0.5, ease: 'power1.in', stagger: (i: number) => Math.floor(i / SPARKS) * 0.25 }, 1.05)
            .to(q('.fx-curtain--l'), { xPercent: -100, skewY: 4, duration: 1.3, ease: 'power3.inOut' }, 1.0)
            .to(q('.fx-curtain--r'), { xPercent: 100, skewY: -4, duration: 1.3, ease: 'power3.inOut' }, '<')
            .to(q('.fx-valance'), { yPercent: -100, duration: 0.6, ease: 'power2.in' }, '-=0.45')
            .to(bulbs, { opacity: 0, duration: 0.5, stagger: { each: 0.01, from: 'random' } }, '-=0.3');
          break;
        }
        case 'shader': {
          // This site builds itself: code types out, the build runs, the editor opens onto the page.
          const lines = q('.fx-code li');
          gsap.set(lines, { clipPath: 'inset(0 100% 0 0)' });
          gsap.set(q('.fx-build'), { opacity: 0, y: 8 });
          gsap.set(q('.fx-bar i'), { scaleX: 0 });
          tl.to(lines, { clipPath: 'inset(0 0% 0 0)', duration: 0.22, ease: 'steps(12)', stagger: 0.13 })
            .to(q('.fx-build'), { opacity: 1, y: 0, duration: 0.25 })
            .to(q('.fx-bar i'), { scaleX: 1, duration: 0.6, ease: 'power1.inOut' })
            .to(q('.fx-done'), { opacity: 1, duration: 0.15 })
            .to(q('.fx-editor__top'), { yPercent: -101, duration: 0.8, ease: 'power3.inOut' }, '+=0.2')
            .to(q('.fx-editor__bottom'), { yPercent: 101, duration: 0.8, ease: 'power3.inOut' }, '<')
            .fromTo(img, { scale: 1.06 }, { scale: 1, duration: 1, ease: 'power3.out' }, '<');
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
          <svg className="fx-beat">
            {BEAT.map((b) => (
              <path key={b.cls} className={b.cls} d={beatPath(b.pts, 100, 40)} pathLength={1} />
            ))}
          </svg>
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
        <div className="fx-layer fx-layer--warehouse" aria-hidden="true">
          <span className="fx-scanbeam" />
          {ORDERS.map((row, r) => (
            <div key={r} className="fx-belt">
              <span className="fx-rollers" />
              {row.map((o) => (
                <span key={o} className="fx-box">
                  <span className="fx-box__tape" />
                  <span className="fx-box__label">
                    <b>{o}</b>
                    <span className="fx-barcode" />
                  </span>
                  <span className="fx-tick">✓</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    case 'mood':
      return (
        <div className="fx-layer" aria-hidden="true">
          <span className="fx-moodground" />
          <div className="fx-tiles" style={{ ['--n' as string]: MOOD.n }}>
            {Array.from({ length: MOOD.n * MOOD.n }, (_, i) => {
              const u = (i % MOOD.n) / (MOOD.n - 1);
              const v = Math.floor(i / MOOD.n) / (MOOD.n - 1);
              return <span key={i} className="fx-tile" style={{ background: moodColour(u, v) }} />;
            })}
          </div>
          <span className="fx-playhead" />
          <div className="fx-eq">
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} style={{ background: moodColour(i / 23, 0.5) }} />
            ))}
          </div>
        </div>
      );
    case 'curtain':
      return (
        <div className="fx-layer" aria-hidden="true">
          <span className="fx-curtain fx-curtain--l" />
          <span className="fx-curtain fx-curtain--r" />
          <span className="fx-valance" />
          {FIREWORKS.map((f, k) => (
            <span key={k} className="fx-firework" style={{ left: `${f.x}%`, top: `${f.y}%`, color: f.c }}>
              {Array.from({ length: SPARKS }, (_, i) => (
                <i key={i} className="fx-spark" />
              ))}
            </span>
          ))}
          {BULBS.map((b, i) => (
            <span key={i} className="fx-bulb" style={{ left: `${b.x}%`, top: `${b.y}%` }} />
          ))}
        </div>
      );
    case 'shader':
      return (
        <div className="fx-layer" aria-hidden="true">
          {(['top', 'bottom'] as const).map((half) => (
            <div key={half} className={`fx-editor fx-editor__${half}`}>
              <div className="fx-editor__in">
                <div className="fx-editor__bar">
                  <i /><i /><i />
                  <span>app/page.tsx</span>
                </div>
                <ol className="fx-code">
                  {CODE.map((line, n) => (
                    <li key={n}>
                      {line.map(([c, t], j) => (
                        <span key={j} className={`c-${c}`}>{t}</span>
                      ))}
                    </li>
                  ))}
                </ol>
                <div className="fx-build">
                  <span>$ next build</span>
                  <span className="fx-bar"><i /></span>
                  <span className="fx-done">✓ Compiled 15 pages</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
  }
}
