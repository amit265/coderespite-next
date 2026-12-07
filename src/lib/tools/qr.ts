// Pure TypeScript ISO/IEC 18004 Byte-mode QR Code matrix generator (Versions 1-8, Level M)

interface QrVersionSpec {
  version: number
  size: number
  alignmentCenters: number[]
  blocks: Array<{ count: number; dataWords: number; ecWords: number }>
}

const VERSION_SPECS: QrVersionSpec[] = [
  { version: 1, size: 21, alignmentCenters: [], blocks: [{ count: 1, dataWords: 16, ecWords: 10 }] },
  { version: 2, size: 25, alignmentCenters: [6, 18], blocks: [{ count: 1, dataWords: 28, ecWords: 16 }] },
  { version: 3, size: 29, alignmentCenters: [6, 22], blocks: [{ count: 1, dataWords: 44, ecWords: 26 }] },
  { version: 4, size: 33, alignmentCenters: [6, 26], blocks: [{ count: 2, dataWords: 32, ecWords: 18 }] },
  { version: 5, size: 37, alignmentCenters: [6, 30], blocks: [{ count: 2, dataWords: 43, ecWords: 24 }] },
  { version: 6, size: 41, alignmentCenters: [6, 34], blocks: [{ count: 4, dataWords: 27, ecWords: 16 }] },
  { version: 7, size: 45, alignmentCenters: [6, 22, 38], blocks: [{ count: 4, dataWords: 31, ecWords: 18 }] },
  {
    version: 8,
    size: 49,
    alignmentCenters: [6, 24, 42],
    blocks: [
      { count: 2, dataWords: 38, ecWords: 22 },
      { count: 2, dataWords: 39, ecWords: 22 },
    ],
  },
]

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)

;(() => {
  let val = 1
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = val
    GF_LOG[val] = i
    val <<= 1
    if (val & 0x100) val ^= 0x11d
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255]
  }
})()

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function buildGeneratorPoly(degree: number): number[] {
  let poly = [1]
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0)
    const root = GF_EXP[i]
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], root)
    }
    poly = next
  }
  return poly
}

function computeEcBytes(data: number[], ecCount: number): number[] {
  const gen = buildGeneratorPoly(ecCount)
  const buffer = new Array<number>(data.length + ecCount).fill(0)
  for (let i = 0; i < data.length; i++) buffer[i] = data[i]

  for (let i = 0; i < data.length; i++) {
    const factor = buffer[i]
    if (factor === 0) continue
    for (let j = 0; j < gen.length; j++) {
      buffer[i + j] ^= gfMul(gen[j], factor)
    }
  }
  return buffer.slice(data.length)
}

function encodeDataBits(bytes: Uint8Array, totalDataBytes: number): number[] {
  const bits: number[] = []
  const pushBits = (value: number, width: number) => {
    for (let b = width - 1; b >= 0; b--) {
      bits.push((value >>> b) & 1)
    }
  }

  // Byte mode (0100) + 8-bit length (versions 1..9)
  pushBits(0b0100, 4)
  pushBits(bytes.length, 8)
  for (const byte of bytes) {
    pushBits(byte, 8)
  }

  const maxBits = totalDataBytes * 8
  const terminatorLen = Math.min(4, maxBits - bits.length)
  for (let i = 0; i < terminatorLen; i++) bits.push(0)
  while (bits.length % 8 !== 0) bits.push(0)

  const codewords: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let word = 0
    for (let b = 0; b < 8; b++) word = (word << 1) | bits[i + b]
    codewords.push(word)
  }

  const pads = [0xec, 0x11]
  let padIdx = 0
  while (codewords.length < totalDataBytes) {
    codewords.push(pads[padIdx % 2])
    padIdx++
  }
  return codewords
}

function formatInfoBits(maskPattern: number): number {
  // Error correction level M = 00
  const data = (0b00 << 3) | (maskPattern & 0b111)
  let rem = data << 10
  for (let bit = 14; bit >= 10; bit--) {
    if ((rem >>> bit) & 1) {
      rem ^= 0x537 << (bit - 10)
    }
  }
  return ((data << 10) | rem) ^ 0x5412
}

