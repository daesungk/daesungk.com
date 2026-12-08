import MarkdownFromRaw from '../components/MarkdownFromRaw'
import { readDoc } from '../components/content'

// Number the publications from the newest (highest) down, as in a CV.
function numberPubs(html: string) {
  return html.replace(/<div class="pubs">[\s\S]*?<\/div>/, block => {
    const n = (block.match(/<li>/g) || []).length
    let k = n
    return block.replace(/<li>/g, () => `<li data-n="${k--}">`)
  })
}

export default async function HomePage() {
  const about = readDoc('mainpage.mdx')
  const research = readDoc('research.mdx')
  return (
    <>
      <section id="about">
        <h2>{about.data.title || 'About'}</h2>
        <MarkdownFromRaw markdown={about.content} className="" />
      </section>
      <section id="research">
        <h2>{research.data.title || 'Research'}</h2>
        <MarkdownFromRaw markdown={research.content} className="" transform={numberPubs} />
      </section>
    </>
  )
}
