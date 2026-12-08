import fs from 'fs'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeStringify from 'rehype-stringify'
import rehypePrism from 'rehype-prism-plus'

const file = fs.readFileSync('content/blog/diffusion-from-scratch.mdx', 'utf8')
const { content } = matter(file)

const out = await unified()
  .use(remarkParse)
  .use(remarkMath)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypePrism, { ignoreMissing: true })
  .use(rehypeKatex)
  .use(rehypeStringify)
  .process(content)

const html = String(out)
fs.writeFileSync('/tmp/rendered.html', html)

// print just the lines around the <img> tags
const idx1 = html.indexOf('<img')
console.log("---FIRST IMG CONTEXT---")
console.log(html.slice(Math.max(0, idx1-300), idx1+400))
