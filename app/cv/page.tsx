import type { Metadata } from 'next';
import Link from 'next/link';
import { getProjects } from '@/lib/projects';
import { education, experience, languages, site, skills } from '@/lib/site';
import { DownloadIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'CV',
  description: `CV of ${site.name}, ${site.title}: agentic AI, C++, Python and Java projects, and five years of IT support.`,
  alternates: { canonical: '/cv/' },
};

export default function CvPage() {
  const projects = getProjects().filter((p) => p.slug !== 'portfolio-website');
  return (
    <section className="cv">
      <div className="wrap cv__sheet">
        <header className="cv__head">
          <div>
            <h1>{site.name}</h1>
            <p className="cv__role">{site.title} · Agentic AI systems · {site.location}</p>
          </div>
          <div className="cv__actions">
            <a href={site.cv} className="btn btn--primary btn--small" download>
              <DownloadIcon /> PDF
            </a>
            <Link href="/" className="btn btn--ghost btn--small">Portfolio</Link>
          </div>
        </header>
        <p className="cv__contact">
          <a href={`mailto:${site.email}`}>{site.email}</a> · <a href={site.github}>github.com/{site.githubHandle}</a> ·{' '}
          <a href={site.linkedin}>linkedin.com/in/jawadkachbal</a> · <a href={site.url}>jawadkachbal.com</a>
        </p>

        <div className="cv__cols">
          <div>
            <h2>Projects</h2>
            {projects.map((p) => (
              <div className="cv__item" key={p.slug}>
                <h3>
                  <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
                </h3>
                <p className="cv__meta">{p.meta}</p>
                <p>{p.summary}</p>
              </div>
            ))}
            <h2>Experience</h2>
            {experience.map((e) => (
              <div className="cv__item" key={e.role}>
                <h3>{e.role}</h3>
                <p className="cv__meta">{e.org} · {e.time}</p>
                <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            ))}
          </div>
          <div>
            <h2>Education</h2>
            {education.map((e) => (
              <div className="cv__item" key={e.degree}>
                <h3>{e.degree}</h3>
                <p className="cv__meta">{e.org} · {e.time}</p>
                <p>{e.note}</p>
              </div>
            ))}
            <h2>Skills</h2>
            {skills.map((g) => (
              <div className="cv__item" key={g.group}>
                <h3>{g.group}</h3>
                <p>{g.items.join(' · ')}</p>
              </div>
            ))}
            <h2>Languages</h2>
            <p>{languages.join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
