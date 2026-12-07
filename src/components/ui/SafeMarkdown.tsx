import { Fragment, type ReactNode } from 'react'

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim().toLowerCase()
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/')
  )
}

export function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens: ReactNode[] = []
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index))
    }

    if (match[2] && match[3]) {
      const label = match[2]
      const href = match[3]
      if (isSafeUrl(href)) {
        tokens.push(
          <a
            key={match.index}
            href={href}
            target={href.startsWith('/') ? undefined : '_blank'}
            rel={href.startsWith('/') ? undefined : 'noopener noreferrer'}
            className="text-primary underline hover:opacity-80"
          >
            {label}
          </a>
        )
      } else {
        tokens.push(label)
      }
    } else if (match[4]) {
      tokens.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded bg-secondary font-mono text-xs text-foreground"
        >
          {match[4]}
        </code>
      )
    } else if (match[5]) {
      tokens.push(<strong key={match.index} className="text-foreground font-semibold">{match[5]}</strong>)
    } else if (match[6]) {
      tokens.push(<em key={match.index}>{match[6]}</em>)
    }

    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex))
  }

  return tokens
}

export function SafeMarkdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      blocks.push(
        <div key={`code-${i}`} className="my-3 rounded-lg bg-black/70 border border-border/30 overflow-hidden">
          {lang && (
            <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border/20">
              {lang}
            </div>
          )}
          <pre className="p-3 font-mono text-xs text-emerald-400 overflow-x-auto leading-relaxed">
            <code>{codeLines.join('\n')}</code>
          </pre>
        </div>
      )
      i++
      continue
    }

    if (line.startsWith('#### ')) {
      blocks.push(
        <h4 key={`h4-${i}`} className="text-sm font-bold mt-4 mb-1.5 text-foreground">
          {renderInlineMarkdown(line.slice(5))}
        </h4>
      )
      i++
      continue
    }
    if (line.startsWith('### ')) {
      blocks.push(
        <h3 key={`h3-${i}`} className="text-base font-bold mt-4 mb-2 text-foreground">
          {renderInlineMarkdown(line.slice(4))}
        </h3>
      )
      i++
      continue
    }
    if (line.startsWith('## ')) {
      blocks.push(
        <h2 key={`h2-${i}`} className="text-lg font-bold mt-5 mb-2 text-foreground">
          {renderInlineMarkdown(line.slice(3))}
        </h2>
      )
      i++
      continue
    }
    if (line.startsWith('# ')) {
      blocks.push(
        <h1 key={`h1-${i}`} className="text-xl font-bold mt-4 mb-3 text-foreground">
          {renderInlineMarkdown(line.slice(2))}
        </h1>
      )
      i++
      continue
    }
    if (line.startsWith('> ')) {
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="border-l-4 border-primary pl-4 italic text-muted-foreground my-3"
        >
          {renderInlineMarkdown(line.slice(2))}
        </blockquote>
      )
      i++
      continue
    }
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ') || line.trim().startsWith('• ')) {
      const items: string[] = []
      while (
        i < lines.length &&
        (lines[i].trim().startsWith('- ') ||
          lines[i].trim().startsWith('* ') ||
          lines[i].trim().startsWith('• '))
      ) {
        items.push(lines[i].trim().slice(2))
        i++
      }
      blocks.push(
        <ul key={`ul-${i}`} className="list-disc pl-5 space-y-1.5 my-2">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      )
      continue
    }
    if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''))
        i++
      }
      blocks.push(
        <ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1.5 my-2">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      )
      continue
    }
    if (line.trim() === '---') {
      blocks.push(<hr key={`hr-${i}`} className="border-border/50 my-4" />)
      i++
      continue
    }
    if (!line.trim()) {
      i++
      continue
    }

    blocks.push(
      <p key={`p-${i}`} className="my-2 leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    )
    i++
  }

  return <Fragment>{blocks}</Fragment>
}
