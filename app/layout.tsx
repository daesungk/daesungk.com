import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'
import { Nav, Progress, ThemeToggle } from '../components/SiteChrome'

export const metadata = {
  title: { default: 'Daesung Kim', template: '%s · Daesung Kim' },
  description: 'Daesung Kim: research in probability and analysis, lecture notes, teaching and blog.',
}

// Set the theme before the first paint, so dark mode never flashes light.
const themeScript = `try{var t=localStorage.getItem('ln-theme');if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header className="appbar">
          <div className="appbar-in">
            <Link className="brand" href="/">Daesung Kim</Link>
            <span className="spacer" />
            <Nav />
            <ThemeToggle />
          </div>
          <Progress />
        </header>
        <main className="hub">
          {children}
          <footer className="hub-foot">© {new Date().getFullYear()} Daesung Kim</footer>
        </main>
      </body>
    </html>
  )
}
