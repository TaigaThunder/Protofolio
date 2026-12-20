/** Tab yang dapat diakses keyboard: klik, panah kiri/kanan. */
export function tabs(list) {
  const items = [...list.querySelectorAll('[role="tab"]')]

  const select = (selected) => {
    items.forEach((tab) => {
      const on = tab === selected
      tab.setAttribute('aria-selected', on)
      tab.tabIndex = on ? 0 : -1
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on
    })
  }

  list.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]')
    if (tab) select(tab)
  })
  list.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    const i = items.indexOf(document.activeElement)
    if (!step || i < 0) return
    const next = items[(i + step + items.length) % items.length]
    next.focus()
    select(next)
  })
}
