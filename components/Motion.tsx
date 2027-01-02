'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide motion: Lenis smooth scrolling driven by GSAP's ticker, and
 * scroll-triggered pop-ins for anything marked data-reveal.
 * Everything is skipped when the visitor prefers reduced motion.
 */
export default function Motion() {
  const pathname = usePathname();

  // Smooth scroll, once for the whole app.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchor links scroll smoothly too.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const id = url.hash;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -72 });
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Reveals, re-run on every route change.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    lenis?.scrollTo(0, { immediate: true });

    const ctx = gsap.context(() => {
      const single = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      const groups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]');
      if (reduce) {
        gsap.set([...single, ...groups.flatMap((g) => Array.from(g.children))], { clearProps: 'all', opacity: 1 });
        return;
      }
      single.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 48, opacity: 0, scale: 0.98 },
          {
            y: 0, opacity: 1, scale: 1, duration: 1, ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });
      groups.forEach((group) => {
        gsap.fromTo(
          group.children,
          { y: 56, opacity: 0, scale: 0.96 },
          {
            y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.4)', stagger: 0.09,
            scrollTrigger: { trigger: group, start: 'top 85%', once: true },
          },
        );
      });
      // Count-ups
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const raw = el.dataset.count!.replace(/,/g, '');
        const to = parseFloat(raw);
        const decimals = (raw.split('.')[1] || '').length;
        const obj = { v: parseFloat(el.dataset.from || '0') };
        gsap.to(obj, {
          v: to, duration: 1.8, ease: 'power3.out',
          onUpdate: () => { el.textContent = obj.v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: el.dataset.count!.includes(',') || to >= 10000 }); },
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
    });
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { clearTimeout(refresh); ctx.revert(); };
  }, [pathname]);

  return null;
}
