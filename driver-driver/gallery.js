const shots = document.getElementById('shots')
const preview = document.getElementById('preview')
const zoom = document.getElementById('zoom')
const dialog = document.querySelector('dialog')
const captions = [
  'Follow the three steps in Simple mode.',
  'Browse and compare builds in Advanced mode.',
  'Pin a working driver and log a test for each game.',
  'Look up what other players tried in EmuReady.',
  'Check for new versions of Driver Driver.'
]

shots.querySelectorAll('a').forEach((link, index) => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    shots.querySelector('[aria-current]').removeAttribute('aria-current')
    link.setAttribute('aria-current', 'true')
    preview.src = zoom.href = link.href
    preview.alt = link.dataset.alt
    document.getElementById('caption').textContent = captions[index]
  })
})

zoom.addEventListener('click', event => {
  if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const full = dialog.querySelector('img')
  full.src = preview.src
  full.alt = preview.alt
  document.getElementById('full-title').textContent = preview.alt
  dialog.showModal()
})
dialog.querySelector('button').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})
