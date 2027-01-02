import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import Contact from '@/components/Contact';
import AgentPipeline from '@/components/AgentPipeline';
import Reveal from '@/components/Reveal';
import { ArrowIcon, GitHubIcon } from '@/components/Icons';
import { getProject, getProjects } from '@/lib/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: { title: `${p.title}: ${p.subtitle}`, description: p.summary, images: [{ url: `/images/projects/${p.slug}.webp` }] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const all = getProjects();
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];
  const { content } = await compileMDX({ source: project.body, components: { AgentPipeline } });

  return (
    <>
      <article className="project" style={{ ['--accent-p' as string]: project.accent }}>
        <header className="project__hero">
          <div className="wrap">
            <Link href="/#projects" className="back" data-reveal>← All projects</Link>
            <p className="eyebrow" data-reveal>{project.meta}</p>
            <h1 className="project__title" data-reveal>{project.title}</h1>
            <p className="project__subtitle" data-reveal>{project.subtitle}</p>
            {project.role ? <p className="project__role" data-reveal>{project.role}</p> : null}
            <div className="project__actions" data-reveal>
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}`}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                >
                  {l.href.includes('github.com') && i === 0 ? <GitHubIcon /> : null} {l.label}
                </a>
              ))}
              {project.private ? <span className="private-note">Private repository · demo on request</span> : null}
            </div>
          </div>
          <div className="wrap">
            <div className="project__cover">
              <Reveal kind={project.reveal} immediate>
                <img src={`/images/projects/${project.slug}.webp`} alt={`${project.title} cover art`} width={1600} height={1000} />
              </Reveal>
            </div>
          </div>
        </header>

        <div className="wrap project__layout">
          <aside className="project__aside" data-reveal>
            <h2>Built with</h2>
            <ul className="tags tags--stack">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <img
              className="project__art"
              src={`/images/projects/${project.slug}-inside.webp`}
              alt=""
              loading="lazy"
              width={1000}
              height={1250}
            />
          </aside>
          <div className="prose" data-reveal>
            {content}
          </div>
        </div>

        <div className="wrap">
          <Link href={`/projects/${next.slug}/`} className="next" data-reveal>
            <span className="eyebrow">Next project</span>
            <span className="next__title">
              {next.title} <ArrowIcon />
            </span>
          </Link>
        </div>
      </article>
      <Contact />
    </>
  );
}
