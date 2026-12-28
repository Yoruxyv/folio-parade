// The complete kit is present before this runs. Show a single group and figure.
// Credit, file and print source live together in the same figcaption.
const find = <T extends HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector))
const panels = find('[data-panel]')
const uses = find<HTMLButtonElement>('[data-use]')
const message = document.querySelector<HTMLElement>('[data-message]')!
const announce = (text: string) => { message.textContent = text }
let file = ''
let revision = 0

function show(panel: HTMLElement, preferred: string, notify = true) {
  revision++
  for (const other of panels) other.hidden = other !== panel
  for (const button of uses) button.setAttribute('aria-pressed', String(button.dataset.use === panel.dataset.panel))
  const figures = find('figure', panel)
  const selected = figures.find(image => image.dataset.asset === preferred) ?? figures[0]
  file = selected?.dataset.asset ?? ''
  for (const figure of figures) figure.hidden = figure !== selected
  for (const button of find('[data-pick]', panel)) {
    button.setAttribute('aria-pressed', String(button.dataset.pick === file))
  }
  for (const label of find('[data-copy] span')) label.textContent = 'Copy credit'
  if (notify) {
    const terms = panel.querySelector('[data-terms]')!.textContent
    const title = selected?.querySelector('strong')?.textContent
    announce((title ? title + '. ' : 'Permission required. ') + terms)
  }
}

for (const button of uses) {
  const panel = panels.find(group => group.dataset.panel === button.dataset.use)!
  button.addEventListener('click', () => show(panel, file))
}
for (const panel of panels) {
  for (const button of find('[data-pick]', panel)) {
    button.addEventListener('click', () => show(panel, button.dataset.pick!))
  }
}
for (const button of find('[data-copy]')) {
  const text = button.parentElement!.querySelector('[data-credit]')!
  const label = button.querySelector('span')!
  button.addEventListener('click', async () => {
    const token = ++revision
    try {
      await navigator.clipboard.writeText(text.textContent || '')
      if (token !== revision) return
      label.textContent = 'Copied'
      announce('Credit copied')
    } catch {
      if (token !== revision) return
      const range = document.createRange()
      range.selectNodeContents(text)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      label.textContent = 'Copy manually'
      announce('Clipboard unavailable. Copy the selected credit manually.')
    }
  })
}
document.querySelector('[data-print]')?.addEventListener('click', () => window.print())
show(panels[0], '', false)
for (const control of find('[data-print],[data-copy],[data-uses],[data-picks]')) control.hidden = false
document.documentElement.classList.add('ready')

// A failed preview should never strand a reviewer with a broken download.
for (const image of find<HTMLImageElement>('img')) {
  const failed = () => {
    if (image.hasAttribute('data-wordmark')) {
      image.replaceWith(image.alt)
      return
    }
    const figure = image.closest('figure')
    if (!figure) {
      image.hidden = true // Thumbnail buttons retain their visible titles.
      return
    }
    const fallback = document.createElement('p')
    const heading = document.createElement('strong')
    fallback.className = 'failed'
    heading.textContent = 'Preview unavailable'
    fallback.append(heading, image.alt)
    image.replaceWith(fallback)
    figure.querySelector<HTMLElement>('[data-download]')!.hidden = true
    figure.querySelector<HTMLElement>('[data-retry]')!.hidden = false
  }
  if (image.complete && !image.naturalWidth) failed()
  else image.addEventListener('error', failed, { once: true })
}
