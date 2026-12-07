export function parseCsv(raw: string): string[][] {
  const rows: string[][] = []
  let currentRow: string[] = []
  let currentCell = ''
  let inQuotes = false

  const input = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim()
  if (!input) return []

  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    const next = input[i + 1]

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"'
        i++
      } else if (ch === '"') {
        inQuotes = false
      } else {
        currentCell += ch
      }
    } else {
      if (ch === '"') {
        inQuotes = true
      } else if (ch === ',') {
        currentRow.push(currentCell.trim())
        currentCell = ''
      } else if (ch === '\n') {
        currentRow.push(currentCell.trim())
        rows.push(currentRow)
        currentRow = []
        currentCell = ''
      } else {
        currentCell += ch
      }
    }
  }

  currentRow.push(currentCell.trim())
  rows.push(currentRow)

  return rows
}

export function csvToJsonObjects(rows: string[][]): Array<Record<string, string>> {
  if (rows.length < 2) return []
  const headers = rows[0]
  return rows.slice(1).map((row) => {
    const record: Record<string, string> = {}
    headers.forEach((h, idx) => {
      record[h || `col_${idx + 1}`] = row[idx] ?? ''
    })
    return record
  })
}
