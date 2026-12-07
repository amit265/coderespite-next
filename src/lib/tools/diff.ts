export interface DiffRow {
  type: 'unchanged' | 'added' | 'removed'
  content: string
  leftLine: number | null
  rightLine: number | null
}

export function computeLineDiff(
  originalText: string,
  modifiedText: string,
  ignoreTrailingWhitespace = false
): DiffRow[] {
  const left = originalText.split('\n')
  const right = modifiedText.split('\n')

  const normalize = (s: string) => (ignoreTrailingWhitespace ? s.trimEnd() : s)

  const m = left.length
  const n = right.length

  // Guard huge inputs against O(m*n) memory blowup
  if (m * n > 400_000) {
    const rows: DiffRow[] = []
    const maxLen = Math.max(m, n)
    for (let i = 0; i < maxLen; i++) {
      if (i < m && i < n && normalize(left[i]) === normalize(right[i])) {
        rows.push({ type: 'unchanged', content: right[i], leftLine: i + 1, rightLine: i + 1 })
      } else {
        if (i < m) rows.push({ type: 'removed', content: left[i], leftLine: i + 1, rightLine: null })
        if (i < n) rows.push({ type: 'added', content: right[i], leftLine: null, rightLine: i + 1 })
      }
    }
    return rows
  }

  // Standard DP LCS table
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (normalize(left[i]) === normalize(right[j])) {
        dp[i][j] = 1 + dp[i + 1][j + 1]
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1])
      }
    }
  }

  const rows: DiffRow[] = []
  let i = 0
  let j = 0

  while (i < m && j < n) {
    if (normalize(left[i]) === normalize(right[j])) {
      rows.push({
        type: 'unchanged',
        content: right[j],
        leftLine: i + 1,
        rightLine: j + 1,
      })
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({
        type: 'removed',
        content: left[i],
        leftLine: i + 1,
        rightLine: null,
      })
      i++
    } else {
      rows.push({
        type: 'added',
        content: right[j],
        leftLine: null,
        rightLine: j + 1,
      })
      j++
    }
  }

  while (i < m) {
    rows.push({ type: 'removed', content: left[i], leftLine: i + 1, rightLine: null })
    i++
  }

  while (j < n) {
    rows.push({ type: 'added', content: right[j], leftLine: null, rightLine: j + 1 })
    j++
  }

  return rows
}
