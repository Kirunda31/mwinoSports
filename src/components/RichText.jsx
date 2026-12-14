function inlineText(text, keyPrefix) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean).map((part, index) => {
    const key = `${keyPrefix}-${index}`
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={key}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*')) return <em key={key}>{part.slice(1, -1)}</em>
    if (part.startsWith('`') && part.endsWith('`')) return <code key={key} className="rounded bg-brand-grey px-1">{part.slice(1, -1)}</code>
    return part
  })
}

export function RichText({ value = '' }) {
  const lines = value.split('\n')
  const blocks = []
  let paragraph = []
  let list = []
  function flushParagraph() {
    if (paragraph.length) blocks.push(<p key={`p-${blocks.length}`}>{inlineText(paragraph.join(' '), `p-${blocks.length}`)}</p>)
    paragraph = []
  }
  function flushList() {
    if (list.length) blocks.push(<ul key={`ul-${blocks.length}`} className="list-disc pl-6">{list.map((item, index) => <li key={index}>{inlineText(item, `li-${index}`)}</li>)}</ul>)
    list = []
  }
  lines.forEach((line) => {
    if (!line.trim()) { flushParagraph(); flushList(); return }
    if (line.startsWith('- ')) { flushParagraph(); list.push(line.slice(2)); return }
    flushList()
    if (line.startsWith('## ')) { flushParagraph(); blocks.push(<h2 key={`h-${blocks.length}`} className="font-display text-headline-md font-bold text-brand-black">{inlineText(line.slice(3), `h-${blocks.length}`)}</h2>); return }
    paragraph.push(line)
  })
  flushParagraph(); flushList()
  return <div className="flex flex-col gap-4">{blocks}</div>
}
