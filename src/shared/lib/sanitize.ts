const TAG_PATTERN = /<\/?[^>]+>/g

/** Strip markup from CMS-like strings before rendering as text. */
export function toPlainText(value: string): string {
  return value.replace(TAG_PATTERN, '').replace(/\s+/g, ' ').trim()
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}
