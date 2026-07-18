'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Lock, Send } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'
const fieldClass = 'w-full border border-white/25 bg-[#353a3c] px-4 py-4 text-sm font-medium text-white outline-none transition placeholder:text-white/45 hover:bg-[#3c4244] focus:border-[#c4ff97] focus:bg-[#3c4244]'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

function GridBackdrop() {
  return <div className="pointer-events-none absolute inset-0 grid grid-cols-4" aria-hidden="true">{Array.from({ length: 4 }).map((_, index) => <span key={index} className="border-r border-white/10" />)}</div>
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const [task] = useState<TaskKey>(() => (SITE_CONFIG.tasks.find((item) => item.enabled)?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="relative min-h-screen overflow-hidden bg-[#505557] px-5 pb-20 pt-32 text-white sm:px-8 lg:pt-40">
          <GridBackdrop />
          <section className="relative mx-auto grid max-w-6xl overflow-hidden border border-white/25 bg-[#5c6163]/95 shadow-[0_30px_90px_rgba(20,22,23,.25)] lg:grid-cols-[.85fr_1.15fr]">
            <div className="flex min-h-[320px] items-center justify-center border-b border-white/30 bg-[#292c2e] lg:min-h-[570px] lg:border-b-0 lg:border-r">
              <div className="text-center"><Lock className="mx-auto h-12 w-12 stroke-[1.25] text-white/75" /><p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[.2em] text-white/45">Member workspace</p></div>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
              <span className="w-fit rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[.14em]">. Access 01</span>
              <h1 className="mt-7 max-w-2xl font-serif text-5xl leading-[.88] tracking-[-.05em] sm:text-7xl">{pagesContent.create.locked.title}</h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/65">{pagesContent.create.locked.description}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/login" className="inline-flex items-center gap-2 bg-white px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[.15em] text-[#292c2e] transition hover:bg-[#c4ff97]">Log in <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/signup" className="border border-white/30 px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[.15em] transition hover:bg-white hover:text-[#292c2e]">Create account</Link>
              </div>
            </div>
          </section>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="relative min-h-screen overflow-hidden bg-[#505557] pb-20 pt-28 text-white sm:pt-32">
        <GridBackdrop />
        <section className="relative mx-auto max-w-[1500px] px-5 sm:px-8">
          <header className="grid gap-8 border-x border-t border-white/30 p-7 sm:p-10 lg:grid-cols-[1.1fr_.9fr] lg:p-14">
            <div>
              <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[.14em]">. Workspace 01</span>
              <h1 className="mt-7 max-w-3xl font-serif text-6xl leading-[.85] tracking-[-.055em] sm:text-8xl">Share something<br /><em>worth finding.</em></h1>
            </div>
            <div className="self-end lg:pb-2">
              <p className="max-w-lg font-mono text-[11px] font-medium uppercase leading-6 text-white/65">Add clear context, a strong visual, and the details someone needs to understand your work. Your existing publishing flow stays exactly the same.</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/25 pt-4"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#c4ff97] text-[#292c2e]"><Check className="h-4 w-4" /></span><span className="font-mono text-[10px] font-bold uppercase tracking-[.14em]">Signed in as {session.name}</span></div>
            </div>
          </header>

          <div className="grid border border-white/30 lg:grid-cols-[330px_minmax(0,1fr)]">
            <aside className="border-b border-white/25 bg-[#414648] p-7 lg:border-b-0 lg:border-r lg:p-10">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-white/50">Submission notes</p>
              <ol className="mt-8 grid gap-7">
                {[
                  ['01', 'Name it clearly', 'Use a direct title that makes the work easy to recognize.'],
                  ['02', 'Add context', 'Explain the idea, process, or useful detail behind it.'],
                  ['03', 'Give it a visual', 'A strong image makes the submission easier to discover.'],
                ].map(([number, heading, copy]) => <li key={number} className="border-t border-white/25 pt-4"><span className="font-mono text-[9px] font-bold text-[#c4ff97]">.{number}</span><h2 className="mt-2 font-serif text-2xl">{heading}</h2><p className="mt-2 text-sm leading-6 text-white/55">{copy}</p></li>)}
              </ol>
            </aside>

            <form onSubmit={submit} className="bg-[#5b6062] p-6 sm:p-9 lg:p-12">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/30 pb-5">
                <div><p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-white/50">Entry form</p><h2 className="mt-2 font-serif text-4xl tracking-[-.035em]">{pagesContent.create.formTitle}</h2></div>
                <span className="font-mono text-[9px] font-bold uppercase tracking-[.15em] text-white/45">All essential details</span>
              </div>

              <div className="mt-7 grid gap-4">
                <label><span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.16em] text-white/60">Title *</span><input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="A clear title for your submission" required /></label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.16em] text-white/60">Category</span><input className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Design, writing, strategy..." /></label>
                  <label><span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.16em] text-white/60">Source URL</span><input className={fieldClass} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://" /></label>
                </div>
                <label><span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.16em] text-white/60">Featured image</span><input className={fieldClass} value={image} onChange={(event) => setImage(event.target.value)} placeholder="Paste an image URL" /></label>
                <label><span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.16em] text-white/60">Short summary *</span><textarea className={`${fieldClass} min-h-28 resize-y`} value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="The short version" required /></label>
                <label><span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.16em] text-white/60">Full details *</span><textarea className={`${fieldClass} min-h-56 resize-y`} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Add the story, process, notes, or description" required /></label>
              </div>

              {created ? <div className="mt-5 border border-[#c4ff97]/60 bg-[#c4ff97]/15 p-4"><p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[.13em]"><Check className="h-4 w-4 text-[#c4ff97]" /> {pagesContent.create.successTitle}</p><p className="mt-2 text-sm text-white/70">{created.title}</p></div> : null}

              <button type="submit" className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 bg-[#292c2e] px-6 font-mono text-[10px] font-bold uppercase tracking-[.18em] text-white transition hover:bg-[#c4ff97] hover:text-[#292c2e]">
                <Send className="h-4 w-4" /> {pagesContent.create.submitLabel}
              </button>
            </form>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
