import { projectCard, filterButton } from '../components.js'
import { spotlight } from './spotlight.js'

const ALL = 'Semua'

export function projectFilter(projects) {
  const filters = document.getElementById('filters')
  const list = document.getElementById('projects')
  const categories = [ALL, ...new Set(projects.map((p) => p.category))]

  const show = (category) => {
    const visible = projects.filter((p) => category === ALL || p.category === category)
    list.innerHTML = visible.map(projectCard).join('')
    filters.innerHTML = categories.map((c) => filterButton(c, c === category)).join('')
    spotlight()
  }

  filters.addEventListener('click', (e) => {
    const button = e.target.closest('[data-filter]')
    if (button) show(button.dataset.filter)
  })
  show(ALL)
}
