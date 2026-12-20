
/** Mengetik teks huruf demi huruf ke dalam elemen. Mengembalikan Promise yang selesai saat teks lengkap. */
export function typewriter(el, text, { speed = 90, delay = 0 } = {}) {
  return new Promise((resolve) => {
    let i = 0
    const tick = () => {
      el.textContent = text.slice(0, ++i)
      if (i < text.length) setTimeout(tick, speed + Math.random() * 50)
      else resolve()
    }
    setTimeout(tick, delay)
  })
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Mengetik, menahan, menghapus, lalu mengulang tanpa henti. `onFirst` dipanggil setelah ketikan pertama selesai. */
export async function typeLoop(el, text, { speed = 85, hold = 2600, onFirst } = {}) {
  await typewriter(el, text, { speed, delay: 700 })
  onFirst?.()
  while (true) {
    await wait(hold)
    for (let i = text.length - 1; i >= 0; i--) {
      el.textContent = text.slice(0, i)
      await wait(38)
    }
    await wait(450)
    await typewriter(el, text, { speed })
  }
}

/** Mengetik setiap elemen [data-type] satu kali, saat kotaknya pertama terlihat. */
export function typeOnView(root = document) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      observer.unobserve(target)
      const slot = target.querySelector('[data-type]')
      slot.classList.add('type-live')
      typewriter(slot, slot.dataset.type, { speed: slot.dataset.type.length > 40 ? 6 : 40, delay: Number(slot.dataset.delay) })
        .then(() => { if (!('caret' in slot.dataset)) slot.classList.remove('type-live') })
    })
  }, { threshold: 0.5 })
  root.querySelectorAll('[data-type]').forEach((slot) => observer.observe(slot.closest('.type-box')))
}
