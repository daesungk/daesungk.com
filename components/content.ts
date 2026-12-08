import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const root = (...p: string[]) => path.join(process.cwd(), 'content', ...p)

export function readDoc(file: string) {
  const { content, data } = matter(fs.readFileSync(root(file), 'utf8'))
  return { content, data }
}

/** Dates in front matter are calendar dates: format them in UTC so they never shift a day. */
export function formatDate(d: unknown) {
  if (!d) return ''
  const date = d instanceof Date ? d : new Date(String(d))
  if (isNaN(date.getTime())) return String(d)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}

/** First sentences of a post, without markdown, math or code. */
export function excerpt(md: string, max = 170) {
  const text = md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\$\$[\s\S]*?\$\$/g, '')
    .replace(/\$[^$\n]*\$/g, '…')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/^#{1,6}\s.*$/gm, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>]/g, '')
    .split(/\n\s*\n/).map(s => s.replace(/\s+/g, ' ').trim()).find(s => s.length > 40) ?? ''
  if (text.length <= max) return text
  return text.slice(0, text.lastIndexOf(' ', max)).replace(/[,;:]$/, '') + '…'
}

export type Post = { slug: string; title: string; date: unknown; excerpt: string }

export function posts(): Post[] {
  const dir = root('blog')
  return fs.readdirSync(dir).filter(f => f.endsWith('.mdx')).map(f => {
    const { content, data } = matter(fs.readFileSync(path.join(dir, f), 'utf8'))
    return { slug: f.replace(/\.mdx$/, ''), title: String(data.title ?? f).trim(), date: data.date, excerpt: data.excerpt ?? excerpt(content) }
  }).sort((a, b) => new Date(String(b.date)).getTime() - new Date(String(a.date)).getTime())
}

export type Course = { slug: string; code: string; name: string; semester: string; institution: string }

const TERM: Record<string, string> = { Spring: '01', Summer: '05', Fall: '09', Winter: '12' }
const sortable = (s: string) => { const [t, y] = s.split(' '); return `${y}-${TERM[t] ?? '00'}` }

export function courses(): Course[] {
  const dir = root('teaching')
  return fs.readdirSync(dir).filter(f => f.endsWith('.mdx')).map(f => {
    const { data } = matter(fs.readFileSync(path.join(dir, f), 'utf8'))
    const title = String(data.title ?? f)
    const i = title.indexOf(':')
    return {
      slug: f.replace(/\.mdx$/, ''),
      code: i > 0 ? title.slice(0, i).trim() : '',
      name: i > 0 ? title.slice(i + 1).trim() : title,
      semester: String(data.semester ?? ''),
      institution: String(data.institution ?? ''),
    }
  }).sort((a, b) => sortable(b.semester).localeCompare(sortable(a.semester)) || a.code.localeCompare(b.code))
}

export type Notes = { title: string; summary: string; notes?: string; pdf?: string }

export function lectureNotes(): Notes[] {
  return JSON.parse(fs.readFileSync(root('lecture-notes.json'), 'utf8'))
}
