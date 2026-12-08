import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import MarkdownFromRaw from '../../../components/MarkdownFromRaw'

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'content/teaching')
  return fs.readdirSync(dir).filter(f => f.endsWith('.mdx')).map(f => ({ slug: f.replace(/\.mdx$/, '') }))
}

type ParamsType = Promise<{ slug: string }>

export async function generateMetadata({ params }: { params: ParamsType }) {
  const { slug } = await params
  const filePath = path.join(process.cwd(), 'content/teaching', `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return {}
  return { title: String(matter(fs.readFileSync(filePath, 'utf8')).data.title ?? slug) }
}

export default async function TeachingPost({ params }: { params: ParamsType }) {
  const { slug } = await params
  const filePath = path.join(process.cwd(), 'content/teaching', `${slug}.mdx`)
  if (!fs.existsSync(filePath)) notFound()
  const { content, data } = matter(fs.readFileSync(filePath, 'utf8'))

  return (
    <article className="post">
      <p className="post-back"><Link href="/teaching">&lsaquo; Teaching</Link></p>
      <h1 className="pg">{data.title}</h1>
      <p className="post-date">{data.semester}{data.institution ? ` · ${data.institution}` : ''}</p>
      <MarkdownFromRaw markdown={content} />
    </article>
  )
}
