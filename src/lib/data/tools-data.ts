import type { FAQItem, ToolExample } from '@/lib/types'

export type ToolCategory =
  | 'Formatting & Data'
  | 'Security & Encoding'
  | 'Web & CSS'
  | 'SEO & Sitemaps'
  | 'Media & SVG'

export interface ToolRegistryItem {
  slug: string
  href: string
  title: string
  shortTitle: string
  description: string
  metaDescription: string
  category: ToolCategory
  topics: string[]
  keywords: string[]
  color: string
  seoIntro: string
  howToUse: string[]
  examples: ToolExample[]
  faqs: FAQItem[]
  relatedSlugs: string[]
}

export const TOOLS_REGISTRY: ToolRegistryItem[] = [
  {
    slug: 'json-formatter',
    href: '/tools/json-formatter',
    title: 'JSON Formatter & Validator',
    shortTitle: 'JSON Formatter',
    description:
      'Format, validate, beautify, and minify raw JSON data with real-time syntax error detection.',
    metaDescription:
      'Free online JSON Formatter, Validator, and Minifier. Pretty-print JSON with 2 or 4 spaces, detect syntax errors, and share links 100% locally.',
    category: 'Formatting & Data',
    topics: ['javascript', 'typescript', 'nodejs'],
    keywords: ['json formatter', 'json validator', 'pretty print json', 'json minifier'],
    color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    seoIntro:
      'JSON (JavaScript Object Notation) powers REST APIs, configuration files, and NoSQL databases. Minified or malformed JSON payloads are hard to inspect manually. This tool parses payloads locally via native JSON.parse() and formats them with 2-space, 4-space, or compact minification without sending sensitive payloads to any server.',
    howToUse: [
      'Paste raw or minified JSON into the input editor or click Sample.',
      'Choose Format (2 Spaces), Format (4 Spaces), or Minify.',
      'Inspect line-specific validation errors or copy and share the formatted result.',
    ],
    examples: [
      {
        title: 'API Response Formatting',
        input: '{"status":"ok","user":{"id":42,"roles":["admin","editor"]}}',
        note: 'Pretty-prints nested objects and arrays for rapid debugging.',
      },
    ],
    faqs: [
      {
        question: 'Does this JSON formatter send my API data to a server?',
        answer:
          'No. All JSON parsing, validation, and formatting execute inside your browser using JavaScript.',
      },
      {
        question: 'Why does JSON fail on trailing commas or single quotes?',
        answer:
          'Strict RFC 8259 JSON requires double-quoted keys/strings and forbids trailing commas after the final array or object element.',
      },
    ],
    relatedSlugs: ['/tools/jwt-decoder', '/tools/yaml-formatter', '/tools/csv-formatter', '/ai/api-docs'],
  },
  {
    slug: 'jwt-decoder',
    href: '/tools/jwt-decoder',
    title: 'JWT Decoder & Inspector',
    shortTitle: 'JWT Decoder',
    description:
      'Inspect JWT headers, claims payloads, expiration status, and verify HS256/HS384/HS512 signatures locally.',
    metaDescription:
      'Decode JSON Web Tokens (JWT) offline in your browser. Inspect header, claims, exp/iat timestamps, and verify HMAC signatures via Web Crypto.',
    category: 'Security & Encoding',
    topics: ['security', 'javascript', 'nodejs'],
    keywords: ['jwt decoder', 'decode json web token', 'jwt debugger', 'jwt verify hs256'],
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    seoIntro:
      'JSON Web Tokens (JWT) encode stateless authentication claims in three Base64URL-encoded segments: Header, Payload, and Signature. Because JWT payloads are Base64URL-encoded rather than encrypted, anyone with the token can inspect claims—yet pasting production tokens into remote servers risks credential leaks. CodeRespite decodes and optionally verifies HMAC signatures strictly inside your browser via Web Crypto.',
    howToUse: [
      'Paste a three-part JWT string (header.payload.signature).',
      'Inspect decoded JSON headers, claims, and human-readable iat/exp timestamps.',
      'Optionally enter an HMAC secret to cryptographically verify HS256/HS384/HS512 signatures locally.',
    ],
    examples: [
      {
        title: 'Inspecting Expired Access Tokens',
        input: 'header.payload.signature',
        note: 'Check exp vs current UTC time immediately to diagnose 401 Unauthorized responses.',
      },
    ],
    faqs: [
      {
        question: 'Can decoding a JWT reveal if the signature is valid?',
        answer:
          'Decoding only reads the Base64URL header and payload. Cryptographic verification requires the HMAC secret or asymmetric public key.',
      },
      {
        question: 'Is it safe to paste production JWTs here?',
        answer:
          'All decoding and Web Crypto verification run client-side with zero network transmission.',
      },
    ],
    relatedSlugs: ['/tools/base64', '/tools/timestamp', '/tools/hash-generator', '/ai/security-review'],
  },
  {
    slug: 'uuid-generator',
    href: '/tools/uuid-generator',
    title: 'UUID v4 Generator',
    shortTitle: 'UUID Generator',
    description:
      'Generate cryptographically secure bulk RFC 4122 v4 UUIDs using Web Crypto APIs.',
    metaDescription:
      'Generate 1 to 100 cryptographically secure RFC 4122 v4 UUIDs instantly in your browser with uppercase, hyphenless, and brace formatting options.',
    category: 'Security & Encoding',
    topics: ['javascript', 'mongodb', 'nodejs'],
    keywords: ['uuid generator', 'uuid v4', 'guid generator', 'bulk uuid'],
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    seoIntro:
      'Universally Unique Identifiers (UUID v4) provide 122 bits of randomness for distributed primary keys, request correlation IDs, and idempotency tokens without central coordination. This generator uses crypto.randomUUID() and crypto.getRandomValues() for true cryptographic randomness.',
    howToUse: [
      'Select how many UUIDs to generate (1–100).',
      'Toggle uppercase, no-hyphens, or curly-brace formatting.',
      'Click Generate and copy the full batch in one click.',
    ],
    examples: [
      {
        title: 'Standard RFC 4122 v4',
        input: 'count=1',
        output: '550e8400-e29b-41d4-a716-446655440000',
      },
    ],
    faqs: [
      {
        question: 'Does this use Math.random() or cryptographic randomness?',
        answer:
          'It uses Web Crypto (crypto.randomUUID / crypto.getRandomValues) for RFC 4122 v4 entropy.',
      },
    ],
    relatedSlugs: ['/tools/password-generator', '/tools/hash-generator', '/ai/sql-generator'],
  },
  {
    slug: 'password-generator',
    href: '/tools/password-generator',
    title: 'Cryptographic Password Generator',
    shortTitle: 'Password Generator',
    description:
      'Generate high-entropy customizable passwords with live Shannon entropy ratings via Web Crypto.',
    metaDescription:
      'Free cryptographically secure password generator with real-time entropy bit rating, length slider (8–64), and character set controls.',
    category: 'Security & Encoding',
    topics: ['security', 'javascript'],
    keywords: ['password generator', 'strong password generator', 'entropy calculator'],
    color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    seoIntro:
      'Strong credentials require uniform cryptographic randomness and high entropy pools. Using window.crypto.getRandomValues(), this generator builds passwords locally and calculates exact bit entropy (L * log2(R)).',
    howToUse: [
      'Set desired password length between 8 and 64 characters.',
      'Select uppercase, lowercase, digits, and symbol groups.',
      'Review the bit-entropy rating and copy the generated secret.',
    ],
    examples: [
      {
        title: '24-Character Production API Secret',
        input: 'length=24, all character classes enabled',
        note: 'Produces >150 bits of entropy for high-security accounts.',
      },
    ],
    faqs: [
      {
        question: 'How many bits of entropy is considered strong?',
        answer:
          '80+ bits is strong against brute-force attacks, while 128+ bits is recommended for machine secrets and root credentials.',
      },
    ],
    relatedSlugs: ['/tools/hash-generator', '/tools/uuid-generator', '/ai/security-review'],
  },
  {
    slug: 'qr-generator',
    href: '/tools/qr-generator',
    title: 'Offline QR Code Generator',
    shortTitle: 'QR Code Generator',
    description:
      'Generate crisp SVG & PNG QR codes 100% locally in your browser without sending links to external APIs.',
    metaDescription:
      'Create custom SVG and PNG QR codes offline in your browser. Zero server tracking, custom colors, and instant download.',
    category: 'Media & SVG',
    topics: ['javascript', 'seo'],
    keywords: ['qr code generator', 'svg qr generator', 'offline qr code maker'],
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    seoIntro:
      'Share staging URLs, Wi-Fi configurations, app store links, or authentication URIs without leaking URLs to third-party image APIs. Our QR encoder builds the matrix and Reed-Solomon error correction directly in TypeScript and exports both vector SVG and raster PNG.',
    howToUse: [
      'Enter any URL, text snippet, or URI payload.',
      'Adjust resolution size and foreground/background colors.',
      'Download as crisp SVG or high-DPI PNG.',
    ],
    examples: [
      {
        title: 'App Deep Link QR',
        input: 'https://coderespite.in/apps',
        note: 'Encodes UTF-8 payloads cleanly with Level M error correction.',
      },
    ],
    faqs: [
      {
        question: 'Why generate QR codes locally instead of using an external API?',
        answer:
          'Local generation preserves privacy for internal staging URLs and private tokens while producing crisp scalable SVG output.',
      },
    ],
    relatedSlugs: ['/tools/svg-optimizer', '/tools/url-encoder-decoder', '/apps'],
  },
  {
    slug: 'base64',
    href: '/tools/base64',
    title: 'Base64 Encoder & Decoder',
    shortTitle: 'Base64 Converter',
    description:
      'UTF-8 safe Base64 encoding and decoding for strings, HTTP Basic Auth headers, and data payloads.',
    metaDescription:
      'Free UTF-8 safe Base64 encoder and decoder. Encode text with Unicode/emojis to Base64 or decode Base64 strings instantly in your browser.',
    category: 'Security & Encoding',
    topics: ['javascript', 'security'],
    keywords: ['base64 encode', 'base64 decode', 'utf8 base64 converter'],
    color: 'text-teal-500 bg-teal-500/10 border-teal-500/20',
    seoIntro:
      'Standard browser window.btoa() throws exceptions on Unicode characters outside Latin-1. This utility uses TextEncoder and TextDecoder over Uint8Array so multi-byte UTF-8 characters, emojis, and non-ASCII text encode and decode cleanly.',
    howToUse: [
      'Select Encode or Decode mode.',
      'Paste plain text or Base64 input.',
      'Copy the converted output or swap modes in one click.',
    ],
    examples: [
      {
        title: 'UTF-8 String Encoding',
        input: 'CodeRespite 🚀',
        output: 'Q29kZVJlc3BpdGUg8J+agA==',
      },
    ],
    faqs: [
      {
        question: 'Is Base64 encryption?',
        answer:
          'No. Base64 is a reversible binary-to-text encoding format and provides zero confidentiality.',
      },
    ],
    relatedSlugs: ['/tools/url-encoder-decoder', '/tools/jwt-decoder', '/tools/hash-generator'],
  },
  {
    slug: 'url-encoder-decoder',
    href: '/tools/url-encoder-decoder',
    title: 'URL Encoder & Decoder',
    shortTitle: 'URL Encoder/Decoder',
    description:
      'Percent-encode query parameters safely or decode encoded URLs and OAuth redirect URIs.',
    metaDescription:
      'Encode and decode URL query strings and URI components safely in your browser using encodeURIComponent and decodeURIComponent.',
    category: 'Security & Encoding',
    topics: ['javascript', 'seo'],
    keywords: ['url encoder', 'url decoder', 'percent encoding', 'encodeURIComponent'],
    color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    seoIntro:
      'Reserved URL characters such as &, =, ?, #, and spaces break query parsing if passed unescaped inside OAuth callbacks, UTM links, or webhook parameters. Quickly encode or decode URI components and inspect malformed sequences.',
    howToUse: [
      'Choose Encode URL or Decode URL.',
      'Paste query values or full percent-encoded strings.',
      'Copy the clean result or copy a shareable link.',
    ],
    examples: [
      {
        title: 'Query Parameter Escaping',
        input: 'https://coderespite.in/tools?q=react hooks & state',
        output: 'https%3A%2F%2Fcoderespite.in%2Ftools%3Fq%3Dreact%20hooks%20%26%20state',
      },
    ],
    faqs: [
      {
        question: 'When should I use encodeURIComponent vs encodeURI?',
        answer:
          'Use encodeURIComponent for query parameter values because it encodes :, /, ?, and &. Use encodeURI only on complete URLs.',
      },
    ],
    relatedSlugs: ['/tools/base64', '/tools/qr-generator', '/tools/meta-tag-generator'],
  },
  {
    slug: 'timestamp',
    href: '/tools/timestamp',
    title: 'Unix Timestamp Converter',
    shortTitle: 'Timestamp Converter',
    description:
      'Convert Unix epoch seconds and milliseconds to UTC, ISO 8601, and local timezones with a live clock.',
    metaDescription:
      'Convert Unix timestamps (seconds or milliseconds) to human-readable UTC, ISO 8601, and local dates, or convert calendar dates back to epoch time.',
    category: 'Formatting & Data',
    topics: ['javascript', 'nodejs'],
    keywords: ['unix timestamp converter', 'epoch converter', 'epoch to date', 'iso 8601'],
    color: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    seoIntro:
      'APIs, JWT exp claims, and database logs store time as 10-digit Unix seconds or 13-digit JavaScript milliseconds. Automatically detect precision and inspect UTC, ISO 8601, relative offset, and local browser timezone values.',
    howToUse: [
      'View the live ticking Unix epoch counter at the top.',
      'Paste an epoch timestamp (seconds or milliseconds) to convert to readable dates.',
      'Or fill Year/Month/Day/Time fields to compute exact epoch seconds and milliseconds.',
    ],
    examples: [
      {
        title: 'JWT Expiration Timestamp',
        input: '1784024332',
        note: 'Automatically interpreted as seconds and displayed in UTC, ISO 8601, and local time.',
      },
    ],
    faqs: [
      {
        question: 'How do I tell seconds from milliseconds?',
        answer:
          'Modern Unix timestamps in seconds are 10 digits (~1.7 billion), while millisecond timestamps are 13 digits.',
      },
    ],
    relatedSlugs: ['/tools/jwt-decoder', '/tools/cron-generator', '/tools/json-formatter'],
  },
  {
    slug: 'diff-checker',
    href: '/tools/diff-checker',
    title: 'Text & Code Diff Checker',
    shortTitle: 'Diff Checker',
    description:
      'Compare two code snippets or config files side-by-side using LCS diffing to highlight additions and removals.',
    metaDescription:
      'Free online Diff Checker powered by Longest Common Subsequence (LCS) line diffing. Compare JSON, configs, and code snippets locally.',
    category: 'Formatting & Data',
    topics: ['git', 'typescript', 'javascript'],
    keywords: ['diff checker', 'text compare', 'code diff online', 'compare files'],
    color: 'text-fuchsia-500 bg-fuchsia-500/10 border-fuchsia-500/20',
    seoIntro:
      'Spot subtle configuration drifts between .env files, package.json dependencies, or API responses using Longest Common Subsequence (LCS) line matching that handles multi-line insertions and deletions accurately.',
    howToUse: [
      'Paste Original text on the left and Modified text on the right.',
      'Click Compare Diff to compute line-by-line additions, deletions, and line numbers.',
      'Optionally swap sides or ignore trailing whitespace.',
    ],
    examples: [
      {
        title: 'Config Comparison',
        input: 'Compare staging vs production JSON keys',
        note: 'Added lines appear in green (+) and removed lines in red (-).',
      },
    ],
    faqs: [
      {
        question: 'Why does LCS diff work better than line-by-line index checks?',
        answer:
          'LCS aligns matching lines even after multi-line insertions or deletions so subsequent unchanged lines stay synchronized.',
      },
    ],
    relatedSlugs: ['/tools/json-formatter', '/ai/commit-msg', '/topic/git'],
  },
  {
    slug: 'cron-generator',
    href: '/tools/cron-generator',
    title: 'Cron Expression Generator & Explainer',
    shortTitle: 'Cron Generator',
    description:
      'Parse 5-field crontab expressions into plain English and preview upcoming scheduled execution times.',
    metaDescription:
      'Free Cron Expression Generator and Explainer. Translate 5-field crontab expressions into plain English with presets and next run previews.',
    category: 'Formatting & Data',
    topics: ['nodejs', 'docker'],
    keywords: ['cron expression generator', 'crontab guru alternative', 'cron parser'],
    color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    seoIntro:
      'Standard 5-field cron schedules (`minute hour day-of-month month day-of-week`) power Linux crontabs, GitHub Actions, Kubernetes CronJobs, and Vercel Cron. Test expressions, click quick presets, and verify the next upcoming timestamps before deploying.',
    howToUse: [
      'Enter a 5-field cron schedule (e.g. */15 * * * *) or pick a preset.',
      'Read the human-English translation and verify the next 5 execution timestamps.',
      'Copy the expression or share the permalink URL.',
    ],
    examples: [
      {
        title: 'Every 15 Minutes on Weekdays',
        input: '*/15 * * * 1-5',
        output: 'Runs every 15 minutes, Monday through Friday.',
      },
    ],
    faqs: [
      {
        question: 'What do the 5 cron fields represent?',
        answer:
          'In order: Minute (0–59), Hour (0–23), Day of Month (1–31), Month (1–12), and Day of Week (0–6, Sunday=0).',
      },
    ],
    relatedSlugs: ['/tools/timestamp', '/templates/docker-compose', '/ai/code-explainer'],
  },
  {
    slug: 'color-picker',
    href: '/tools/color-picker',
    title: 'Color Picker & HEX / RGB / HSL Converter',
    shortTitle: 'Color Picker',
    description:
      'Pick UI colors visually and convert instantly between HEX, RGB, HSL, and WCAG contrast preview.',
    metaDescription:
      'Interactive developer Color Picker converting HEX, RGB, and HSL codes with live WCAG contrast ratio check against light and dark text.',
    category: 'Web & CSS',
    topics: ['css', 'performance'],
    keywords: ['color picker', 'hex to rgb', 'hex to hsl', 'wcag contrast checker'],
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    seoIntro:
      'Consistent design tokens require translating brand colors between HEX, RGB, and HSL while maintaining accessible WCAG AA (4.5:1) text contrast. Preview live white/black contrast ratios alongside copy-ready CSS formats.',
    howToUse: [
      'Pick a color with the native picker or type a 6-digit HEX code.',
      'Copy formatted HEX, RGB, or HSL strings.',
      'Verify contrast ratio against white and black text for WCAG compliance.',
    ],
    examples: [
      {
        title: 'Indigo Brand Token',
        input: '#6366f1',
        output: 'rgb(99, 102, 241) / hsl(239, 84%, 67%)',
      },
    ],
    faqs: [
      {
        question: 'What contrast ratio does WCAG AA require for body text?',
        answer: '4.5:1 for normal text and 3:1 for large text (18pt+ or 14pt+ bold).',
      },
    ],
    relatedSlugs: ['/tools/gradient-generator', '/ai/accessibility', '/tools/html-preview'],
  },
  {
    slug: 'markdown-preview',
    href: '/tools/markdown-preview',
    title: 'Markdown Live Previewer',
    shortTitle: 'Markdown Preview',
    description:
      'Write and preview GitHub-style Markdown safely in real time with headings, code blocks, lists, and tables.',
    metaDescription:
      'Live XSS-safe Markdown Editor and Previewer in your browser. Preview headings, fenced code blocks, links, blockquotes, and lists.',
    category: 'Web & CSS',
    topics: ['git', 'nextjs'],
    keywords: ['markdown preview', 'live markdown editor', 'readme previewer'],
    color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    seoIntro:
      'Draft GitHub READMEs, technical documentation, and MDX posts with instant side-by-side rendering. Built using pure React node parsing so untrusted scripts or unsafe javascript: links cannot execute.',
    howToUse: [
      'Type or paste Markdown in the left editor or load the sample template.',
      'Inspect formatted headings, fenced code blocks, lists, and links on the right.',
      'Copy raw Markdown when ready.',
    ],
    examples: [
      {
        title: 'Fenced Code & Headings',
        input: '# Hello\n```ts\nconst ok = true\n```',
        note: 'Renders syntax containers safely without raw innerHTML injection.',
      },
    ],
    faqs: [
      {
        question: 'Does this previewer sanitize unsafe HTML or links?',
        answer:
          'Yes. It parses Markdown directly into safe React elements and strips non-HTTP(S) link schemes.',
      },
    ],
    relatedSlugs: ['/templates/readme-template', '/templates/github-profile', '/ai/readme-generator'],
  },
  {
    slug: 'hash-generator',
    href: '/tools/hash-generator',
    title: 'Hash Generator — MD5, SHA-1, SHA-256 & SHA-512',
    shortTitle: 'Hash Generator',
    description:
      'Compute real RFC 1321 MD5, SHA-1, SHA-256, and SHA-512 digests locally in your browser.',
    metaDescription:
      'Compute exact MD5 (RFC 1321), SHA-1, SHA-256, and SHA-512 cryptographic hashes locally in your browser via Web Crypto.',
    category: 'Security & Encoding',
    topics: ['security', 'nodejs'],
    keywords: ['md5 generator', 'sha256 hash generator', 'sha512 hash', 'checksum tool'],
    color: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    seoIntro:
      'Verify file integrity checksums, generate cache keys, or inspect message digests. Uses Web Crypto SubtleCrypto for SHA-1/SHA-256/SHA-512 alongside a full RFC 1321 MD5 implementation.',
    howToUse: [
      'Enter or paste any UTF-8 string.',
      'Digests update automatically across MD5, SHA-1, SHA-256, and SHA-512.',
      'Click Copy on any digest row.',
    ],
    examples: [
      {
        title: 'Standard MD5 Verification',
        input: 'hello world',
        output: '5eb63bbbe01eeed093cb22bb8f5acdc3',
      },
    ],
    faqs: [
      {
        question: 'Should I use MD5 or SHA-1 for storing passwords?',
        answer:
          'Never. Use dedicated adaptive password hashing functions like Argon2id, bcrypt, or scrypt with per-user salts.',
      },
    ],
    relatedSlugs: ['/tools/password-generator', '/tools/jwt-decoder', '/ai/security-review'],
  },
  {
    slug: 'regex-tester',
    href: '/tools/regex-tester',
    title: 'Regular Expression Tester & Debugger',
    shortTitle: 'Regex Tester',
    description:
      'Test JavaScript RegExp patterns and flags in real time with XSS-safe inline match highlights and capture groups.',
    metaDescription:
      'Free online JavaScript Regex Tester with live match highlighting, capture groups inspection, flags (g, i, m, s), and shareable links.',
    category: 'Formatting & Data',
    topics: ['javascript', 'typescript'],
    keywords: ['regex tester', 'javascript regex debugger', 'regular expression validator'],
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    seoIntro:
      'Debug complex regular expressions for form validation, log parsing, and URL routing without trial-and-error restarts. Matches and capture groups are highlighted safely using React segments without unsafe HTML injection.',
    howToUse: [
      'Enter a regular expression pattern (without surrounding slashes) and flags.',
      'Type or paste sample text to inspect highlighted match ranges and captured groups.',
      'Share the pattern via URL query link.',
    ],
    examples: [
      {
        title: 'Email Pattern',
        input: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
        note: 'Highlights every matched address and shows match indices.',
      },
    ],
    faqs: [
      {
        question: 'Why did my global regex hang or miss matches?',
        answer:
          'Zero-length matches require advancing lastIndex; this tester guards against zero-width infinite loops automatically.',
      },
    ],
    relatedSlugs: ['/ai/regex-generator', '/tools/diff-checker', '/tools/json-formatter'],
  },
  {
    slug: 'sql-formatter',
    href: '/tools/sql-formatter',
    title: 'SQL Formatter & Beautifier',
    shortTitle: 'SQL Formatter',
    description:
      'Format, indent, and uppercase SQL queries (SELECT, JOIN, WHERE, GROUP BY, CTEs) locally.',
    metaDescription:
      'Format and beautify SQL queries online for free. Uppercase SQL keywords, align SELECT/JOIN/WHERE clauses, and clean indentation locally.',
    category: 'Formatting & Data',
    topics: ['mongodb', 'nodejs', 'system-design'],
    keywords: ['sql formatter', 'sql beautifier', 'format sql query online'],
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    seoIntro:
      'ORM logs and production slow-query dumps often emit single-line SQL spans hundreds of characters wide. Instantly structure keywords, joins, and predicates into readable multi-line blocks.',
    howToUse: [
      'Paste raw SQL query text or load the sample query.',
      'Click Format SQL to standardize casing and clause indentation.',
      'Copy the formatted SQL directly into your editor or migration.',
    ],
    examples: [
      {
        title: 'Join Query Cleanup',
        input: 'select u.id, u.email, count(o.id) from users u left join orders o on u.id = o.user_id where u.active = true group by u.id',
      },
    ],
    faqs: [
      {
        question: 'Which SQL dialects work with this formatter?',
        answer:
          'Standard ANSI SQL, PostgreSQL, MySQL, SQLite, and SQL Server SELECT/INSERT/UPDATE/DELETE queries.',
      },
    ],
    relatedSlugs: ['/ai/sql-generator', '/tools/json-formatter', '/templates/docker-compose'],
  },
  {
    slug: 'gradient-generator',
    href: '/tools/gradient-generator',
    title: 'CSS Gradient Generator',
    shortTitle: 'CSS Gradient Generator',
    description:
      'Design smooth linear and radial CSS gradients with angle controls and copy-ready CSS output.',
    metaDescription:
      'Visual CSS Gradient Generator. Customize color stops, gradient angle/direction, preview live, and copy clean CSS background rules.',
    category: 'Web & CSS',
    topics: ['css', 'react'],
    keywords: ['css gradient generator', 'linear gradient css', 'gradient maker'],
    color: 'text-pink-500 bg-pink-500/10 border-pink-500/20',
    seoIntro:
      'Build rich hero backgrounds, card borders, and button accents without guessing angle syntax. Adjust colors, swap direction presets or degrees, and copy production-ready CSS.',
    howToUse: [
      'Choose start and end color stops (or try preset palettes).',
      'Select direction or custom angle.',
      'Copy the generated CSS rule or share your gradient link.',
    ],
    examples: [
      {
        title: 'Violet-to-Cyan Accent',
        input: '135deg, #8b5cf6 -> #06b6d4',
        output: 'background: linear-gradient(135deg, #8b5cf6, #06b6d4);',
      },
    ],
    faqs: [
      {
        question: 'Are CSS linear-gradients supported across all browsers?',
        answer:
          'Yes, standard unprefixed linear-gradient() has universal browser support.',
      },
    ],
    relatedSlugs: ['/tools/color-picker', '/tools/html-preview', '/tools/svg-optimizer'],
  },
  {
    slug: 'html-preview',
    href: '/tools/html-preview',
    title: 'HTML & CSS Live Previewer',
    shortTitle: 'HTML & CSS Previewer',
    description:
      'Write HTML markup and CSS styles side-by-side inside a sandboxed instant preview frame.',
    metaDescription:
      'Test HTML5 and CSS Grid/Flexbox layouts live inside a secure, isolated iframe previewer directly in your browser with zero setup or account needed.',
    category: 'Web & CSS',
    topics: ['css', 'react', 'performance'],
    keywords: ['html preview online', 'html css editor', 'live html renderer'],
    color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    seoIntro:
      'Prototype email components, landing snippets, or CSS Grid/Flexbox layouts with zero project setup. Renders inside an isolated sandboxed iframe via srcDoc for instant feedback.',
    howToUse: [
      'Edit HTML markup and CSS styles in the left panes.',
      'Preview updates immediately on the right inside an isolated frame.',
      'Open full JS execution in the Learning Playground if scripting is needed.',
    ],
    examples: [
      {
        title: 'Card Component Snippet',
        input: '<div class="card">Hello World</div>',
      },
    ],
    faqs: [
      {
        question: 'Is the preview isolated from the main site?',
        answer:
          'Yes. It uses an isolated iframe with strict sandbox restrictions.',
      },
    ],
    relatedSlugs: ['/learn/playground', '/tools/gradient-generator', '/tools/markdown-preview'],
  },
  {
    slug: 'yaml-formatter',
    href: '/tools/yaml-formatter',
    title: 'YAML Formatter & Validator',
    shortTitle: 'YAML Formatter',
    description:
      'Normalize tabs to spaces, validate indentation alignment, and clean Kubernetes/GitHub Actions YAML files.',
    metaDescription:
      'Clean and format YAML files locally in your browser. Convert tabs to 2-space indents and spot indentation mismatches in CI/Docker configs.',
    category: 'Formatting & Data',
    topics: ['docker', 'git'],
    keywords: ['yaml formatter', 'yaml validator', 'clean yaml indentation'],
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    seoIntro:
      'YAML is sensitive to mixed tabs and trailing spaces across docker-compose.yml, Kubernetes manifests, and GitHub Actions workflows. Normalize tabs, inspect indentation depth warnings, and copy clean 2-space YAML immediately.',
    howToUse: [
      'Paste YAML configuration text or click Sample.',
      'Click Format YAML to convert tabs, trim trailing whitespace, and validate indent balance.',
      'Copy the cleaned output.',
    ],
    examples: [
      {
        title: 'Docker Compose Cleanup',
        input: 'services:\n\tweb:\n\t\timage: node:20',
        note: 'Normalizes tabs into standard 2-space YAML indentation.',
      },
    ],
    faqs: [
      {
        question: 'Why does YAML reject tab characters for indentation?',
        answer:
          'The YAML specification explicitly forbids tab characters for structural indentation because tab widths differ across editors.',
      },
    ],
    relatedSlugs: ['/templates/docker-compose', '/tools/json-formatter', '/tools/xml-formatter'],
  },
  {
    slug: 'xml-formatter',
    href: '/tools/xml-formatter',
    title: 'XML Formatter & Validator',
    shortTitle: 'XML Formatter',
    description:
      'Pretty-print and validate nested XML payloads, Maven POMs, SVG documents, and RSS feeds locally.',
    metaDescription:
      'Free XML Formatter and Validator using browser DOMParser. Indent nested XML tags and detect unclosed tag syntax errors locally.',
    category: 'Formatting & Data',
    topics: ['seo', 'javascript'],
    keywords: ['xml formatter', 'xml beautifier', 'xml validator online'],
    color: 'text-teal-500 bg-teal-500/10 border-teal-500/20',
    seoIntro:
      'Inspect minified SOAP payloads, RSS feeds, Android manifests, and XML sitemaps. Validates well-formed XML using the browser native DOMParser before indenting element hierarchies.',
    howToUse: [
      'Paste raw or single-line XML.',
      'Click Format XML to validate tag matching and pretty-print.',
      'Review syntax errors or copy formatted XML.',
    ],
    examples: [
      {
        title: 'Sitemap XML Pretty-Print',
        input: '<urlset><url><loc>https://coderespite.in/</loc></url></urlset>',
      },
    ],
    faqs: [
      {
        question: 'Does this validate malformed XML tags?',
        answer:
          'Yes. It checks the XML with browser DOMParser and alerts you on mismatched or unclosed tags.',
      },
    ],
    relatedSlugs: ['/tools/sitemap-generator', '/tools/svg-optimizer', '/tools/json-formatter'],
  },
  {
    slug: 'csv-formatter',
    href: '/tools/csv-formatter',
    title: 'CSV Table Formatter & Viewer',
    shortTitle: 'CSV Formatter',
    description:
      'Parse RFC 4180 CSV data (including quoted commas) into clean, searchable HTML preview tables and JSON.',
    metaDescription:
      'Convert raw CSV files into clean readable HTML tables and JSON arrays in your browser with full quoted-field support.',
    category: 'Formatting & Data',
    topics: ['javascript', 'typescript'],
    keywords: ['csv viewer', 'csv to table', 'csv to json', 'csv formatter'],
    color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    seoIntro:
      'Comma-separated exports from Stripe, Postgres, or spreadsheets are unreadable in raw text editors—especially when values contain quoted commas. Parse RFC 4180 CSV cleanly into a sortable preview table or export JSON.',
    howToUse: [
      'Paste CSV rows (header row supported) or load the sample.',
      'Inspect the rendered semantic table with column alignment.',
      'Optionally copy JSON representation.',
    ],
    examples: [
      {
        title: 'Quoted Comma CSV Row',
        input: 'name,role,location\n"Alex, Jr.",Engineer,"New York, NY"',
      },
    ],
    faqs: [
      {
        question: 'Does this handle commas inside double quotes?',
        answer:
          'Yes. The state-machine parser preserves quoted fields and escaped quotes ("").',
      },
    ],
    relatedSlugs: ['/tools/json-formatter', '/tools/sql-formatter', '/tools/diff-checker'],
  },
  {
    slug: 'meta-tag-generator',
    href: '/tools/meta-tag-generator',
    title: 'SEO Meta & Open Graph Tag Generator',
    shortTitle: 'Meta Tag Generator',
    description:
      'Generate HTML SEO, Open Graph (og:*), and Twitter Card meta tags with live search snippet preview.',
    metaDescription:
      'Free Open Graph and Meta Tag Generator. Build SEO title, description, canonical, and social card tags with live SERP preview.',
    category: 'SEO & Sitemaps',
    topics: ['seo', 'nextjs'],
    keywords: ['meta tag generator', 'open graph generator', 'twitter card generator'],
    color: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    seoIntro:
      'Well-structured title, meta description, Open Graph, and Twitter Card tags improve click-through rates across Google Search, LinkedIn, Discord, and X. Generate copy-ready HTML tags and check character-length guidelines.',
    howToUse: [
      'Fill Title, Description, Canonical URL, and OG Image URL.',
      'Check title (<=60 chars) and description (<=160 chars) length indicators.',
      'Copy the generated HTML <meta> tags into your <head>.',
    ],
    examples: [
      {
        title: 'Article Social Card Tags',
        input: 'title, description, url, image',
      },
    ],
    faqs: [
      {
        question: 'What size should Open Graph images be?',
        answer:
          '1200x630 pixels (1.91:1 aspect ratio) is recommended across Facebook, LinkedIn, and X summary_large_image cards.',
      },
    ],
    relatedSlugs: ['/tools/schema-generator', '/tools/sitemap-generator', '/tools/robots-txt-generator'],
  },
  {
    slug: 'robots-txt-generator',
    href: '/tools/robots-txt-generator',
    title: 'robots.txt Generator',
    shortTitle: 'robots.txt Generator',
    description:
      'Configure search engine crawler rules (Allow, Disallow, Crawl-delay, Sitemap) and export valid robots.txt.',
    metaDescription:
      'Create a valid robots.txt file for Googlebot, Bingbot, and AI crawlers with Disallow paths and XML Sitemap directives.',
    category: 'SEO & Sitemaps',
    topics: ['seo', 'nextjs'],
    keywords: ['robots.txt generator', 'crawler rules', 'seo robots file'],
    color: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
    seoIntro:
      'Control how search engine bots crawl private routes like /admin or /api while pointing crawlers directly to your XML sitemap. Generate clean RFC 9309 compliant robots.txt syntax.',
    howToUse: [
      'Specify User-agent (e.g. * or Googlebot).',
      'List disallowed paths (one per line) and your canonical sitemap.xml URL.',
      'Copy the output into /public/robots.txt.',
    ],
    examples: [
      {
        title: 'Standard Next.js App Rules',
        input: 'User-agent: *, Disallow: /api/',
      },
    ],
    faqs: [
      {
        question: 'Does Disallow in robots.txt guarantee a page is never indexed?',
        answer:
          'No. If external links point to a blocked URL, Google can still index the URL without crawling it. Use a noindex meta tag for strict de-indexing.',
      },
    ],
    relatedSlugs: ['/tools/sitemap-generator', '/tools/meta-tag-generator', '/tools/schema-generator'],
  },
  {
    slug: 'schema-generator',
    href: '/tools/schema-generator',
    title: 'Schema.org JSON-LD Generator',
    shortTitle: 'Schema Generator',
    description:
      'Build valid Schema.org JSON-LD structured data (TechArticle, SoftwareApplication, FAQPage) for rich SERP snippets.',
    metaDescription:
      'Generate valid Schema.org JSON-LD scripts for TechArticle, SoftwareApplication, and FAQPage snippets to unlock rich Google search results.',
    category: 'SEO & Sitemaps',
    topics: ['seo', 'nextjs'],
    keywords: ['json-ld generator', 'schema markup generator', 'structured data seo'],
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    seoIntro:
      'JSON-LD structured data helps search engines extract author attribution, software pricing, and FAQ accordions directly into rich search snippets. Generate clean Schema.org markup ready to embed.',
    howToUse: [
      'Enter headline, author, description, and canonical page URL.',
      'Select schema type (TechArticle, Article, or SoftwareApplication).',
      'Copy the <script type="application/ld+json"> block.',
    ],
    examples: [
      {
        title: 'TechArticle Markup',
        input: 'https://coderespite.in/learn/react/state-management',
      },
    ],
    faqs: [
      {
        question: 'Where should JSON-LD script tags be placed?',
        answer:
          'JSON-LD can be placed in either <head> or <body>; Next.js Server Components render it cleanly right inside the page.',
      },
    ],
    relatedSlugs: ['/tools/meta-tag-generator', '/tools/sitemap-generator', '/tools/json-formatter'],
  },
  {
    slug: 'sitemap-generator',
    href: '/tools/sitemap-generator',
    title: 'XML Sitemap Generator',
    shortTitle: 'sitemap.xml Generator',
    description:
      'Convert a list of URLs into properly XML-escaped sitemaps.org compliant sitemap.xml files.',
    metaDescription:
      'Free XML Sitemap Generator. Convert page URLs into valid, XML-escaped sitemap.xml markup with lastmod, changefreq, and priority tags.',
    category: 'SEO & Sitemaps',
    topics: ['seo', 'nextjs'],
    keywords: ['xml sitemap generator', 'sitemap.xml maker', 'seo sitemap tool'],
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    seoIntro:
      'An XML sitemap accelerates discovery of deep product, tool, and documentation routes. Paste one URL per line, choose priority/changefreq, and export XML-escaped sitemap.xml output.',
    howToUse: [
      'Paste canonical HTTPS URLs (one per line).',
      'Click Generate XML Sitemap to build properly escaped <urlset> nodes.',
      'Save as /sitemap.xml and submit to Google Search Console.',
    ],
    examples: [
      {
        title: 'Core Hub URLs',
        input: 'https://coderespite.in/\nhttps://coderespite.in/tools',
      },
    ],
    faqs: [
      {
        question: 'What is the maximum number of URLs in one sitemap file?',
        answer: 'A single XML sitemap can contain up to 50,000 URLs or 50MB uncompressed.',
      },
    ],
    relatedSlugs: ['/tools/robots-txt-generator', '/tools/xml-formatter', '/tools/schema-generator'],
  },
  {
    slug: 'image-compressor',
    href: '/tools/image-compressor',
    title: 'Client-Side Image Compressor',
    shortTitle: 'Image Compressor',
    description:
      'Compress and resize PNG, JPG, and WebP images locally via HTML5 Canvas with exact file-size savings metrics.',
    metaDescription:
      'Compress PNG, JPG, and WebP images locally in your browser with HTML5 Canvas. See exact KB saved, adjust quality, and resize dimensions offline.',
    category: 'Media & SVG',
    topics: ['performance', 'css'],
    keywords: ['image compressor online', 'compress webp jpg', 'reduce image size client'],
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    seoIntro:
      'Large unoptimized images destroy Largest Contentful Paint (LCP). Compress screenshots and hero images directly in browser memory using HTML5 Canvas, export to WebP or JPEG, and inspect exact byte savings before downloading.',
    howToUse: [
      'Upload a PNG, JPG, or WebP image file.',
      'Choose output format (WebP or JPEG), quality percentage, and optional max width.',
      'Compare original vs compressed size and download immediately.',
    ],
    examples: [
      {
        title: 'Convert PNG Screenshot to 80% WebP',
        input: '1.2 MB PNG -> ~140 KB WebP',
        note: 'Typically cuts image payload by 70–90% for faster LCP.',
      },
    ],
    faqs: [
      {
        question: 'Are uploaded images sent to any server?',
        answer:
          'No. FileReader and HTML5 Canvas process the image completely locally in browser RAM.',
      },
    ],
    relatedSlugs: ['/tools/svg-optimizer', '/tools/qr-generator', '/topic/performance'],
  },
  {
    slug: 'svg-optimizer',
    href: '/tools/svg-optimizer',
    title: 'SVG Code Optimizer & Minifier',
    shortTitle: 'SVG Optimizer',
    description:
      'Minify inline SVGs locally by stripping XML declarations, editor metadata, comments, and redundant whitespace with live preview & size savings.',
    metaDescription:
      'Optimize and minify SVG markup in your browser. Strip comments, XML headers, and whitespace while previewing exact byte savings.',
    category: 'Media & SVG',
    topics: ['performance', 'css', 'react'],
    keywords: ['svg optimizer', 'minify svg online', 'svg cleaner'],
    color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    seoIntro:
      'Exports from Figma, Illustrator, and Inkscape frequently include bulky XML declarations, comments, and empty metadata attributes. Strip redundant bytes instantly, preview the vector rendering, and view exact compression percentage.',
    howToUse: [
      'Paste raw SVG markup or load the sample icon.',
      'Click Optimize SVG to minify markup and compute byte reduction.',
      'Preview and copy the lightweight SVG.',
    ],
    examples: [
      {
        title: 'Clean Figma Export',
        input: '<?xml version="1.0"?><!-- comment --><svg>...</svg>',
      },
    ],
    faqs: [
      {
        question: 'Does minifying SVGs affect rendering quality?',
        answer:
          'Removing comments, XML headers, and inter-tag whitespace reduces bundle weight without changing vector geometry.',
      },
    ],
    relatedSlugs: ['/tools/image-compressor', '/tools/xml-formatter', '/tools/qr-generator'],
  },
]

export function getToolBySlug(slug: string): ToolRegistryItem | undefined {
  return TOOLS_REGISTRY.find((t) => t.slug === slug)
}
