export function generateLocalHeuristicFallback(
  toolSlug: string,
  input: string,
  mode?: string
): string {
  const lower = input.toLowerCase()
  const lines = input.split('\n').length

  switch (toolSlug) {
    case 'code-explainer': {
      const hasAsync = /async|await|promise|fetch/i.test(input)
      const hasLoop = /\b(for|while)\b|\.map\(|\.forEach\(|\.reduce\(/i.test(input)
      const hasTryCatch = /try\s*\{/.test(input)
      if (mode === 'review') {
        return `### Code Review (Local Static Analysis)
Analyzed **${lines} lines** locally. Add your free Groq API key above for full Llama 3.3 70B review.

#### Findings
- **Error Handling:** ${hasTryCatch ? 'Contains try/catch boundary; confirm caught errors are surfaced or typed properly.' : 'No explicit try/catch detected — guard network/JSON calls against thrown exceptions.'}
- **Async Execution:** ${hasAsync ? 'Uses asynchronous flow — consider AbortController cancellation or exponential backoff on retries.' : 'Synchronous execution path detected.'}
- **Complexity:** ${hasLoop ? 'Contains iteration — verify upper bounds and avoid nested O(N²) loops on large datasets.' : 'Constant-time O(1) control flow.'}`
      }
      return `### Code Explanation (Local Static Breakdown)
Analyzed **${lines} lines** locally. Configure a free Groq API key for line-by-line LLM explanations.

#### Structural Summary
- **Execution Model:** ${hasAsync ? 'Asynchronous coroutine (`async`/`await` or Promises) yielding while awaiting I/O.' : 'Synchronous sequential block.'}
- **Iteration:** ${hasLoop ? 'Iterates over inputs/retries using loop constructs.' : 'Direct single-pass evaluation without iteration.'}
- **Fault Tolerance:** ${hasTryCatch ? 'Wraps risky operations inside exception handling blocks.' : 'Consider validating inputs at entry boundaries.'}`
    }

    case 'bug-analyzer': {
      if (lower.includes('hydration')) {
        return `### Hydration Mismatch Diagnosis
- **Root Cause:** Server-rendered HTML differs from initial client render (e.g., \`Date.now()\`, \`window\`, or \`localStorage\` evaluated during render).
- **Quick Fix:** Defer browser-only checks to \`useEffect\` or \`useSyncExternalStore\`, and read our guide at \`/debug/react/hydration-error\`.`
      }
      if (lower.includes('cors') || lower.includes('access-control-allow-origin')) {
        return `### CORS Policy Diagnosis
- **Root Cause:** Server response lacks matching \`Access-Control-Allow-Origin\` / preflight \`OPTIONS\` headers for the browser origin.
- **Quick Fix:** Configure explicit origin allowlists in backend CORS headers. See \`/debug/web/cors-policy\`.`
      }
      return `### Stacktrace Triage (Local Heuristic)
- **Log Length:** ${lines} lines parsed.
- **Next Steps:** Check the first project-owned frame in the stacktrace, verify environment variables, and connect your Groq API key for deep LLM stacktrace analysis.`
    }

    case 'sql-generator': {
      const isMongo = mode === 'mongodb'
      if (isMongo) {
        return `### MongoDB Aggregation Draft (Heuristic)
\`\`\`javascript
db.orders.aggregate([
  { $match: { status: "completed" } },
  { $group: { _id: "$userId", totalSpent: { $sum: "$amount" } } },
  { $sort: { totalSpent: -1 } },
  { $limit: 10 }
]);
\`\`\`
Add a Groq API key to translate custom table schemas and edge-case filters dynamically.`
      }
      return `### PostgreSQL Query Draft (Heuristic)
\`\`\`sql
SELECT
  u.id,
  u.email,
  SUM(o.total) AS total_spent
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.status = 'completed'
GROUP BY u.id, u.email
ORDER BY total_spent DESC
LIMIT 10;
\`\`\`
Add a free Groq API key to generate queries tailored to your exact table definitions.`
    }

    case 'security-review': {
      const hasSqli = /query\s*\(.*\+|\$\{.*\}\s*from/i.test(input)
      const hasXss = /dangerouslySetInnerHTML|innerHTML|\.send\s*\(/i.test(input)
      return `### Security Scan (Local Heuristic)
- **SQL Injection Risk:** ${hasSqli ? 'HIGH — String concatenation detected near database query. Switch to parameterized placeholders (`$1`, `?`).' : 'No naive string-concatenated SQL detected.'}
- **XSS / HTML Sink Risk:** ${hasXss ? 'HIGH — Unescaped HTML output sink detected. Sanitize or render structured React text.' : 'No raw innerHTML sink detected.'}

Connect your Groq API key for full OWASP Top 10 deep auditing.`
    }

    case 'regex-generator': {
      let pat = '/^[a-zA-Z0-9_-]+$/'
      if (lower.includes('email')) pat = '/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/'
      else if (lower.includes('semver') || lower.includes('version')) pat = '/^v?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-[0-9A-Za-z.-]+)?$/'
      else if (lower.includes('url')) pat = '/^https?:\\/\\/[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}(\\/.*)?$/'
      return `### Generated Regex Pattern (Heuristic)
\`\`\`regex
${pat}
\`\`\`
Test this expression directly inside \`/tools/regex-tester\`, or add a Groq API key for custom multi-constraint regex synthesis.`
    }

    default:
      return `### Local Heuristic Preview (${toolSlug})
Processed **${input.trim().length} characters** (${lines} lines) locally.

- Configure a free Groq API key (via \`/dashboard\` or the **API Key** toggle above) to unlock live **Llama 3.3 70B** reasoning tailored specifically to your input.
- Your BYOK key stays inside browser \`localStorage\` and is never stored on CodeRespite servers.`
  }
}
