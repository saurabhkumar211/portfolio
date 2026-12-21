// Vite watches this glob for new, edited and removed Markdown files.
const files = import.meta.glob([
  '/**/*.[mM][dD]',
  '!/**/node_modules/**', '!/**/.git/**', '!/**/.venv/**',
  '!/dist/**', '!/dist-ssr/**', '!/coverage/**', '!/trash/**', '!/study-material/**',
], { query: '?skill-note', import: 'default', eager: true });

function normalize(value) {
  return value.trim().replace(/^#/, '').toLowerCase().split('/')
    .map(part => part.trim()).filter(Boolean).join('/');
}

const byTag = new Map();
const notes = Object.values(files).filter(Boolean)
  .sort((a, b) => a.path.localeCompare(b.path, 'en', { numeric: true }));

for (const note of notes) {
  const keys = new Set();
  for (const tag of note.tags) {
    const parts = normalize(tag).split('/');
    // Match complete path segments and their parents, never a partial word.
    parts.forEach((part, i) => {
      keys.add(part);
      keys.add(parts.slice(0, i + 1).join('/'));
    });
  }
  for (const key of keys) {
    if (!key) continue;
    if (!byTag.has(key)) byTag.set(key, []);
    byTag.get(key).push(note);
  }
}

export function notesForSkill(skill) {
  return byTag.get(normalize(skill)) ?? [];
}
