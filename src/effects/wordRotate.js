export function wordRotate(el, words, ms = 2200) {
  let i = 0
  setInterval(() => {
    el.style.opacity = 0
    setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.style.opacity = 1 }, 300)
  }, ms)
}
