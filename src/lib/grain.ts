const SIZE = 256

/** Makes one tile of film grain for every gradient on the site (see `gradient-field` in index.css). Nothing to download. */
export function makeGrain() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const context = canvas.getContext('2d')
  if (!context) return
  const tile = context.createImageData(SIZE, SIZE)
  for (let i = 0; i < tile.data.length; i += 4) {
    // Two rolls make a softer spread than one: mostly faint specks, a few strong ones.
    const value = Math.random() + Math.random() - 1
    tile.data.fill(value > 0 ? 255 : 20, i, i + 3)
    tile.data[i + 3] = Math.abs(value) * (value > 0 ? 58 : 44)
  }
  context.putImageData(tile, 0, 0)
  // A short blob address, not the image data itself: browsers re-read custom properties on every restyle.
  canvas.toBlob(blob => {
    if (blob) document.documentElement.style.setProperty('--grain', `url(${URL.createObjectURL(blob)})`)
  })
}
