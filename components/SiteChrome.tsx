'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const NAV = [
  { href: '/', label: 'Research', match: (p: string) => p === '/' || p.startsWith('/research') },
  { href: '/teaching', label: 'Teaching', match: (p: string) => p.startsWith('/teaching') },
  { href: '/blog', label: 'Blog', match: (p: string) => p.startsWith('/blog') },
]

export function Nav() {
  const path = usePathname() || '/'
  return (
    <nav className="topnav" aria-label="Main">
      {NAV.map(n => (
        <Link key={n.href} href={n.href} className={n.match(path) ? 'on' : undefined}
          aria-current={n.match(path) ? 'page' : undefined}>
          {n.label}
        </Link>
      ))}
    </nav>
  )
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark') }, [])
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  function toggle() {
    const t = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = t
    try { localStorage.setItem('ln-theme', t) } catch {}
    setDark(!dark)
  }
  return (
    <button className="themebtn" type="button" onClick={toggle} aria-label={label} title={label}>
      <svg className="i-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
      <svg className="i-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </svg>
    </button>
  )
}

export function Progress() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      setW(Math.min(1, h.scrollTop / (h.scrollHeight - h.clientHeight || 1)))
    }
    f()
    addEventListener('scroll', f, { passive: true })
    addEventListener('resize', f)
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f) }
  }, [])
  return <div className="progress"><i style={{ width: `${w * 100}%` }} /></div>
}
