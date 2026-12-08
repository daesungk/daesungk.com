import Link from 'next/link'
import { courses, lectureNotes } from '../../components/content'

export const metadata = { title: 'Teaching' }

export default function TeachingPage() {
  const notes = lectureNotes()
  const list = courses()
  return (
    <>
      <h1 className="pg">Teaching</h1>

      <section id="notes">
        <h2>Lecture notes</h2>
        <table className="sched">
          <thead><tr><th>Notes</th><th style={{ textAlign: 'right' }}>Materials</th></tr></thead>
          <tbody>
            {notes.map(n => (
              <tr key={n.title}>
                <td>
                  {n.notes ? <a className="wk-title" href={n.notes}>{n.title}</a> : <span>{n.title}</span>}
                  <div className="wk-topics">{n.summary}</div>
                </td>
                <td className="wk-m">
                  {n.notes ? <a href={n.notes}>Notes</a> : null}
                  {n.pdf ? <a href={n.pdf}>PDF</a> : null}
                  {!n.notes && !n.pdf ? <span className="soon">coming soon</span> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="courses">
        <h2>Courses taught</h2>
        <table className="sched">
          <thead><tr><th>Term</th><th>Course</th><th className="inst">Where</th></tr></thead>
          <tbody>
            {list.map(c => (
              <tr key={c.slug}>
                <td className="term">{c.semester}</td>
                <td>
                  <Link className="wk-title" href={`/teaching/${c.slug}`}>
                    {c.code ? <span className="code">{c.code}</span> : null}{c.name}
                  </Link>
                </td>
                <td className="inst">{c.institution}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}
