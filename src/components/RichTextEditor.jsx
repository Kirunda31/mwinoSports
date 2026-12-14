import { useRef } from 'react'

export function RichTextEditor({ value, onChange, required = false }) {
  const input = useRef(null)
  function wrapSelection(before, after = before) {
    const element = input.current
    if (!element) return
    const start = element.selectionStart
    const end = element.selectionEnd
    const selected = value.slice(start, end) || 'text'
    const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`
    onChange(next)
    requestAnimationFrame(() => { element.focus(); element.setSelectionRange(start + before.length, start + before.length + selected.length) })
  }
  function prefixLine(prefix) {
    const element = input.current
    if (!element) return
    const start = element.selectionStart
    const lineStart = value.lastIndexOf('\n', start - 1) + 1
    const next = `${value.slice(0, lineStart)}${prefix}${value.slice(lineStart)}`
    onChange(next)
    requestAnimationFrame(() => { element.focus(); element.setSelectionRange(start + prefix.length, start + prefix.length) })
  }
  const control = 'min-h-10 rounded-lg border border-border-subtle bg-white px-3 text-sm font-semibold hover:bg-brand-grey focus-visible:outline-2 focus-visible:outline-brand-red'
  return <div className="overflow-hidden rounded-xl border border-border-subtle"><div className="flex flex-wrap gap-2 border-b border-border-subtle bg-brand-grey p-2" aria-label="Story formatting"><button type="button" className={control} onClick={() => wrapSelection('**')}>Bold</button><button type="button" className={control} onClick={() => wrapSelection('*')}>Italic</button><button type="button" className={control} onClick={() => prefixLine('## ')}>Heading</button><button type="button" className={control} onClick={() => prefixLine('- ')}>Bullet</button></div><textarea ref={input} required={required} rows={12} value={value} onChange={(event) => onChange(event.target.value)} className="block w-full resize-y border-0 px-4 py-3 font-normal focus:ring-0" aria-describedby="story-format-help" /><p id="story-format-help" className="bg-white px-4 pb-3 text-xs font-normal text-muted-dark">Supports bold, italic, headings, and bullet lists.</p></div>
}
