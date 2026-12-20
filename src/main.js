import './style.css'
import { projects } from './data/projects.js'
import { profile, email, contacts, education, skills, achievements } from './data/profile.js'
import { section, navbar, timelineItem, skillBadge, contactLink, contactForm, tabButton, tabPanel, aboutSection } from './components.js'
import { initTheme } from './theme.js'
import { blurFade } from './effects/blurFade.js'
import { wordRotate } from './effects/wordRotate.js'
import { scrollProgress } from './effects/scrollProgress.js'
import { typewriter, typeLoop, typeOnView } from './effects/typewriter.js'
import { activeNav } from './effects/activeNav.js'
import { tabs } from './effects/tabs.js'
import { projectFilter } from './effects/projectFilter.js'
import { initContact } from './effects/contact.js'
import { backToTop } from './effects/backToTop.js'

const nav = [['top', 'Home'], ['tentang', 'About'], ['portofolio', 'Portfolio'], ['kontak', 'Contact']]

const hero = `
  <section id="top" class="hero relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden">
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="relative mx-auto w-full max-w-4xl px-6 py-20">
      <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-1.5 text-sm dark:border-neutral-800">
        <span class="size-2 rounded-full bg-accent"></span><span id="role" class="transition-opacity duration-300">${profile.roles[0]}</span>
      </p>
      <h1 class="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-8xl">
        <span class="sr-only">${profile.name}</span>
        <span class="type-box" aria-hidden="true">
          <span class="type-ghost">${profile.name}</span>
          <span class="type-live type-hero" id="hero-name"></span>
        </span>
      </h1>
      <p class="rise mt-8 max-w-xl text-lg text-neutral-600 dark:text-neutral-400">${profile.intro}</p>
      <div class="rise mt-10 flex flex-wrap gap-3">
        <a href="#portofolio" class="btn-grad rounded-lg px-6 py-3 font-medium">Lihat proyek</a>
        <a href="#kontak" class="rounded-lg border border-neutral-300 px-6 py-3 font-medium transition-colors hover:border-accent hover:text-accent dark:border-neutral-700">Hubungi saya</a>
      </div>
    </div>
  </section>`

const marquee = `
  <div class="marquee overflow-hidden py-6" aria-label="Daftar keahlian">
    <div class="flex w-max animate-marquee">
      ${[0, 1].map((i) => `<div class="flex shrink-0 gap-3 pr-3" ${i ? 'aria-hidden="true"' : ''}>${skills.map((name) => skillBadge(name)).join('')}</div>`).join('')}
    </div>
  </div>`

const tabItems = [
  { id: 'proyek', label: 'Proyek', iconName: 'code' },
  { id: 'sertifikat', label: 'Sertifikat', iconName: 'award' },
  { id: 'stack', label: 'Tech Stack', iconName: 'layers' },
]

const empty = (text) => `<p class="py-10 text-center text-neutral-500">${text}</p>`

const projectsPanel = projects.length
  ? '<div id="filters" class="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter proyek"></div><div id="projects" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite"></div>'
  : empty('Proyek akan segera ditambahkan.')

const showcase = `
  <section id="portofolio" aria-labelledby="portofolio-title" class="blur-fade mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
    <h2 id="portofolio-title" class="text-grad text-center text-4xl font-extrabold tracking-tight sm:text-6xl">Etalase Portofolio</h2>
    <p class="mx-auto mt-5 max-w-2xl text-center text-neutral-600 dark:text-neutral-400">Jelajahi proyek, sertifikat, dan keahlian teknis saya. Setiap tab adalah satu bagian dari perjalanan belajar saya.</p>
    <div role="tablist" id="showcase-tabs" aria-label="Isi portofolio" class="glass mt-10 grid grid-cols-3 gap-2 rounded-2xl p-2">
      ${tabItems.map((t, i) => tabButton(t, i === 0)).join('')}
    </div>
    <div class="mt-8">
      ${tabPanel('proyek', projectsPanel, false)}
      ${tabPanel('sertifikat', achievements.length ? `<ul>${achievements.map(timelineItem).join('')}</ul>` : empty('Sertifikat akan segera ditambahkan.'), true)}
      ${tabPanel('stack', `<div class="flex flex-wrap justify-center gap-3">${skills.map(skillBadge).join('')}</div>`, true)}
    </div>
  </section>`

document.getElementById('app').innerHTML = `
  ${navbar({ name: profile.name }, nav)}
  <main>
    ${hero}
    ${marquee}
    ${aboutSection(profile.about, education)}
    ${showcase}
    ${section('kontak', 'Kontak', `<p class="mb-6 max-w-xl text-lg">Tertarik berdiskusi atau berkolaborasi? Hubungi saya lewat:</p><div class="flex flex-wrap gap-3">${contacts.map(contactLink).join('')}</div>${contactForm()}`)}
  </main>
  <footer class="mx-auto max-w-4xl px-6 py-10 text-sm text-neutral-500">&copy; ${new Date().getFullYear()} ${profile.name}</footer>
  <button id="to-top" type="button" aria-label="Kembali ke atas" hidden class="btn-grad fixed bottom-6 right-6 z-40 grid size-11 place-items-center rounded-full shadow-lg">&uarr;</button>`

initTheme()
activeNav()
blurFade()
wordRotate(document.getElementById('role'), profile.roles)
scrollProgress(document.getElementById('progress'))

backToTop(document.getElementById('to-top'))

typewriter(document.getElementById('nav-handle'), profile.handle, { speed: 110, delay: 300 })
typeLoop(document.getElementById('hero-name'), profile.name, {
  onFirst: () => document.querySelectorAll('.rise').forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 150)),
})
typeOnView()
initContact(email)
tabs(document.getElementById('showcase-tabs'))
if (projects.length) projectFilter(projects)
