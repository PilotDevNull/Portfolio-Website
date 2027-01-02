import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { ArrowIcon, GitHubIcon } from './Icons';
import Reveal from './Reveal';

/** One featured project on the home page: big artwork on one side, the story and three numbers on the other. */
export default function FeatureRow({ project, index, flip }: { project: Project; index: number; flip?: boolean }) {
  const repo = project.links.find((l) => l.href.includes('github.com'));
  const site = project.links.find((l) => !l.href.includes('github.com'));
  return (
    <article className={`feat${flip ? ' feat--flip' : ''}`} style={{ ['--accent-p' as string]: project.accent }}>
      <Link href={`/projects/${project.slug}/`} className="feat__media" aria-label={`${project.title} case study`}>
        <Reveal kind={project.reveal}>
        <img
          src={`/images/projects/${project.slug}.webp`}
          srcSet={`/images/projects/${project.slug}-sm.webp 800w, /images/projects/${project.slug}.webp 1600w`}
          sizes="(min-width: 1024px) 55vw, 100vw"
          alt={`${project.title} cover`}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
        />
        </Reveal>
      </Link>
      <div className="feat__body">
        <p className="eyebrow" data-reveal>
          {String(index).padStart(2, '0')} · {project.meta.split(' · ')[0]}
        </p>
        <h3 className="feat__title" data-reveal>{project.title}</h3>
        <p className="feat__sub" data-reveal>{project.summary}</p>
        {project.role ? <p className="feat__role" data-reveal>{project.role}</p> : null}
        {project.stats?.length ? (
          <dl className="feat__stats" data-reveal-group>
            {project.stats.map((s) => {
              const m = s.value.match(/[\d.,]+/);
              const num = m ? m[0] : '';
              const pre = m ? s.value.slice(0, m.index) : s.value;
              const post = m ? s.value.slice((m.index ?? 0) + num.length) : '';
              return (
                <div key={s.label}>
                  <dt>
                    {pre}
                    {num ? <span data-count={num}>{num}</span> : null}
                    {post}
                  </dt>
                  <dd>{s.label}</dd>
                </div>
              );
            })}
          </dl>
        ) : null}
        <ul className="tags" data-reveal>
          {project.tech.slice(0, 5).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="feat__actions" data-reveal>
          <Link href={`/projects/${project.slug}/`} className="btn btn--primary">
            Read the case study <ArrowIcon />
          </Link>
          {repo ? (
            <a href={repo.href} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <GitHubIcon /> Code
            </a>
          ) : site ? (
            <a href={site.href} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              {site.label}
            </a>
          ) : null}
          {!repo && project.private ? <span className="private-note">Private repository · demo on request</span> : null}
        </div>
      </div>
    </article>
  );
}
