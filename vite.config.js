import { hash } from 'node:crypto'
import { readFile, stat } from 'node:fs/promises'
import { dirname, parse, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import MarkdownIt from 'markdown-it'
import importedDates from './content/programming/imported-dates.json'

// Split only top-level headings. Markdown examples inside code fences stay intact.
function splitTopics(tokens, markdown) {
  const intro = []
  const topics = []
  let current = intro
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]
    if (token.type === 'heading_open' && token.level === 0 && token.tag === 'h2') {
      const title = markdown.renderer.renderInlineAsText(tokens[index + 1].children, markdown.options, {})
      current = []
      topics.push({ title, tokens: current })
      index += 2
    } else {
      current.push(token)
    }
  }
  return { intro, topics }
}

function portfolioMarkdown() {
  const writeups = fileURLToPath(new URL('./content/writeups', import.meta.url))
  const programming = fileURLToPath(new URL('./content/programming', import.meta.url))
  const markdown = new MarkdownIt({ html: false })
  const render = tokens => markdown.renderer.render(tokens, markdown.options, {})

  return {
    name: 'portfolio-markdown',
    async load(id) {
      const [file, query] = id.split('?')
      const isSyllabus = query === 'syllabus' && dirname(file) === programming
      const isNote = query === 'note' && dirname(dirname(file)) === programming
      const isWriteup = query === 'writeup' && dirname(file) === writeups
      if ((!isSyllabus && !isWriteup && !isNote) || !/\.md$/i.test(file)) return

      const source = await readFile(file, 'utf8')
      const tokens = markdown.parse(source, {})
      let title = parse(file).name.replace(/[-_]+/g, ' ')
      if (tokens[0]?.type === 'heading_open' && tokens[0].tag === 'h1') {
        const heading = markdown.renderer.renderInlineAsText(tokens[1].children, markdown.options, {})
        title = heading.trim() || title
        tokens.splice(0, 3)
      }
      if (isWriteup || isNote) {
        const entry = { title, html: render(tokens) }
        if (isNote) {
          // Git resets file times on checkout. Keep the original date until a note changes.
          const original = importedDates[relative(programming, file).split(sep).join('/')]
          entry.updatedAt = original?.sha256 === hash('sha256', source.replaceAll('\r\n', '\n'))
            ? Date.parse(original.updated)
            : (await stat(file)).mtimeMs
        }
        return `export default ${JSON.stringify(entry)}`
      }

      const syllabus = splitTopics(tokens, markdown)
      const topics = syllabus.topics.map(topic => ({
        title: topic.title,
        html: render(topic.tokens),
      }))
      return `export default ${JSON.stringify({ title, intro: render(syllabus.intro), topics })}`
    },
  }
}

export default defineConfig({
  plugins: [react(), portfolioMarkdown()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        // Vite 8 (rolldown) requires manualChunks as a function
        manualChunks: (id) => {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react-vendor';
          }
          if (
            id.includes('node_modules/three') ||
            id.includes('node_modules/@react-three')
          ) {
            return 'three';
          }
        },
      },
    },
    chunkSizeWarningLimit: 1200,
  },
})
