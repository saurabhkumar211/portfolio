import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { certifications, education, experience } from '../profile';
import { EntryDetails } from './PortfolioSections';

const milestones = [
  ...experience.map(item => ({ ...item, category: 'Work' })),
  ...education.map(item => ({ ...item, category: 'Learning' })),
  ...certifications.map(item => ({ ...item, category: 'Learning' })),
].sort((a, b) => b.start.localeCompare(a.start));

function Milestone({ item }) {
  const id = useId();
  const [preview, setPreview] = useState(false);
  const [pinned, setPinned] = useState(false);
  const hoverTimer = useRef(null);
  const expanded = preview || pinned;

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  function previewOnHover(event) {
    if (event.pointerType !== 'mouse' || expanded) return;
    // Let the pointer pass over other rows without opening them.
    hoverTimer.current = setTimeout(() => setPreview(true), 180);
  }

  function endPreview() {
    clearTimeout(hoverTimer.current);
    setPreview(false);
  }

  function toggle() {
    endPreview();
    setPinned(!pinned);
  }

  function handleEscape(event) {
    if (event.key !== 'Escape' || event.target.closest('dialog')) return;
    event.currentTarget.querySelector('button').focus();
    endPreview();
    setPinned(false);
  }

  return (
    <li
      className="milestone"
      onPointerLeave={event => {
        if (event.pointerType === 'mouse' && !event.currentTarget.matches(':focus-within')) endPreview();
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) endPreview();
      }}
      onKeyDown={handleEscape}
    >
      <h3>
        <button
          type="button"
          className="milestone-heading"
          aria-expanded={expanded}
          aria-controls={id}
          onPointerEnter={previewOnHover}
          onFocus={event => {
            if (event.target.matches(':focus-visible')) setPreview(true);
          }}
          onClick={toggle}
        >
          <span className="milestone-date">{item.date}</span>
          <span className="milestone-copy">
            <span className="milestone-title">{item.title}</span>
            {item.organization && <span className="organization">{item.organization}</span>}
            <span className="milestone-highlight">{item.highlight}</span>
          </span>
          <span className="milestone-toggle" aria-hidden="true">{pinned ? '−' : '+'}</span>
        </button>
      </h3>
      <div id={id} className="milestone-details" hidden={!expanded}>
        {item.location && <p className="milestone-meta">{item.location}{item.result && ` · ${item.result}`}</p>}
        <EntryDetails item={item} />
        {item.url && (
          <p className="credential">
            ID {item.id}
            <a className="text-link" href={item.url}>{item.linkLabel} ↗</a>
          </p>
        )}
      </div>
    </li>
  );
}

export default function Timeline() {
  const [filter, setFilter] = useState('All');
  const visible = milestones.filter(item => filter === 'All' || item.category === filter);

  return (
    <section className="timeline panel" id="experience" aria-labelledby="timeline-title">
      <div className="timeline-header">
        <div>
          <h2 id="timeline-title">Work &amp; learning timeline</h2>
          <p className="timeline-hint">
            <span className="pointer-hint">Hover to preview. Click to keep details open.</span>
            <span className="touch-hint">Tap a heading to see details.</span>
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter timeline">
          {['All', 'Work', 'Learning'].map(category => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <ol className="milestones">
        {visible.map(item => <Milestone key={item.title} item={item} />)}
      </ol>
      <Link to="/experience" className="text-link">View full experience <span aria-hidden="true">→</span></Link>
    </section>
  );
}
