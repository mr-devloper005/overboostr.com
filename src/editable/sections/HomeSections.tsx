import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Image as ImageIcon, Search, UserRound } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const frame = 'mx-auto w-full max-w-[1920px] border-x border-white/20'
const fallbackImage = '/placeholder.svg?height=1200&width=1600'

function safeImage(post?: SitePost) {
  return post ? getEditablePostImage(post) : fallbackImage
}

function poolPosts(posts: SitePost[], timeSections: HomeTimeSection[]) {
  const all = [...posts, ...timeSections.flatMap((section) => section.posts)]
  return Array.from(new Map(all.map((post) => [post.slug || post.id || post.title, post])).values())
}

function hrefFor(task: TaskKey, route: string, post?: SitePost) {
  return post ? postHref(task, post, route) : route
}

function IndexTag({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-md">{children}</span>
}

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolPosts(posts, timeSections)
  const lead = pool[0]
  const second = pool[1] || lead
  const title = lead?.title || 'Independent work, made visible.'
  const summary = getEditableExcerpt(lead, 180) || 'Discover visual work and the freelancers behind it. Browse fresh perspectives, useful profiles, and ideas worth keeping close.'

  return (
    <section className="relative min-h-[760px] overflow-hidden bg-[#505557] text-white lg:min-h-screen">
      <div className="absolute inset-0 grid grid-cols-4 lg:grid-cols-8" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, index) => <span key={index} className="border-r border-white/20" />)}
      </div>
      <div className="absolute inset-x-0 top-0 h-[63%] lg:inset-y-0 lg:left-0 lg:right-[25%] lg:h-auto">
        <img src={safeImage(lead)} alt="" className="h-full w-full object-cover grayscale-[18%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,33,35,.08),rgba(30,33,35,.18))]" />
      </div>
      <div className="absolute right-0 top-0 hidden h-1/2 w-1/4 border-b border-l border-white/20 lg:block">
        <img src={safeImage(second)} alt="" className="h-full w-full object-cover grayscale-[28%]" />
      </div>

      <div className={`${frame} relative flex min-h-[760px] items-end lg:min-h-screen`}>
        <div className="ml-auto w-full border-t border-white/20 bg-[#414648]/90 px-6 py-10 backdrop-blur-md sm:px-10 lg:w-1/4 lg:border-l lg:py-12">
          <IndexTag>. Overboostr</IndexTag>
          <h1 className="mt-8 text-balance font-serif text-4xl leading-[.93] tracking-[-.045em] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-10 line-clamp-5 font-mono text-xs font-semibold uppercase leading-6 text-white/85">{summary}</p>
          <div className="mt-9 flex items-center gap-3">
            <Link href={hrefFor(primaryTask, primaryRoute, lead)} className="inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[.12em] text-[#242729] transition hover:bg-[#242729] hover:text-white">
              Open feature <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href="#discover" aria-label="Discover more" className="grid h-10 w-10 place-items-center border border-white/35 hover:bg-white hover:text-[#242729]"><ArrowDown className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  return (
    <section id="discover" className="overflow-hidden border-y border-white/25 bg-[#505557] text-white">
      <div className={`${frame} relative px-5 py-14 sm:px-8 lg:py-20`}>
        <div className="mb-10 flex items-end justify-between gap-6 border-b border-white/25 pb-5 sm:mb-14">
          <h2 className="font-serif text-[clamp(4.5rem,12vw,10.5rem)] font-normal leading-[.72] tracking-[-.055em] text-white">
            New <em className="font-normal">work</em>
          </h2>
          <span className="hidden pb-2 font-mono text-[10px] font-bold uppercase tracking-[.18em] text-white/60 sm:block">Recently added / Directory</span>
        </div>
        <div className="relative grid gap-px overflow-hidden border border-white/25 bg-white/25 md:grid-cols-[1fr_2fr]">
          <div className="bg-[#414648] p-8 lg:p-12">
            <IndexTag>. 01</IndexTag>
            <h2 className="mt-8 max-w-md font-serif text-4xl leading-[.95] tracking-[-.045em]">Find your next collaborator.</h2>
            <p className="mt-10 max-w-sm font-mono text-xs font-semibold uppercase leading-6 text-white/80">Explore distinct voices, visual references, and people who can help move an idea from open tab to finished work.</p>
          </div>
          <div className="grid bg-[#414648] sm:grid-cols-2">
            {tasks.slice(0, 4).map((task, index) => {
              const Icon = task.key === 'profile' ? UserRound : ImageIcon
              return (
                <Link key={task.key} href={task.route} className="group flex min-h-48 flex-col justify-between border-b border-l border-white/25 p-7 transition hover:bg-white hover:text-[#272a2b]">
                  <span className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[.15em]"><Icon className="h-4 w-4" /> 0{index + 1}</span>
                  <span className="flex items-end justify-between gap-4 font-condensed text-4xl font-bold uppercase tracking-[-.04em]">{task.label}<ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </Link>
              )
            })}
          </div>
        </div>
        <Link href={primaryRoute} className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[.15em]">View the full directory <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  )
}

