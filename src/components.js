const link = 'underline underline-offset-4 decoration-accent/50 hover:decoration-accent hover:text-accent'
const muted = 'text-neutral-600 dark:text-neutral-400'
const svg = (body, cls = 'size-5') =>
  `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`

const icons = {
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4ZM17.5 6.5h.01"/>',
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="m22 6-10 7L2 6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
}
const icon = (name, cls) => svg(icons[name] ?? icons.link, cls)

export const section = (id, title, body) => `
  <section id="${id}" aria-labelledby="${id}-title" class="blur-fade mx-auto max-w-4xl scroll-mt-16 px-6 py-16">
    <h2 id="${id}-title" class="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">${title}</h2>
    ${body}
  </section>`

const themeIcon = `
  <svg viewBox="0 0 24 24" class="theme-icon" aria-hidden="true">
    <mask id="moon-mask"><rect width="24" height="24" fill="#fff"/><circle class="moon-cut" cx="24" cy="0" r="8" fill="#000"/></mask>
    <circle class="sun-core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#moon-mask)"/>
    <g class="sun-rays" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/>
    </g>
  </svg>`

export const navbar = (brand, items) => `
  <header class="sticky top-0 z-40 border-b border-black/5 bg-white/60 backdrop-blur-md dark:border-white/10 dark:bg-[#05030f]/60">
    <nav aria-label="Navigasi utama" class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-3">
      <a href="#top" class="logo flex items-center gap-3" aria-label="${brand.name}, ke atas">
        <span class="type-live font-mono text-xl font-bold tracking-tight" id="nav-handle" aria-hidden="true"></span>
      </a>
      <ul class="order-last flex w-full gap-8 overflow-x-auto pb-1 text-sm font-medium md:order-none md:ml-auto md:w-auto md:pb-0">
        ${items.map(([id, label]) => `<li><a data-nav href="#${id}" class="nav-link whitespace-nowrap">${label}</a></li>`).join('')}
      </ul>
      <span class="hidden h-6 w-px bg-black/15 md:block dark:bg-white/15" aria-hidden="true"></span>
      <div class="ml-auto flex gap-2 md:ml-0">
        <button id="theme-toggle" type="button" class="theme-btn" title="Ganti tema">${themeIcon}</button>
      </div>
    </nav>
  </header>`

export const timelineItem = ({ title, place, period, note, type }) => `
  <li class="grid gap-1 border-t border-black/10 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 dark:border-white/10">
    <p class="text-sm text-neutral-500">${period}</p>
    <div>
      <h3 class="font-semibold">${title}</h3>
      <p class="${muted}">${place}${type ? ` <span class="ml-1 rounded-full bg-accent/15 px-2 py-0.5 text-xs text-accent">${type}</span>` : ''}</p>
      ${note ? `<p class="mt-1 text-sm text-neutral-500">${note}</p>` : ''}
    </div>
  </li>`

// Dipakai di marquee dan bagian Tech Stack. `i` mengatur jeda animasi muncul.
export const skillBadge = (name, i = 0) =>
  `<span class="chip pop" style="--i:${i}">${name}</span>`

const thumb = (title, image) => image
  ? `<img src="${image}" alt="Tampilan ${title}" loading="lazy" class="aspect-video w-full rounded-xl object-cover" />`
  : `<div class="thumb" aria-hidden="true"><i></i><i></i><i></i></div>`

export const projectCard = ({ title, desc, tech, demo, repo, image }) => `
  <article class="spot glass flex flex-col rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1">
    ${thumb(title, image)}
    <h3 class="text-grad mt-5 text-xl font-semibold">${title}</h3>
    <p class="mt-2 flex-1 ${muted}">${desc}</p>
    <ul class="mt-4 flex flex-wrap gap-2">
      ${tech.map((t) => `<li class="rounded-md bg-accent/10 px-2 py-0.5 text-xs">${t}</li>`).join('')}
    </ul>
    <div class="mt-5 flex gap-5 text-sm font-medium">
      <a class="${link}" href="${demo}" target="_blank" rel="noopener">Lihat demo</a>
      <a class="${link}" href="${repo}" target="_blank" rel="noopener">Kode di GitHub</a>
    </div>
  </article>`

