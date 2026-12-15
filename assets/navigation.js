document.querySelector('#light-toggle').onclick = () => {
  const next = {light:'dark', dark:'light'}[root.dataset.themeSetting]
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
}
const panels = [...document.querySelectorAll('[data-panel]')]
function selectPanel() {
  const target = document.getElementById(location.hash.slice(1))
  const panel = target?.closest('[data-panel]') || panels[0]
  panels.forEach(item => item.hidden = item !== panel)
  links.forEach(link => {
    const active = link.hash === '#' + panel.dataset.panel
    link.parentElement.classList.toggle('active', active)
    if (active) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  })
  if (target && target.id !== panel.dataset.panel && panel.contains(target)) target.scrollIntoView()
  else window.scrollTo(0, 0)
  update()
}
addEventListener('hashchange', selectPanel)
selectPanel()
addEventListener('scroll', update, {passive:true})
addEventListener('resize', update)
addEventListener('load', update)
new ResizeObserver(update).observe(bar)
update()

const emailToggle = document.getElementById('email-toggle')
const emailPanel = document.getElementById('email-panel')
const copyEmail = document.getElementById('copy-email')
emailToggle.addEventListener('click', event => {
  event.preventDefault()
  emailPanel.hidden = !emailPanel.hidden
  emailToggle.setAttribute('aria-expanded', String(!emailPanel.hidden))
  copyEmail.textContent = 'Copy'
  update()
})
copyEmail.onclick = async () => {
  const address = emailPanel.querySelector('a')
  try {
    await navigator.clipboard.writeText(address.textContent)
    copyEmail.textContent = 'Copied!'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(address)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copyEmail.textContent = 'Selected'
  }
}
