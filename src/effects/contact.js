/** Validasi form kontak lalu membuka aplikasi email dengan isi yang sudah terisi. */
export function initContact(email) {
  const form = document.getElementById('contact-form')
  const status = document.getElementById('form-status')

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    if (!form.checkValidity() || !data.name.trim() || !data.message.trim()) {
      status.textContent = 'Isi semua kolom dengan benar, termasuk format email.'
      return
    }
    const subject = encodeURIComponent(`Pesan dari ${data.name}`)
    const body = encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`)
    location.href = `mailto:${email}?subject=${subject}&body=${body}`
    status.textContent = 'Membuka aplikasi email. Tekan kirim di sana.'
  })
}
