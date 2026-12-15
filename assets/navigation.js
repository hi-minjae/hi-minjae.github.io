document.querySelector('#light-toggle').onclick = () => {
  const next = {system:'light', light:'dark', dark:'system'}[root.dataset.themeSetting]
  setTheme(next)
  try { localStorage.setItem('theme', next) } catch {}
}
const toggle = document.querySelector('.navbar-toggler')
const menu = document.querySelector('#navbarNav')
const bar = document.querySelector('#navbar')
const progress = document.querySelector('#progress')
const links = [...menu.querySelectorAll('a')]
function showMenu(open) {
  menu.classList.toggle('show', open)
  toggle.classList.toggle('collapsed', !open)
  toggle.setAttribute('aria-expanded', String(open))
}
toggle.onclick = () => showMenu(!menu.classList.contains('show'))
links.forEach(link => link.onclick = () => showMenu(false))
function update() {
  progress.style.top = bar.offsetHeight + 'px'
  progress.max = Math.max(1, root.scrollHeight - innerHeight)
  progress.value = scrollY
  const active = links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 96).pop() || links[0]
  links.forEach(link => link.parentElement.classList.toggle('active', link === active))
}
addEventListener('scroll', update, {passive:true})
addEventListener('resize', update)
addEventListener('load', update)
new ResizeObserver(update).observe(bar)
update()
