import Link from 'next/link'
import { formatDate, posts } from '../../components/content'

export const metadata = { title: 'Blog' }

export default function BlogIndex() {
  return (
    <>
      <h1 className="pg">Blog</h1>
      <ul className="posts">
        {posts().map(p => (
          <li key={p.slug}>
            <span className="date">{formatDate(p.date)}</span>
            <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            {p.excerpt ? <span className="ex">{p.excerpt}</span> : null}
          </li>
        ))}
      </ul>
    </>
  )
}
