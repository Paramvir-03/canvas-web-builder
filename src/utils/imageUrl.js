/** Pull direct image URL from Google Images (imgres) wrapper links. */
function extractFromGoogleImgres(url) {
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`)
    if (!parsed.hostname.includes('google.')) return null
    if (!/\/imgres/i.test(parsed.pathname)) return null

    const imgurl = parsed.searchParams.get('imgurl')
    if (imgurl) return decodeURIComponent(imgurl)
  } catch {
    return null
  }
  return null
}

/** Trim, unwrap Google links, and add https:// when the protocol is omitted. */
export function normalizeImageUrl(url) {
  let trimmed = url.trim()
  if (!trimmed) return ''

  const fromGoogle = extractFromGoogleImgres(trimmed)
  if (fromGoogle) trimmed = fromGoogle

  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`
  }
  return trimmed
}

/** True if the URL looks like a direct image file (not a webpage). */
export function looksLikeDirectImageUrl(url) {
  if (!url) return false
  try {
    const pathname = new URL(url).pathname.toLowerCase()
    return /\.(avif|gif|jpe?g|png|svg|webp)(\?|$)/i.test(pathname)
  } catch {
    return false
  }
}
