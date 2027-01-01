import { site } from '@/lib/site';
import { GitHubIcon, LinkedInIcon, MailIcon, ArrowIcon } from './Icons';

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal>Contact</p>
        <h2 className="contact__title" data-reveal>
          Hiring a graduate engineer for 2027? <span className="muted">Let&apos;s talk.</span>
        </h2>
        <div className="contact__row" data-reveal>
          <a className="btn btn--primary btn--big" href={`mailto:${site.email}`}>
            <MailIcon /> {site.email}
          </a>
          <div className="socials">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <GitHubIcon />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <LinkedInIcon />
            </a>
            <a href={site.cv} download aria-label="Download CV as PDF" className="socials__cv">
              CV <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.location}</span>
          <a href="https://github.com/PilotDevNull/Portfolio-Website" target="_blank" rel="noopener noreferrer">
            Source on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
