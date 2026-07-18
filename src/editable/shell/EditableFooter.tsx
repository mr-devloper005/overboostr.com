'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  return (
    <footer className="border-t border-white/15 bg-[#292c2e] text-white">
      <div className="mx-auto max-w-[1920px] border-x border-white/15 px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div><Link href="/" className="inline-flex items-center gap-4"><img src="/favicon.png?v=20260718" alt="" className="h-16 w-16 shrink-0 rounded-full object-cover shadow-[0_8px_24px_rgba(0,0,0,.25)]" /><span className="text-4xl font-black uppercase tracking-[-.045em] antialiased sm:text-5xl">{SITE_CONFIG.name.replace(/\.com$/i, '')}</span></Link><p className="mt-5 max-w-md font-mono text-[10px] font-semibold uppercase leading-5 tracking-[.08em] text-white/50">A visual directory for independent people, sharp work, and useful creative connections.</p></div>
          <div className="grid grid-cols-2 gap-8"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-white/45">Directory</p><div className="mt-4 grid gap-2">{taskLinks.map((task) => <Link key={task.key} href={task.route} className="inline-flex items-center gap-1 font-serif text-xl hover:text-[#c4ff97]">{task.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}</div></div><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-white/45">Studio</p><div className="mt-4 grid gap-2">{[['About','/about'],['Contact','/contact'],['Submit work','/create'],['Search','/search']].map(([label, href]) => <Link key={href} href={href} className="font-serif text-xl hover:text-[#c4ff97]">{label}</Link>)}</div></div></div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5 font-mono text-[9px] font-bold uppercase tracking-[.14em] text-white/45"><span>© {new Date().getFullYear()} {SITE_CONFIG.name}</span><span>Independent by design · Always in motion</span></div>
      </div>
    </footer>
  )
}
