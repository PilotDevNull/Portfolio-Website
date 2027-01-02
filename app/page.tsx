import Link from 'next/link';
import HeroShader from '@/components/HeroShader';
import HeroIntro, { Words } from '@/components/HeroIntro';
import FeatureRow from '@/components/FeatureRow';
import ProjectCard from '@/components/ProjectCard';
import Contact from '@/components/Contact';
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { getProjects } from '@/lib/projects';
import { about, education, experience, site, skills } from '@/lib/site';

export default function Home() {
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const marquee = skills.flatMap((s) => s.items);

  return (
    <>
      {/* ——— Hero ——— */}
      <section className="hero" id="top">
        <div className="hero__ground" aria-hidden="true" />
        <HeroShader />
        <div className="wrap">
          <HeroIntro>
            <p className="eyebrow" data-enter>
              <span className="pulse" aria-hidden="true" /> {site.title} · {site.location}
            </p>
            <h1 className="hero__title">
              <Words text="I build software that holds up in the real world." accent={['real', 'world']} />
            </h1>
            <p className="hero__lead" data-enter>
              Computer Science graduate from UKZN. I build full-stack systems, native desktop apps and AI agents,
              from the architecture down to the last pixel.
            </p>
            <div className="hero__actions" data-enter>
              <a href="#work" className="btn btn--primary">
                See my work <ArrowIcon />
              </a>
              <a href={site.cv} className="btn btn--ghost" download>
                <DownloadIcon /> Download CV
              </a>
            </div>
            <ul className="hero__facts">
              <li data-pop>
                <strong>Python · C++ · TypeScript</strong> full-stack, native and AI
              </li>
              <li data-pop>
                <strong>5+ years</strong> in IT support and client work
              </li>
              <li data-pop className="hero__socials">
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><GitHubIcon /></a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /></a>
              </li>
            </ul>
          </HeroIntro>
        </div>
        <a href="#work" className="scroll-cue" aria-label="Scroll to featured work">
          <span />
        </a>
      </section>

      {/* ——— Selected work ——— */}
      <section className="section feature" id="work">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Selected work</p>
          <h2 className="h2" data-reveal>
            Three kinds of engineering. <span className="muted">A shop&apos;s back office, a desktop app and an AI agent.</span>
          </h2>
          <div className="feats">
            {featured.map((p, i) => (
              <FeatureRow key={p.slug} project={p} index={i + 1} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ——— More work ——— */}
      <section className="section" id="projects">
        <div className="wrap">
          <p className="eyebrow" data-reveal>More work</p>
          <h2 className="h2" data-reveal>
            Games, models and systems <span className="muted">built to be measured.</span>
          </h2>
          <div className="grid" data-reveal-group>
            {rest.map((p, i) => (
              <ProjectCard key={p.slug} index={i + featured.length + 1} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* ——— About ——— */}
      <section className="section about" id="about">
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...marquee, ...marquee].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>
        <div className="wrap about__grid">
          <div className="about__side" data-reveal>
            <div className="portrait">
              <img src="/images/jawad.webp" alt="Portrait of Jawad Kachbal" width={331} height={331} loading="lazy" />
            </div>
          </div>
          <div>
            <p className="eyebrow" data-reveal>About</p>
            <h2 className="h2" data-reveal>
              Hi, I&apos;m Jawad. <span className="muted">I like knowing how things work under the hood.</span>
            </h2>
            {about.map((para, i) => (
              <p className="body" key={i} data-reveal>
                {para}
              </p>
            ))}
            <div className="skills" data-reveal-group>
              {skills.map((g) => (
                <div className="skills__group" key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="tags">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——— Experience ——— */}
      <section className="section" id="experience">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Experience & education</p>
          <h2 className="h2" data-reveal>
            Five years fixing real machines <span className="muted">for real clients.</span>
          </h2>
          <div className="timeline-grid">
            <ol className="timeline" data-reveal-group>
              {experience.map((e) => (
                <li key={e.role}>
                  <span className="timeline__time">{e.time}</span>
                  <h3>{e.role}</h3>
                  <p className="timeline__org">{e.org}</p>
                  <ul>
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <ol className="timeline" data-reveal-group>
              {education.map((e) => (
                <li key={e.degree}>
                  <span className="timeline__time">{e.time}</span>
                  <h3>{e.degree}</h3>
                  <p className="timeline__org">{e.org}</p>
                  <p className="timeline__note">{e.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
