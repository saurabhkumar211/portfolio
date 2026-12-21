import { hash } from 'node:crypto'
import { readFile, stat } from 'node:fs/promises'
import { dirname, parse, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import MarkdownIt from 'markdown-it'
import { parse as parseYaml } from 'yaml'
import importedDates from './content/programming/imported-dates.json'

function readFrontmatter(source, warn) {
  const text = source.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n')
  const header = /^---[ \t]*\n([\s\S]*?)^(?:---|\.\.\.)[ \t]*(?:\n|$)/m.exec(text)
  if (!header || header.index !== 0) return { properties: {}, body: text }

  const body = text.slice(header[0].length).replace(/^\n/, '')
  try {
    const properties = parseYaml(header[1])
    if (properties && typeof properties === 'object' && !Array.isArray(properties)) {
      return { properties, body }
    }
  } catch (error) {
    warn(error.message)
  }
  return { properties: {}, body }
}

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
  const root = fileURLToPath(new URL('.', import.meta.url))
  const writeups = fileURLToPath(new URL('./content/writeups', import.meta.url))
  const programming = fileURLToPath(new URL('./content/programming', import.meta.url))
  const pentesting = fileURLToPath(new URL('./content/pentesting', import.meta.url))
  const markdown = new MarkdownIt({ html: false })
  const render = tokens => markdown.renderer.render(tokens, markdown.options, {})

  return {
    name: 'portfolio-markdown',
    async load(id) {
      const [file, query] = id.split('?')
      const isSyllabus = query === 'syllabus' && dirname(file) === programming
      const isNote = query === 'note' && dirname(dirname(file)) === programming
      const isWriteup = query === 'writeup' && dirname(file) === writeups
      const isLab = query === 'lab' && file.startsWith(`${pentesting}${sep}`)
      const isSkillNote = query === 'skill-note' && file.startsWith(root)
      if ((!isSyllabus && !isWriteup && !isNote && !isLab && !isSkillNote) || !/\.md$/i.test(file)) return

      const source = await readFile(file, 'utf8')
      const path = relative(root, file).split(sep).join('/')
      const { properties, body } = readFrontmatter(source, message => this.warn(path + ': ' + message))
      const tokens = markdown.parse(body, {})
      let title = parse(file).name.replace(/[-_]+/g, ' ')
      if (tokens[0]?.type === 'heading_open' && tokens[0].tag === 'h1') {
        const heading = markdown.renderer.renderInlineAsText(tokens[1].children, markdown.options, {})
        title = heading.trim() || title
        tokens.splice(0, 3)
      }
      if (isSkillNote) {
        const fields = Object.fromEntries(Object.entries(properties).map(([key, value]) =>
          [key.trim().toLowerCase(), value]))
        const tags = [fields.tags ?? fields.tag].flat().filter(tag => typeof tag === 'string' && tag.trim())
        if (!tags.length) return 'export default null'
        const field = (...keys) => keys.map(key => fields[key])
          .find(value => (typeof value === 'string' && value.trim()) || typeof value === 'number')
        const entry = {
          path, properties, tags, html: render(tokens),
          title: String(field('title') ?? title).trim(),
          description: String(field('description', 'discription', 'summary') ?? '').trim(),
          time: String(field('time', 'date', 'updated', 'created') ?? '').trim(),
        }
        return 'export default ' + JSON.stringify(entry)
      }
      if (isWriteup || isNote || isLab) {
        const entry = { title, html: render(tokens) }
        if (isNote) {
          // Imported hashes predate YAML headers. Only body edits should reset the date.
          const original = importedDates[relative(programming, file).split(sep).join('/')]
          entry.updatedAt = original?.sha256 === hash('sha256', body)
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
