export function blurFade() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target) } })
  }, { threshold: 0.1 })
  document.querySelectorAll('.blur-fade').forEach((el) => io.observe(el))
}
