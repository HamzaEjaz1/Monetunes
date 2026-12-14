/** Serve a Contentful asset near the size it is actually displayed. */
export function optimizedImage(src: string, width: number, quality = 70) {
  if (!src.includes('images.ctfassets.net')) return src
  const join = src.includes('?') ? '&' : '?'
  return `${src}${join}w=${width}&fm=webp&q=${quality}`
}
