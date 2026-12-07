// RFC 1321 MD5 message digest computed in pure TypeScript (UTF-8 input)

const SHIFT_AMOUNTS = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
]

const ROUND_CONSTANTS = Array.from({ length: 64 }, (_, idx) =>
  Math.floor(Math.abs(Math.sin(idx + 1)) * 0x100000000) >>> 0
)

function rotLeft(value: number, bits: number): number {
  return ((value << bits) | (value >>> (32 - bits))) >>> 0
}

function toHexLittleEndian(word: number): string {
  let out = ''
  for (let byteIdx = 0; byteIdx < 4; byteIdx++) {
    const byte = (word >>> (byteIdx * 8)) & 0xff
    out += byte.toString(16).padStart(2, '0')
  }
  return out
}

export function computeMd5Hex(input: string): string {
  const bytes = new TextEncoder().encode(input)
  const bitLen = bytes.length * 8

  // Pad to 56 mod 64 bytes, plus 8-byte little-endian length
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64
  const buf = new Uint8Array(paddedLen)
  buf.set(bytes)
  buf[bytes.length] = 0x80

  const view = new DataView(buf.buffer)
  view.setUint32(paddedLen - 8, bitLen >>> 0, true)
  view.setUint32(paddedLen - 4, Math.floor(bitLen / 0x100000000) >>> 0, true)

  let h0 = 0x67452301
  let h1 = 0xefcdab89
  let h2 = 0x98badcfe
  let h3 = 0x10325476

  for (let offset = 0; offset < paddedLen; offset += 64) {
    const chunk = new Uint32Array(16)
    for (let j = 0; j < 16; j++) {
      chunk[j] = view.getUint32(offset + j * 4, true)
    }

    let a = h0
    let b = h1
    let c = h2
    let d = h3

    for (let i = 0; i < 64; i++) {
      let f = 0
      let g = 0

      if (i < 16) {
        f = (b & c) | (~b & d)
        g = i
      } else if (i < 32) {
        f = (d & b) | (~d & c)
        g = (5 * i + 1) % 16
      } else if (i < 48) {
        f = b ^ c ^ d
        g = (3 * i + 5) % 16
      } else {
        f = c ^ (b | ~d)
        g = (7 * i) % 16
      }

      const sum = (a + f + ROUND_CONSTANTS[i] + chunk[g]) >>> 0
      a = d
      d = c
      c = b
      b = (b + rotLeft(sum, SHIFT_AMOUNTS[i])) >>> 0
    }

    h0 = (h0 + a) >>> 0
    h1 = (h1 + b) >>> 0
    h2 = (h2 + c) >>> 0
    h3 = (h3 + d) >>> 0
  }

  return (
    toHexLittleEndian(h0) +
    toHexLittleEndian(h1) +
    toHexLittleEndian(h2) +
    toHexLittleEndian(h3)
  )
}
