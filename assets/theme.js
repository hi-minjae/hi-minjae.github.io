const root = document.documentElement
const preference = matchMedia('(prefers-color-scheme: dark)')
function setTheme(mode) {
  root.dataset.themeSetting = mode
  root.dataset.theme = mode === 'system' ? (preference.matches ? 'dark' : 'light') : mode
}
let mode = 'system'
try { mode = localStorage.getItem('theme') || mode } catch {}
setTheme(mode)
preference.addEventListener('change', () => {
  if (root.dataset.themeSetting === 'system') setTheme('system')
})
