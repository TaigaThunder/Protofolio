export function activeNav() {
  const links = [...document.querySelectorAll('[data-nav]')]
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      links.forEach((a) => a.toggleAttribute('data-active', a.hash === `#${target.id}`))
    })
  }, { rootMargin: '-40% 0px -55% 0px' })
  document.querySelectorAll('main section[id]').forEach((s) => io.observe(s))
}
