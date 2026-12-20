const root = document.documentElement

function switchTheme(button) {
  const apply = () => {
    const dark = root.classList.toggle('dark')
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch (e) {}
    sync(button)
  }
  if (!document.startViewTransition) return apply()

  document.startViewTransition(apply)
}

function sync(button) {
  const dark = root.classList.contains('dark')
  button.setAttribute('aria-pressed', dark)
  button.setAttribute('aria-label', dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap')
}

export function initTheme() {
  const button = document.getElementById('theme-toggle')
  sync(button)
  button.addEventListener('click', () => switchTheme(button))
}
