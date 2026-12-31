/**
 * Gets later sections ready while the visitor is still on the first one, so arriving there doesn't cause a pause.
 * It runs after the page has loaded and in idle moments, so it never competes with the first screen.
 */
export function warmUp() {
  const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 200))
  const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData

  const pictures = async () => {
    // One at a time: decoding them together would itself drop frames.
    for (const image of document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')) {
      image.loading = 'eager'
      await image.decode().catch(() => {})
      await new Promise<void>(done => idle(() => done()))
    }
  }

  /** The first turned letter, leaf clip or turned picture makes a browser build new graphics programs. Draw one of each, too small and faint to see. */
  const effects = () => {
    const box = document.createElement('div')
    box.setAttribute('aria-hidden', 'true')
    box.style.cssText = 'position:fixed;right:0;bottom:0;width:2px;height:2px;overflow:hidden;pointer-events:none;z-index:2;color:var(--color-canopy)'
    const photo = document.querySelector<HTMLImageElement>('[data-portrait] img')?.currentSrc
    const leaf = 'position:absolute;inset:0;clip-path:polygon(50% 0,100% 40%,70% 100%,20% 90%,0 30%)'
    const turned = 'position:absolute;inset:0;transform:rotate(9deg)'
    const letter = '<span class="display" style="display:inline-block;font-size:24px;transform:rotate(9deg)">a</span>'
    const picture = (style: string) => photo ? `<img alt="" src="${photo}" style="display:block;width:100%;height:100%;${style}">` : ''
    box.innerHTML = `
      <div class="gradient-field" style="${leaf};--field:var(--color-canopy);--glow-a:var(--color-canopy-a);--glow-b:var(--color-canopy-b)">${letter}</div>
      <div class="screen-field" style="${leaf};--screen:var(--screen-flame)">${letter}</div>
      <div style="${turned}"><div style="overflow:clip">${letter}</div><span style="opacity:0.5">a</span></div>
      <div style="${turned};clip-path:polygon(50% 0,100% 40%,70% 100%,20% 90%,0 30%);background:var(--color-sun)">${picture('')}</div>
      <div style="position:absolute;inset:0;perspective:1200px"><div style="${turned} rotateY(4deg);will-change:transform">${picture('border-radius:6px 1px')}</div></div>
      <div style="${leaf}"><div style="${turned}">${picture('border-radius:6px 1px')}</div></div>
      <svg viewBox="0 0 10 10" fill="none" stroke="red" style="position:absolute;inset:0;transform:scale(1.1)"><path d="M0 0L9 9" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0.4" opacity="0.7"/></svg>`
    document.body.append(box)
    setTimeout(() => box.remove(), 600)
  }

  const start = () => idle(() => {
    effects()
    if (!saveData) void pictures()
  })
  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })
}
