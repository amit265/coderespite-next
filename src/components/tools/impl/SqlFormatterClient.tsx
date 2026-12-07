'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { FileSpreadsheet, Play, Trash2, Check, Copy } from 'lucide-react'

const SAMPLE_SQL =
  'select u.id, u.email, count(o.id) as order_count, sum(o.total) as spent from users u left join orders o on u.id = o.user_id where u.active = true and o.status = "completed" group by u.id, u.email having sum(o.total) > 100 order by spent desc limit 25;'

function formatSqlQuery(input: string): string {
  let formatted = input.trim().replace(/\s+/g, ' ')
  const keywords = [
    'select', 'distinct', 'from', 'where', 'group by', 'order by', 'limit', 'offset',
    'left outer join', 'right outer join', 'left join', 'right join', 'inner join', 'join',
    'on', 'and', 'or', 'having', 'insert into', 'values', 'update', 'set', 'delete from',
    'as', 'desc', 'asc', 'union all', 'union',
  ]

  keywords.forEach((kw) => {
    const regex = new RegExp(`\\b${kw.replace(/\s+/g, '\\s+')}\\b`, 'gi')
    formatted = formatted.replace(regex, kw.toUpperCase())
  })

  const newlineClauses = [
    'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT', 'OFFSET',
    'LEFT OUTER JOIN', 'RIGHT OUTER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'JOIN',
    'VALUES', 'SET', 'UNION ALL', 'UNION',
  ]
  newlineClauses.forEach((clause) => {
    const regex = new RegExp(`\\s+${clause}\\b`, 'g')
    formatted = formatted.replace(regex, `\n${clause}`)
  })

  formatted = formatted.replace(/\s+(AND|OR)\b/g, '\n  $1')
  return formatted
}

export function SqlFormatterClient() {
  const [sql, setSql] = useState('')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const handleFormat = () => {
    if (!sql.trim()) {
      setResult('')
      return
    }
    setResult(formatSqlQuery(sql))
    analytics.trackEvent('tool_run', { tool: 'sql-formatter' })
  }

  const handleCopy = async () => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="flex flex-col h-[380px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="sql-input" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileSpreadsheet className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              RAW_SQL_QUERY
            </label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setSql(SAMPLE_SQL)}>
                Sample
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-[10px] px-2 text-destructive"
                onClick={() => {
                  setSql('')
                  setResult('')
                }}
              >
                <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="sql-input"
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              placeholder="Paste raw SQL query..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[380px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="sql-output" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              FORMATTED_SQL
            </label>
            {result && (
              <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2.5" onClick={() => void handleCopy()}>
                {copied ? <Check className="mr-1 h-3 w-3 text-emerald-500" /> : <Copy className="mr-1 h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-0 bg-black/10">
            <textarea
              id="sql-output"
              readOnly
              value={result}
              placeholder="Beautified SQL displays here..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed text-emerald-700 dark:text-emerald-400"
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <Button onClick={handleFormat} className="h-10 px-6 text-xs font-semibold">
        <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        Format SQL Query
      </Button>
    </div>
  )
}