export const tabButton = ({ id, label, iconName }, selected) => `
  <button role="tab" type="button" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${selected}" tabindex="${selected ? 0 : -1}" class="tab">
    ${icon(iconName, 'size-6')}<span>${label}</span>
  </button>`

export const tabPanel = (id, body, hidden) => `
  <div role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}" class="panel" ${hidden ? 'hidden' : ''}>${body}</div>`

export const contactLink = ({ label, url }) => `
  <a href="${url}" target="_blank" rel="noopener" aria-label="${label}" title="${label}" class="icon-link">
    ${icon(label.toLowerCase(), 'size-6')}
  </a>`

export const filterButton = (label, active) => `
  <button type="button" data-filter="${label}" aria-pressed="${active}"
    class="rounded-full border border-black/15 px-4 py-1.5 text-sm transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent dark:border-white/20">${label}</button>`

const field = 'w-full rounded-lg border border-black/15 bg-transparent px-4 py-2.5 dark:border-white/15'

export const contactForm = () => `
  <form id="contact-form" novalidate class="mt-12 grid max-w-xl gap-3">
    <label for="c-name" class="text-sm font-medium">Nama</label>
    <input id="c-name" name="name" autocomplete="name" required class="${field}" />
    <label for="c-email" class="text-sm font-medium">Email</label>
    <input id="c-email" name="email" type="email" autocomplete="email" required class="${field}" />
    <label for="c-message" class="text-sm font-medium">Pesan</label>
    <textarea id="c-message" name="message" rows="4" required class="${field}"></textarea>
    <button type="submit" class="btn-grad justify-self-start rounded-lg px-6 py-3 font-medium">Kirim lewat email</button>
    <p id="form-status" role="status" class="min-h-6 text-sm text-neutral-500"></p>
  </form>`

export const typedText = (text, { caret = false, delay = 0 } = {}) => `
  <span class="sr-only">${text}</span>
  <span class="type-box" aria-hidden="true">
    <span class="type-ghost">${text}</span>
    <span data-type="${text}" data-delay="${delay}" ${caret ? 'data-caret' : ''}></span>
  </span>`

const contextRow = (label, value) => `
  <div class="flex justify-between gap-4">
    <dt class="font-mono text-[11px] uppercase tracking-wider text-neutral-500">${label}</dt>
    <dd class="text-right text-sm">${value}</dd>
  </div>`

export const contextItem = ({ title, place, period, location }, i) => `
  <li class="border-t border-black/10 py-6 first:border-0 first:pt-0 dark:border-white/10">
    <h3 class="text-xl font-semibold">${typedText(title, { delay: i * 350 })}</h3>
    ${place ? `<p class="${muted} mt-1">${place}</p>` : ''}
    <dl class="mt-5 grid gap-2.5">${contextRow('Periode', period)}${contextRow('Lokasi', location)}</dl>
  </li>`

export const aboutSection = ({ statement, paragraphs, quote }, education) => `
  <section id="tentang" aria-labelledby="tentang-title" class="blur-fade mx-auto grid max-w-6xl scroll-mt-16 gap-12 px-6 py-20 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
    <aside aria-label="Pendidikan" class="self-start lg:sticky lg:top-24">
      <p class="font-mono text-xs uppercase tracking-[.35em] text-neutral-500">Pendidikan</p>
      <hr class="mb-8 mt-4 w-12 border-black/15 dark:border-white/20" />
      <ul>${education.map(contextItem).join('')}</ul>
    </aside>
    <div>
      <h2 id="tentang-title" class="text-2xl font-medium leading-snug sm:text-3xl">${typedText(statement, { caret: true })}</h2>
      <div class="mt-10 grid gap-5 text-lg leading-8 ${muted}">
        ${paragraphs.slice(0, 2).map((t) => `<p>${t}</p>`).join('')}
        <blockquote class="my-4 border-l border-black/15 py-3 pl-6 italic dark:border-white/20">
          <p>&ldquo;${quote.text}&rdquo;</p>
          <footer class="mt-2 text-right text-base">&mdash; ${quote.by}</footer>
        </blockquote>
        ${paragraphs.slice(2).map((t) => `<p>${t}</p>`).join('')}
      </div>
    </div>
  </section>`
