import { useEffect, useId, useRef, useState } from 'react';

function NoteInfo({ note }) {
  return (
    <>
      <span className="skill-description">{note.description || 'No description provided'}</span>
      <span className="skill-time">{note.time || 'Undated'}</span>
    </>
  );
}

export default function SkillNoteDialog({ skill, notes, onClose }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const titleId = useId();
  const [note, setNote] = useState(notes.length === 1 ? notes[0] : null);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
    heading.current.focus({ preventScroll: true });
  }, [note]);

  return (
    <dialog className="skill-dialog" ref={dialog} aria-labelledby={titleId} onClose={onClose}>
      <header>
        <div>
          {note && notes.length > 1 && (
            <button className="skill-back" type="button" onClick={() => setNote(null)}>
              ← All {skill} notes
            </button>
          )}
          <h2 ref={heading} tabIndex={-1} id={titleId}>{note ? note.title : skill}</h2>
        </div>
        <button className="skill-close" type="button" onClick={() => dialog.current.close()}>Close</button>
      </header>
      <div className="skill-body" key={note?.path ?? 'list'}>
        {note ? (
          <>
            {(note.description || note.time) && <NoteInfo note={note} />}
            <article className="markdown" dangerouslySetInnerHTML={{ __html: note.html }} />
          </>
        ) : notes.length ? (
          <ul className="skill-results">
            {notes.map(item => (
              <li key={item.path}>
                <button type="button" onClick={() => setNote(item)}>
                  <strong>{item.title}</strong>
                  <NoteInfo note={item} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No notes tagged “{skill}” yet.</p>
        )}
      </div>
    </dialog>
  );
}