function FeatureCard({ post, href }: { post: SitePost; href: string }) {
  return (
    <Link href={href} className="group relative block min-h-[620px] overflow-hidden border border-white/25 bg-[#353a3c]">
      <img src={safeImage(post)} alt="" className="absolute inset-0 h-full w-full object-cover grayscale-[15%] transition duration-700 group-hover:scale-[1.025]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" />
      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
        <IndexTag>Featured profile</IndexTag>
        <h3 className="mt-5 max-w-3xl font-serif text-4xl leading-none tracking-[-.045em] text-white sm:text-6xl">{post.title}</h3>
      </div>
    </Link>
  )
}

function ImageFirstCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group block border border-white/25 bg-[#414648] text-white">
      <div className={`overflow-hidden ${index % 2 ? 'aspect-[5/4]' : 'aspect-[4/5]'}`}><img src={safeImage(post)} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
      <div className="flex items-end justify-between gap-5 p-5">
        <div><p className="font-mono text-[10px] font-bold uppercase tracking-[.15em] text-white/65">{getEditableCategory(post)}</p><h3 className="mt-2 line-clamp-2 font-serif text-2xl leading-none">{post.title}</h3></div>
        <ArrowUpRight className="h-5 w-5 shrink-0" />
      </div>
    </Link>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolPosts(posts, timeSections)
  if (!pool.length) return null
  return (
    <section className="bg-[#5b6062] text-white">
      <div className={`${frame} px-5 py-16 sm:px-8 lg:py-24`}>
        <div className="mb-10 flex items-end justify-between border-b border-white/30 pb-5">
          <div><p className="font-mono text-[10px] font-bold uppercase tracking-[.2em]">Selected / 2026</p><h2 className="mt-3 font-condensed text-5xl font-bold uppercase leading-none tracking-[-.045em] sm:text-7xl">Visual field notes</h2></div>
          <span className="hidden font-serif text-2xl italic sm:block">Ideas in motion</span>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
          <FeatureCard post={pool[0]} href={hrefFor(primaryTask, primaryRoute, pool[0])} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {pool.slice(1, 3).map((post, index) => <ImageFirstCard key={post.id || post.slug} post={post} index={index} href={hrefFor(primaryTask, primaryRoute, post)} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

function EditorialRow({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group grid gap-5 border-t border-white/30 py-6 text-white sm:grid-cols-[70px_150px_1fr_auto] sm:items-center">
      <span className="font-mono text-xs font-bold">.{String(index + 1).padStart(2, '0')}</span>
      <img src={safeImage(post)} alt="" className="aspect-[4/3] w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
      <div><p className="font-mono text-[10px] font-bold uppercase tracking-[.16em] text-white/60">{getEditableCategory(post)}</p><h3 className="mt-2 font-serif text-2xl leading-none tracking-[-.03em] sm:text-3xl">{post.title}</h3><p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-6 text-white/65">{getEditableExcerpt(post, 135)}</p></div>
      <span className="hidden h-11 w-11 place-items-center border border-white/35 transition group-hover:bg-white group-hover:text-[#292c2d] sm:grid"><ArrowUpRight className="h-4 w-4" /></span>
    </Link>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolPosts(posts, timeSections).slice(3, 9)
  if (!pool.length) return null
  return (
    <section className="bg-[#414648] text-white">
      <div className={`${frame} px-5 py-16 sm:px-8 lg:py-24`}>
        <div className="grid gap-8 lg:grid-cols-[.65fr_1.35fr]">
          <div className="lg:sticky lg:top-28 lg:self-start"><IndexTag>. 02</IndexTag><h2 className="mt-7 font-serif text-5xl leading-[.9] tracking-[-.05em]">Fresh names,<br /><em>sharp work.</em></h2><p className="mt-8 max-w-sm font-mono text-xs font-semibold uppercase leading-6 text-white/65">A running index of profiles and images, assembled for freelancers who like to follow the work before the hype.</p></div>
          <div>{pool.map((post, index) => <EditorialRow key={post.id || post.slug} post={post} index={index} href={hrefFor(primaryTask, primaryRoute, post)} />)}</div>
        </div>
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="overflow-hidden bg-[#292c2e] text-white">
      <div className={`${frame} relative px-5 py-20 sm:px-8 lg:py-28`}>
        <p className="absolute -right-8 -top-10 font-condensed text-[clamp(8rem,22vw,22rem)] font-black uppercase leading-none tracking-[-.07em] text-white/[.035]">Boost</p>
        <div className="relative grid items-end gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <h2 className="font-serif text-5xl leading-[.9] tracking-[-.055em] sm:text-7xl">Make your profile<br /><em>easy to find.</em></h2>
          <div><p className="max-w-lg font-mono text-xs font-semibold uppercase leading-6 text-white/65">Share your work, introduce your practice, and give future collaborators one considered place to start.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/create" className="bg-white px-6 py-3 text-xs font-bold uppercase tracking-[.14em] text-[#292c2e] hover:bg-[#a9ff75]">Share work</Link><Link href="/search" className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-xs font-bold uppercase tracking-[.14em] hover:bg-white hover:text-[#292c2e]"><Search className="h-4 w-4" /> Search directory</Link></div></div>
        </div>
      </div>
    </section>
  )
}
