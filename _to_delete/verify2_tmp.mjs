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
  .use(remarkParse).use(remarkMath).use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw).use(rehypePrism, { ignoreMissing: true })
  .use(rehypeKatex).use(rehypeStringify)
  .process(content)

const html = String(out)
const imgs = [...html.matchAll(/<img[^>]*>/g)]
console.log("img tag count:", imgs.length)
imgs.forEach(m => console.log(m[0]))