function versionInfoBits(version: number): number {
  let rem = version << 12
  for (let bit = 17; bit >= 12; bit--) {
    if ((rem >>> bit) & 1) {
      rem ^= 0x1f25 << (bit - 12)
    }
  }
  return (version << 12) | rem
}

function applyMaskRule(mask: number, row: number, col: number): boolean {
  switch (mask) {
    case 0: return (row + col) % 2 === 0
    case 1: return row % 2 === 0
    case 2: return col % 3 === 0
    case 3: return (row + col) % 3 === 0
    case 4: return (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0
    case 5: return ((row * col) % 2) + ((row * col) % 3) === 0
    case 6: return (((row * col) % 2) + ((row * col) % 3)) % 2 === 0
    default: return (((row + col) % 2) + ((row * col) % 3)) % 2 === 0
  }
}

function scoreMatrix(grid: boolean[][]): number {
  const n = grid.length
  let penalty = 0

  // Rule 1: horizontal & vertical runs >= 5
  for (let r = 0; r < n; r++) {
    let hRun = 1
    let vRun = 1
    for (let c = 1; c < n; c++) {
      if (grid[r][c] === grid[r][c - 1]) hRun++
      else {
        if (hRun >= 5) penalty += 3 + (hRun - 5)
        hRun = 1
      }
      if (grid[c][r] === grid[c - 1][r]) vRun++
      else {
        if (vRun >= 5) penalty += 3 + (vRun - 5)
        vRun = 1
      }
    }
    if (hRun >= 5) penalty += 3 + (hRun - 5)
    if (vRun >= 5) penalty += 3 + (vRun - 5)
  }

  // Rule 2: 2x2 uniform blocks
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const val = grid[r][c]
      if (grid[r][c + 1] === val && grid[r + 1][c] === val && grid[r + 1][c + 1] === val) {
        penalty += 3
      }
    }
  }

  // Rule 4: dark module balance
  let darkCount = 0
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (grid[r][c]) darkCount++
  }
  const pct = (darkCount * 100) / (n * n)
  penalty += Math.floor(Math.abs(pct - 50) / 5) * 10

  return penalty
}

