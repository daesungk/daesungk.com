export const runtime = 'nodejs'

import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import MarkdownFromRaw from '../../../components/MarkdownFromRaw'
import { formatDate } from '../../../components/content'

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'content/blog')
  const files = await fs.readdir(dir)
  return files.filter(f => f.endsWith('.mdx')).map(f => ({ slug: f.replace(/\.mdx$/, '') }))
}

type ParamsType = Promise<{ slug: string }>

async function load(slug: string) {
  try {
    const file = await fs.readFile(path.join(process.cwd(), 'content/blog', `${slug}.mdx`), 'utf8')
    return matter(file)
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: { params: ParamsType }) {
  const { slug } = await params
  const doc = await load(slug)
  return doc ? { title: String(doc.data.title ?? slug).trim() } : {}
}

export default async function BlogPage({ params }: { params: ParamsType }) {
  const { slug } = await params
  const doc = await load(slug)
  if (!doc) notFound()
  const { content, data } = doc

  return (
    <article className="post">
      <p className="post-back"><Link href="/blog">&lsaquo; Blog</Link></p>
      <h1 className="pg">{String(data.title ?? '').trim()}</h1>
      <p className="post-date">{formatDate(data.date)}</p>
      <MarkdownFromRaw markdown={content} />
    </article>
  )
}
