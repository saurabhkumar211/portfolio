import { useEffect, useState } from 'react';
import { Section } from './PortfolioSections';
import { MarkdownEntry } from './Writeups';

const syllabi = import.meta.glob('../../content/programming/*.[mM][dD]', {
  query: '?syllabus',
  import: 'default',
  eager: true,
});

const noteFiles = import.meta.glob('../../content/programming/*/*.[mM][dD]', {
  query: '?note',
  import: 'default',
  eager: true,
});

const languageOrder = ['bash.md', 'python.md', 'javascript.md', 'typescript.md', 'go.md', 'rust.md'];

const languages = Object.entries(syllabi).map(([file, syllabus]) => {
  const folder = file.replace(/\.md$/i, '/');
  const notes = Object.entries(noteFiles)
    .filter(([path, note]) => path.startsWith(folder) && note.html.trim())
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([path, note]) => ({ ...note, path }));
  const updatedAt = Math.max(0, ...notes.map(note => note.updatedAt));
  return { ...syllabus, file, notes, updatedAt };
}).sort((a, b) => languageOrder.indexOf(a.file.split('/').pop()) - languageOrder.indexOf(b.file.split('/').pop()));

const week = 7 * 24 * 60 * 60 * 1000;
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
});

function NoteDate({ updatedAt, now }) {
  const recent = now >= updatedAt && now - updatedAt < week;
  return (
    <span className="note-date">
      {recent && <span className="note-live" title="Updated in the past 7 days">Live</span>}
      <time dateTime={new Date(updatedAt).toISOString()}>{dateFormat.format(updatedAt)}</time>
    </span>
  );
}

function LanguageContent({ language, now }) {
  const { title, topics, intro, notes } = language;
  const [showNotes, setShowNotes] = useState(notes.length > 0);
  const viewingNotes = showNotes && notes.length > 0;

  return (
    <>
      <h3>{title} syllabus</h3>
      {notes.length > 0 && (
        <div className="study-options" role="group" aria-label={`${title} material`}>
          <button type="button" aria-pressed={viewingNotes} onClick={() => setShowNotes(true)}>
            Notes &amp; challenges ({notes.length})
          </button>
          <button type="button" aria-pressed={!viewingNotes} onClick={() => setShowNotes(false)}>
            Practice topics ({topics.length})
          </button>
        </div>
      )}
      {viewingNotes ? notes.map(note => (
        <MarkdownEntry
          key={note.path}
          title={<><span>{note.title}</span><NoteDate updatedAt={note.updatedAt} now={now} /></>}
          html={note.html}
        />
      )) : (
        <>
          {intro && <div className="markdown" dangerouslySetInnerHTML={{ __html: intro }} />}
          {topics.map((topic, index) => (
            <MarkdownEntry key={index} title={topic.title} html={topic.html} />
          ))}
        </>
      )}
    </>
  );
}

export default function Programming() {
  const [selected, setSelected] = useState(null);
  const [now, setNow] = useState(Date.now);
  const language = languages.find(item => item.file === selected);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Section id="programming" title="Programming languages">
      <div className="language-options" role="group" aria-label="Choose a language">
        {languages.map(({ file, title, topics, notes, updatedAt }) => (
          <button
            key={file}
            type="button"
            aria-expanded={selected === file}
            aria-controls="syllabus"
            onClick={() => setSelected(selected === file ? null : file)}
          >
            {title}
            <span className="study-count">
              {topics.length} {topics.length === 1 ? 'topic' : 'topics'}
              {notes.length > 0 && ` · ${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`}
            </span>
            {notes.length > 0 && <NoteDate updatedAt={updatedAt} now={now} />}
          </button>
        ))}
      </div>
      <div id="syllabus" key={selected} hidden={!language}>
        {language && <LanguageContent language={language} now={now} />}
      </div>
    </Section>
  );
}
