const assets = import.meta.glob('../assets/*.{png,webp}', { eager: true, import: 'default', query: '?url' })

export function getAsset(name: string) {
  const image = assets[`../assets/${name}.png`] ?? assets[`../assets/${name}.webp`]
  return String(image ?? '')
}
