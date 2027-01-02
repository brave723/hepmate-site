const menu = document.querySelector('.menu')
const links = document.querySelector('.links')
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', String(open))
  links.classList.toggle('open', open)
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')))
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})

const dialog = document.querySelector('dialog')
if (dialog) {
  const photo = dialog.querySelector('img')
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  document.querySelectorAll('.viewer').forEach((viewer) => {
    const device = viewer.querySelector('.device')
    const image = device.querySelector('img')
    const choices = [...viewer.querySelectorAll('[data-src]')]
    const select = (choice) => {
      choices.forEach((option) => option.setAttribute('aria-pressed', String(option === choice)))
      image.src = choice.dataset.src
      image.alt = choice.dataset.alt
      device.setAttribute('aria-label', device.getAttribute('aria-label').split(' · ')[0] + ' · ' + image.alt)
    }
    const move = (step) => {
      const index = choices.findIndex((option) => option.getAttribute('aria-pressed') === 'true')
      select(choices[(index + step + choices.length) % choices.length])
    }
    choices.forEach((option) => {
      option.addEventListener('click', () => select(option))
      option.addEventListener('keydown', (event) => {
        if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return
        event.preventDefault()
        move(event.key === 'ArrowRight' ? 1 : -1)
        viewer.querySelector('[aria-pressed=true]').focus()
      })
    })
    let start
    device.addEventListener(
      'touchstart',
      (event) => {
        start = event.touches[0]
      },
      { passive: true },
    )
    device.addEventListener(
      'touchend',
      (event) => {
        if (!start) return
        const dx = event.changedTouches[0].clientX - start.clientX
        const dy = event.changedTouches[0].clientY - start.clientY
        if (Math.abs(dx) > Math.max(48, Math.abs(dy))) move(dx < 0 ? 1 : -1)
        start = null
      },
      { passive: true },
    )
    viewer.querySelectorAll('.expand,.zoom').forEach((button) => {
      button.addEventListener('click', () => {
        photo.src = image.src
        photo.alt = image.alt
        dialog.showModal()
        dialog.scrollTop = 0
      })
    })
  })
}
