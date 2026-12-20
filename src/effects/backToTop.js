export function backToTop(button) {
  const toggle = () => { button.hidden = scrollY < 600 }
  addEventListener('scroll', toggle, { passive: true })
  button.addEventListener('click', () => scrollTo({ top: 0 }))
  toggle()
}
