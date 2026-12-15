const root = document.documentElement
function setTheme(mode) {
  root.dataset.themeSetting = mode
  root.dataset.theme = mode
}
let mode = 'light'
try { if (localStorage.getItem('theme') === 'dark') mode = 'dark' } catch {}
setTheme(mode)
