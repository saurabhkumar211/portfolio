import { Link } from 'react-router-dom';
import { certifications, profile } from '../profile';
import { ContactLinks } from './PortfolioSections';

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="availability">Open to associate AppSec and VAPT roles</p>
        <h1 id="home-title">{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">
          I review code and assess web apps, mobile apps, and APIs.
          I work with engineers to prioritize risks and verify fixes before sign-off.
        </p>
        <div className="actions">
          <Link className="button button-primary" to="/#experience">View timeline <span aria-hidden="true">↓</span></Link>
          <Link className="button button-secondary" to="/contact">Get in touch</Link>
        </div>
        <ContactLinks />
      </div>
      <dl className="highlights">
        <div><dt>Application security &amp; VAPT</dt><dd>1.5+ years</dd></div>
        {certifications.map(cert => (
          <div key={cert.id}>
            <dt>{cert.organization}</dt>
            <dd>
              <a href={cert.url} aria-label={`${cert.title} — ${cert.linkLabel}`}>
                {cert.shortName} <span aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>
        ))}
        <div><dt>Toyota Tsusho Systems CTF</dt><dd>3rd place</dd></div>
      </dl>
    </section>
  );
}
