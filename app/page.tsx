import Link from 'next/link';
import HeroShader from '@/components/HeroShader';
import HeroIntro, { Words } from '@/components/HeroIntro';
import AgentPipeline from '@/components/AgentPipeline';
import ProjectCard from '@/components/ProjectCard';
import Contact from '@/components/Contact';
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { getProjects } from '@/lib/projects';
import { about, education, experience, site, skills } from '@/lib/site';

const reportUrl =
  'https://github.com/PilotDevNull/Confident-Agent-COMP301-Project/blob/main/COMP301%20Project%20Final%20Submission/Final%20Report%20and%20Documentation/Final%20Report/COMP301%20The%20Skeptics%20Final%20Report.pdf';

export default function Home() {
  const projects = getProjects();
  const rest = projects.filter((p) => p.slug !== 'confident-agent');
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
              <Words text="I build AI agents that know when not to be trusted." accent={['trusted']} />
            </h1>
            <p className="hero__lead" data-enter>
              Computer Science graduate from UKZN. I design agentic AI systems, the checks that run inside them,
              and the benchmarks that prove they work.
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
                <strong>55% → 2.3%</strong> hallucinated API code reaching the user, in Confident Agent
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

      {/* ——— Featured: Confident Agent ——— */}
      <section className="section feature" id="work">
        <div className="wrap">
          <div className="feature__head">
            <p className="eyebrow" data-reveal>Featured project · COMP301 · Group leader</p>
            <h2 className="h2" data-reveal>
              Confident Agent <span className="muted">stops hallucinated API calls before they ship.</span>
            </h2>
            <p className="lead" data-reveal>
              Language models write plausible code against APIs that don&apos;t exist, at versions that were retired.
              I led a team of five and owned the architecture: a local model, a verifier it calls inside its own loop,
              and a policy that decides whether the code is safe to hand over.
            </p>
          </div>

          <div className="stats" data-reveal-group>
            <div className="stat stat--big">
              <span className="stat__label">Hallucinated code reaching the user</span>
              <span className="stat__value">
                <s>55.2%</s> <span data-count="2.3" data-from="55.2">2.3</span>%
              </span>
              <span className="stat__note">worst case across three quantizations, down from 50.8–55.2% to 1.6–2.3%</span>
            </div>
            <div className="stat">
              <span className="stat__label">Correct code delivered</span>
              <span className="stat__value"><span data-count="51.5">51.5</span>%</span>
              <span className="stat__note">up from 24.9–36.9%</span>
            </div>
            <div className="stat">
              <span className="stat__label">Benchmark tasks</span>
              <span className="stat__value"><span data-count="1000">1,000</span></span>
              <span className="stat__note">scored by an independent sandboxed evaluator</span>
            </div>
            <div className="stat">
              <span className="stat__label">Paired runs</span>
              <span className="stat__value"><span data-count="2970">2,970</span></span>
              <span className="stat__note">baseline vs agent, pre-registered analysis</span>
            </div>
          </div>

          <div data-reveal>
            <AgentPipeline />
          </div>

          <div className="feature__actions" data-reveal>
            <Link href="/projects/confident-agent/" className="btn btn--primary">
              Read the case study <ArrowIcon />
            </Link>
            <a href={reportUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              Open the final report
            </a>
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
              <ProjectCard key={p.slug} index={i + 2} {...p} />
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
