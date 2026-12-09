// Turns [[Placeholder text]] inside translated copy into a visibly marked, editable placeholder.
export function renderPh(text) {
  return String(text).split(/(\[\[.+?\]\])/g).map((part, i) => {
    const m = part.match(/^\[\[(.+)\]\]$/)
    return m ? <mark key={i} className="ph">[{m[1]}]</mark> : part
  })
}
