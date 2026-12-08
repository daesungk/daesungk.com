import { permanentRedirect } from 'next/navigation'

// Research now lives on the home page, under About.
export default function ResearchPage() {
  permanentRedirect('/#research')
}
