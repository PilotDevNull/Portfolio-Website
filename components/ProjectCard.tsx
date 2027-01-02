'use client';

import Link from 'next/link';
import type { PointerEvent } from 'react';
import Reveal, { type RevealKind } from './Reveal';

type Props = { slug: string; title: string; summary: string; meta: string; tech: string[]; accent: string; index: number; reveal?: RevealKind };

export default function ProjectCard({ slug, title, summary, meta, tech, accent, index, reveal }: Props) {
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - b.top}px`);
  };
  return (
    <Link href={`/projects/${slug}/`} className="card" style={{ ['--accent-p' as string]: accent }} onPointerMove={onMove}>
      <div className="card__media">
        <Reveal kind={reveal}>
        <img
          src={`/images/projects/${slug}-sm.webp`}
          srcSet={`/images/projects/${slug}-sm.webp 800w, /images/projects/${slug}.webp 1600w`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={`${title} cover art`}
          loading="lazy"
          decoding="async"
          width={800}
          height={500}
        />
        </Reveal>
      </div>
      <div className="card__body">
        <span className="card__num">{String(index).padStart(2, '0')}</span>
        <h3 className="card__title">{title}</h3>
        <p className="card__meta">{meta.split(' · ')[0]}</p>
        <p className="card__text">{summary}</p>
        <ul className="tags">
          {tech.slice(0, 3).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <span className="card__more" aria-hidden="true">Read the case study →</span>
      </div>
    </Link>
  );
}