export function generateQrMatrix(text: string): { matrix: boolean[][]; version: number } {
  const bytes = new TextEncoder().encode(text)
  const spec = VERSION_SPECS.find((s) => {
    const totalWords = s.blocks.reduce((acc, b) => acc + b.count * b.dataWords, 0)
    return bytes.length <= totalWords - 2
  })

  if (!spec) {
    throw new Error('Input exceeds 152 UTF-8 bytes maximum for offline QR encoding.')
  }

  const totalDataWords = spec.blocks.reduce((acc, b) => acc + b.count * b.dataWords, 0)
  const dataWords = encodeDataBits(bytes, totalDataWords)

  // Split into blocks and interleave data + ECC codewords
  const dataBlocks: number[][] = []
  const ecBlocks: number[][] = []
  let offset = 0

  for (const group of spec.blocks) {
    for (let i = 0; i < group.count; i++) {
      const slice = dataWords.slice(offset, offset + group.dataWords)
      offset += group.dataWords
      dataBlocks.push(slice)
      ecBlocks.push(computeEcBytes(slice, group.ecWords))
    }
  }

  const interleaved: number[] = []
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length))
  for (let i = 0; i < maxDataLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) interleaved.push(block[i])
    }
  }
  const maxEcLen = Math.max(...ecBlocks.map((b) => b.length))
  for (let i = 0; i < maxEcLen; i++) {
    for (const block of ecBlocks) {
      if (i < block.length) interleaved.push(block[i])
    }
  }

  const streamBits: number[] = []
  for (const cw of interleaved) {
    for (let b = 7; b >= 0; b--) streamBits.push((cw >>> b) & 1)
  }

  const n = spec.size
  const isReserved = Array.from({ length: n }, () => new Array<boolean>(n).fill(false))
  const baseModules = Array.from({ length: n }, () => new Array<boolean>(n).fill(false))

  const placeModule = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return
    baseModules[r][c] = dark
    isReserved[r][c] = true
  }

  const placeFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr
        const c = left + dc
        if (r < 0 || r >= n || c < 0 || c >= n) continue
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const inRing = inOuter && (dr === 0 || dr === 6 || dc === 0 || dc === 6)
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4
        placeModule(r, c, inRing || inCore)
      }
    }
  }

  placeFinder(0, 0)
  placeFinder(0, n - 7)
  placeFinder(n - 7, 0)

  // Alignment patterns
  const centers = spec.alignmentCenters
  for (const cr of centers) {
    for (const cc of centers) {
      if (
        (cr <= 8 && cc <= 8) ||
        (cr <= 8 && cc >= n - 9) ||
        (cr >= n - 9 && cc <= 8)
      ) {
        continue
      }
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const isEdgeOrCenter =
            Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0)
          placeModule(cr + dr, cc + dc, isEdgeOrCenter)
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    if (!isReserved[6][i]) placeModule(6, i, i % 2 === 0)
    if (!isReserved[i][6]) placeModule(i, 6, i % 2 === 0)
  }

  // Reserve format info zones & fixed dark module
  placeModule(4 * spec.version + 9, 8, true)
  for (let i = 0; i < 9; i++) {
    if (!isReserved[8][i]) isReserved[8][i] = true
    if (!isReserved[i][8]) isReserved[i][8] = true
  }
  for (let i = 0; i < 8; i++) {
    isReserved[8][n - 1 - i] = true
    isReserved[n - 1 - i][8] = true
  }

  // Reserve and place version info for Version 7+
  if (spec.version >= 7) {
    const vBits = versionInfoBits(spec.version)
    for (let i = 0; i < 18; i++) {
      const dark = Boolean((vBits >>> i) & 1)
      const a = Math.floor(i / 3)
      const b = (i % 3) + n - 11
      placeModule(a, b, dark)
      placeModule(b, a, dark)
    }
  }

  // Place data bits in upward/downward zigzag
  let bitIndex = 0
  let upward = true
  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col--
    for (let step = 0; step < n; step++) {
      const row = upward ? n - 1 - step : step
      for (const cOffset of [0, -1]) {
        const c = col + cOffset
        if (!isReserved[row][c]) {
          baseModules[row][c] = bitIndex < streamBits.length ? streamBits[bitIndex] === 1 : false
          bitIndex++
        }
      }
    }
    upward = !upward
  }

  // Evaluate 8 mask patterns and select lowest penalty
  let bestGrid = baseModules
  let bestScore = Infinity

  for (let mask = 0; mask < 8; mask++) {
    const candidate = baseModules.map((row, r) =>
      row.map((val, c) => (isReserved[r][c] ? val : applyMaskRule(mask, r, c) ? !val : val))
    )

    const fmt = formatInfoBits(mask)
    for (let i = 0; i < 15; i++) {
      const dark = Boolean((fmt >>> (14 - i)) & 1)

      // Horizontal along row 8: bits 14..8 at cols 0..5, 7; bits 7..0 at cols n-8..n-1
      if (i < 6) candidate[8][i] = dark
      else if (i === 6) candidate[8][7] = dark
      else candidate[8][n - 15 + i] = dark

      // Vertical along col 8: bits 14..8 at rows n-1..n-7; bits 7..0 at rows 8, 7, 5..0
      if (i < 7) candidate[n - 1 - i][8] = dark
      else if (i === 7) candidate[8][8] = dark
      else if (i === 8) candidate[7][8] = dark
      else candidate[14 - i][8] = dark
    }

    const score = scoreMatrix(candidate)
    if (score < bestScore) {
      bestScore = score
      bestGrid = candidate
    }
  }

  return { matrix: bestGrid, version: spec.version }
}

export function qrMatrixToSvg(
  matrix: boolean[][],
  fgColor = '#09090b',
  bgColor = '#ffffff',
  quietZone = 4
): string {
  const n = matrix.length
  const total = n + quietZone * 2
  const paths: string[] = []

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c]) {
        paths.push(`M${c + quietZone},${r + quietZone}h1v1h-1z`)
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${bgColor}"/><path d="${paths.join('')}" fill="${fgColor}"/></svg>`
}
