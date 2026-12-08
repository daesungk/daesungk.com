import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeKatex from 'rehype-katex'
import rehypePrism from 'rehype-prism-plus'
import rehypeStringify from 'rehype-stringify'

// Math is written as MathML and set in Libertinus Math, as in the lecture notes.
// MathML Core ignores mathvariant, so blackboard-bold letters become Unicode letters.
const DS: Record<string, string> = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }
const doubleStruck = (c: string) =>
  DS[c] ?? (/[A-Z]/.test(c) ? String.fromCodePoint(0x1d538 + c.charCodeAt(0) - 65) : c)

export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkMath)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypePrism, { ignoreMissing: true })
    .use(rehypeKatex as any, { output: 'mathml', throwOnError: false })
    .use(rehypeStringify as any)
    .process(markdown)
  return String(file).replace(
    /<mi mathvariant="double-struck">([A-Za-z])<\/mi>/g,
    (_m, c) => `<mi mathvariant="normal">${doubleStruck(c)}</mi>`,
  )
}

/** Server component: renders markdown (with math, code and raw HTML) to HTML. */
export default async function MarkdownFromRaw({
  markdown,
  className = 'md',
  transform,
}: {
  markdown: string
  className?: string
  transform?: (html: string) => string
}) {
  let html = await renderMarkdown(markdown)
  if (transform) html = transform(html)
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
