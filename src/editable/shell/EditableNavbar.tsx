'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const navItems = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile').map((task) => ({ label: task.label, href: task.route })), [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:pt-2">
      <nav className="mx-auto flex min-h-[64px] w-full max-w-[474px] items-center overflow-hidden rounded-xl border border-white/10 bg-[#777a7c]/80 text-white shadow-[0_18px_50px_rgba(0,0,0,.16)] backdrop-blur-xl">
        <button type="button" onClick={() => setOpen((value) => !value)} className="grid h-16 w-16 shrink-0 place-items-center border-r border-white/10 transition hover:bg-white/10" aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <Link href="/" className="flex flex-1 items-center justify-center gap-2.5 px-4" onClick={() => setOpen(false)}>
          <img src="/favicon.png?v=20260718" alt="" className="h-9 w-9 shrink-0 rounded-full object-cover shadow-[0_2px_8px_rgba(0,0,0,.22)]" />
          <span className="text-[15px] font-black uppercase tracking-[-.025em] antialiased">{SITE_CONFIG.name.replace(/\.com$/i, '')}</span>
        </Link>
        <span className="h-16 w-16 shrink-0 border-l border-white/10" aria-hidden="true" />
      </nav>

      {open ? (
        <div className="mx-auto mt-2 w-full max-w-[474px] overflow-hidden rounded-xl border border-white/10 bg-[#36393b]/95 p-3 text-white shadow-2xl backdrop-blur-xl">
          <form action="/search" className="mb-2 flex items-center gap-3 border border-white/15 px-4 py-3">
            <Search className="h-4 w-4 text-white/55" />
            <input name="q" type="search" placeholder="Search the directory" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/45" />
          </form>
          <div className="grid grid-cols-2 gap-px overflow-hidden bg-white/15">
            {[{ label: 'Home', href: '/' }, ...navItems, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }].map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))
              return <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`bg-[#36393b] px-4 py-4 font-mono text-[10px] font-bold uppercase tracking-[.14em] transition hover:bg-white hover:text-[#282b2c] ${active ? 'text-[#c4ff97]' : ''}`}>{item.label}</Link>
            })}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link href="/login" onClick={() => setOpen(false)} className="border border-white/15 px-4 py-3 text-center font-mono text-[10px] font-bold uppercase tracking-[.14em]">Log in</Link>
            <Link href="/create" onClick={() => setOpen(false)} className="bg-white px-4 py-3 text-center font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#282b2c]">Add your work</Link>
          </div>
        </div>
      ) : null}
    </header>
  )
}
