import { Section } from './PortfolioSections';

const files = import.meta.glob(
  ['../../content/writeups/*.[mM][dD]', '!../../content/writeups/_template.md'],
  { query: '?writeup', import: 'default', eager: true },
);

const posts = Object.entries(files)
  .filter(([, post]) => post.html.trim())
  .sort(([a], [b]) => b.localeCompare(a, 'en', { numeric: true }));

export function MarkdownEntry({ title, html }) {
  return (
    <details className="writeup">
      <summary>{title}</summary>
      <article className="markdown" dangerouslySetInnerHTML={{ __html: html }} />
    </details>
  );
}

export default function Writeups() {
  return (
    <Section id="writeups" title="Write-ups">
      {posts.length === 0 && <p className="writeup-empty">No write-ups published yet.</p>}
      {posts.map(([file, post]) => (
        <MarkdownEntry key={file} title={post.title} html={post.html} />
      ))}
    </Section>
  );
}
