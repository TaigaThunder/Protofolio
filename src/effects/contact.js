export function initContact(email) {
  const form = document.getElementById('contact-form')
  const status = document.getElementById('form-status')
  const encode = encodeURIComponent

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    if (!form.checkValidity() || !data.name.trim() || !data.message.trim()) {
      status.textContent = 'Isi semua kolom dengan benar, termasuk format email.'
      return
    }

    const subject = `Pesan dari ${data.name}`
    const body = `${data.message}\n\n${data.name} (${data.email})`
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encode(email)}&su=${encode(subject)}&body=${encode(body)}`
    const mailto = `mailto:${email}?subject=${encode(subject)}&body=${encode(body)}`

    window.open(gmail, '_blank', 'noopener,noreferrer')

    const fallback = Object.assign(document.createElement('a'), {
      href: mailto,
      textContent: 'buka di aplikasi email',
      className: 'underline text-accent',
    })
    status.replaceChildren('Gmail dibuka di tab baru. Tekan kirim di sana. Tidak memakai Gmail? ', fallback)
  })
}
