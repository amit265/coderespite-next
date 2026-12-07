'use client'

import { useState, useMemo } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { parseCsv, csvToJsonObjects } from '@/lib/tools/csv'
import { Table, Trash2, Copy, Check } from 'lucide-react'

const SAMPLE_CSV =
  'id,name,role,location\n1,"Alex, Jr.",Staff Engineer,"San Francisco, CA"\n2,Jani Developer,Product Designer,"Remote"\n3,Amit Kumar,Architect,"Bengaluru, IN"'

export function CsvFormatterClient() {
  const [csv, setCsv] = useState(SAMPLE_CSV)
  const [copiedJson, setCopiedJson] = useState(false)

  const rows = useMemo(() => parseCsv(csv), [csv])

  const handleCopyJson = async () => {
    const objects = csvToJsonObjects(rows)
    try {
      await navigator.clipboard.writeText(JSON.stringify(objects, null, 2))
      setCopiedJson(true)
      setTimeout(() => setCopiedJson(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card className="flex flex-col h-[320px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="csv-input" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <Table className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              RAW_CSV_INPUT
            </label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setCsv(SAMPLE_CSV)}>
                Sample
              </Button>
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 text-destructive" onClick={() => setCsv('')}>
                <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="csv-input"
              value={csv}
              onChange={(e) => setCsv(e.target.value)}
              placeholder="Paste comma-separated values..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        {rows.length > 1 && (
          <Button variant="secondary" onClick={() => void handleCopyJson()} className="w-full h-10 text-xs font-semibold">
            {copiedJson ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
            {copiedJson ? 'Copied JSON Array' : 'Copy Rows as JSON'}
          </Button>
        )}
      </div>

      <div className="lg:col-span-7">
        <Card className="overflow-hidden">
          <CardHeader className="py-2.5 border-b border-border/40 bg-secondary/15">
            <span className="text-xs font-semibold font-mono">
              PREVIEW_TABLE ({Math.max(0, rows.length - 1)} data rows)
            </span>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto max-h-[380px]">
            {rows.length > 0 ? (
              <table className="w-full text-left border-collapse text-xs">
                <caption className="visually-hidden">Formatted CSV table preview</caption>
                <thead className="bg-secondary/30 border-b border-border/50">
                  <tr>
                    {rows[0].map((header, idx) => (
                      <th key={idx} scope="col" className="px-4 py-2.5 font-bold text-foreground whitespace-nowrap">
                        {header || `Column ${idx + 1}`}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(1).map((row, rIdx) => (
                    <tr key={rIdx} className="border-b border-border/20 hover:bg-secondary/15">
                      {rows[0].map((_, cIdx) => (
                        <td key={cIdx} className="px-4 py-2 text-muted-foreground font-mono whitespace-nowrap">
                          {row[cIdx] ?? ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="p-8 text-center text-xs text-muted-foreground">Paste CSV data on the left to inspect table rows.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
