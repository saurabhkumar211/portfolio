import { useState } from 'react';
import { Link } from 'react-router-dom';
import { notesForSkill } from '../skillNotes';
import SkillNoteDialog from './SkillNoteDialog';
import {
  achievements, certifications, education, experience, profile, projects, securityWork, skills,
} from '../profile';

export function Section({ id, title, link, children }) {
  return (
    <section id={id} className="panel section-panel" aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <h2 id={`${id}-title`}>{title}</h2>
        {link && <Link className="text-link" to={link.path}>{link.label}</Link>}
      </div>
      {children}
    </section>
  );
}

function Entry({ title, organization, date, children }) {
  return (
    <article className="entry">
      <div className="entry-heading">
        <div>
          <h3>{title}</h3>
          {organization && <p className="organization">{organization}</p>}
        </div>
        {date && <p className="entry-date">{date}</p>}
      </div>
      {children}
    </article>
  );
}

function Tags({ items, group, preview = false }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <ul className="tags skill-items" aria-label={group ?? 'Tools and skills'}>
        {items.map((skill, index) => {
          const notes = notesForSkill(skill);
          if (preview && index >= 4 && !notes.length) return null;
          if (!group && !notes.length) return <li key={skill}>{skill}</li>;
          return (
            <li key={skill}>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSelected({ skill, notes })}
              >
                {skill}
                {notes.length > 0 && (
                  <span className="skill-count">
                    {notes.length} {notes.length === 1 ? 'note' : 'notes'}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {selected && <SkillNoteDialog {...selected} onClose={() => setSelected(null)} />}
    </>
  );
}

export function EntryDetails({ item }) {
  return (
    <>
      <p>{item.summary}</p>
      {item.details && (
        <ul className="detail-list">
          {item.details.map(detail => <li key={detail}>{detail}</li>)}
        </ul>
      )}
      {item.tools && <Tags items={item.tools} />}
    </>
  );
}

export function ExperienceList() {
  return (
    <div className="entries">
      {experience.map((item) => (
        <Entry key={item.title} title={item.title} organization={item.organization} date={item.date}>
          <p className="entry-location">{item.location}</p>
          <EntryDetails item={item} />
        </Entry>
      ))}
    </div>
  );
}

export function EducationList() {
  return (
    <div className="entries">
      {education.map((item) => (
        <Entry key={item.title} title={item.title} organization={item.organization} date={item.date}>
          <p className="entry-location">{item.location} · {item.result}</p>
          <EntryDetails item={item} />
        </Entry>
      ))}
    </div>
  );
}

export function ProjectList({ full = false }) {
  const items = full ? projects : projects.slice(0, 2);
  return <ProjectEntries items={items} />;
}

export function SecurityWorkList() {
  return <ProjectEntries items={securityWork} />;
}

function ProjectEntries({ items }) {
  return (
    <div className="entries">
      {items.map((item) => (
        <Entry key={item.title} title={item.title} date={item.date}>
          <p>{item.summary}</p>
          <Tags items={item.tools} />
          {item.url && <a className="text-link entry-link" href={item.url} aria-label={`View ${item.title} on GitHub`}>View on GitHub <span aria-hidden="true">↗</span></a>}
        </Entry>
      ))}
    </div>
  );
}

export function SkillsList({ preview = false }) {
  return (
    <div className="entries">
      {skills.map((group) => (
        <Entry key={group.title} title={group.title}>
          <Tags items={group.items} group={group.title} preview={preview} />
        </Entry>
      ))}
    </div>
  );
}

export function CertificationList({ full = false }) {
  return (
    <div className="entries">
      {certifications.map((item) => (
        <Entry key={item.title} title={item.title} organization={item.organization}>
          <p className="entry-location">{item.date}{full && ` · ID ${item.id}`}</p>
          {full && <p>{item.summary}</p>}
          <a className="text-link entry-link" href={item.url} aria-label={`${item.linkLabel} for ${item.title}`}>
            {item.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </Entry>
      ))}
    </div>
  );
}

export function AchievementList({ full = false }) {
  return (
    <div className="entries">
      {achievements.map((item) => (
        <Entry key={item.title} title={item.title} date={item.date}>
          {full && <p>{item.summary}</p>}
          <a className="text-link entry-link" href={item.url} aria-label={`View announcement for ${item.title}`}>
            View announcement <span aria-hidden="true">↗</span>
          </a>
        </Entry>
      ))}
    </div>
  );
}

export function ContactLinks() {
  return (
    <dl className="contact-list">
      <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
      <div><dt>Phone</dt><dd><a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a></dd></div>
      <div><dt>Profiles</dt><dd><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></dd></div>
    </dl>
  );
}
