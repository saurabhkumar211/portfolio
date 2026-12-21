import { useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Hero from './components/Hero';
import Programming from './components/Programming';
import Pentesting from './components/Pentesting';
import Writeups from './components/Writeups';
import Timeline from './components/Timeline';
import {
  AchievementList, CertificationList, ContactLinks, EducationList, ExperienceList, ProjectList,
  Section, SecurityWorkList, SkillsList,
} from './components/PortfolioSections';
import PageLayout from './pages/PageLayout';
import { profile, siteBase } from './profile';

function HomePage() {
  return (
    <>
      <Hero />
      <Programming />
      <Pentesting />
      <Writeups />
      <Timeline />
      <Section id="about" title="Education" link={{ path: '/about', label: 'About me' }}>
        <EducationList />
      </Section>
      <div className="portfolio-grid">
        <div className="section-stack">
          <Section id="projects" title="Selected projects" link={{ path: '/projects', label: 'All projects' }}>
            <ProjectList />
          </Section>
          <Section id="achievements" title="Competition highlights">
            <AchievementList />
          </Section>
        </div>
        <div className="section-stack">
          <Section id="skills" title="Skills" link={{ path: '/skills', label: 'All skills' }}>
            <SkillsList preview />
          </Section>
          <Section id="certifications" title="Certifications" link={{ path: '/certifications', label: 'Details' }}>
            <CertificationList />
          </Section>
          <Section id="contact" title="Contact">
            <ContactLinks />
          </Section>
        </div>
      </div>
    </>
  );
}

function DetailPage({ title, description, children }) {
  return (
    <div className="detail-page">
      <header className="detail-header">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </header>
      <div className="section-stack">{children}</div>
    </div>
  );
}

function AboutPage() {
  return (
    <DetailPage title="About">
      <section className="panel section-panel about-copy" aria-label="Biography">
        <p>
          I’m Saurabh Kumar, an application security professional based in India. As an independent
          researcher, I’ve completed 80+ PortSwigger Web Security Academy labs across nine
          vulnerability classes. I use these cases to explain what to look for during code reviews.
        </p>
        <p>
          At ThreatGuard Security Solutions, I assessed web applications, APIs, mobile applications,
          and network infrastructure. At Shieldient India, I helped prioritize and validate remediation.
          At Saptang Labs, I automated parts of threat intelligence collection and reported findings
          to internal security teams.
        </p>
      </section>
      <Link className="text-link" to="/experience">View my full experience</Link>
      <Section id="contact" title="Contact">
        <ContactLinks />
      </Section>
      <Section id="education" title="Education"><EducationList /></Section>
      <Section id="achievements" title="Competition highlights"><AchievementList full /></Section>
    </DetailPage>
  );
}

const experienceSections = [
  { id: 'work', title: 'Work experience', content: <ExperienceList /> },
  { id: 'skills', title: 'Skills', content: <SkillsList /> },
  { id: 'education', title: 'Education', content: <EducationList /> },
  { id: 'certifications', title: 'Certifications', content: <CertificationList full /> },
  { id: 'achievements', title: 'Competition highlights', content: <AchievementList full /> },
  { id: 'projects', title: 'Projects', content: <ProjectList full /> },
];

function ExperiencePage() {
  const [filter, setFilter] = useState('all');
  const filters = [{ id: 'all', title: 'All' }, ...experienceSections];
  const sections = filter === 'all' ? experienceSections : experienceSections.filter((section) => section.id === filter);

  return (
    <DetailPage title="Experience">
      <Link className="text-link" to="/#experience">View work and learning timeline →</Link>
      <div className="filters" role="group" aria-label="Filter experience">
        {filters.map(({ id, title }) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{title}</button>
        ))}
      </div>
      {sections.map(({ id, title, content }) => (
        <Section key={id} id={id} title={title}>{content}</Section>
      ))}
    </DetailPage>
  );
}

function ProjectsPage() {
  return (
    <DetailPage title="Projects">
      <Section id="security-work" title="Security engagement highlights"><SecurityWorkList /></Section>
      <Section id="open-source" title="GitHub projects"><ProjectList full /></Section>
    </DetailPage>
  );
}

function ContactPage() {
  return (
    <DetailPage title="Contact" description="Email or LinkedIn is the best way to reach me about cybersecurity roles and collaborations.">
      <section className="panel section-panel" aria-label="Contact details">
        <ContactLinks />
        <a className="button button-primary contact-resume" href={profile.resume} download>Download résumé</a>
      </section>
    </DetailPage>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={`${siteBase}/`}>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="skills" element={<DetailPage title="Technical skills"><div className="panel section-panel"><SkillsList /></div></DetailPage>} />
          <Route path="certifications" element={<DetailPage title="Certifications"><div className="panel section-panel"><CertificationList full /></div></DetailPage>} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<DetailPage title="Page not found"><Link to="/" className="text-link">Back to the portfolio</Link></DetailPage>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
