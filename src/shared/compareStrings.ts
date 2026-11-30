/** Compare strings lexicographically by Unicode code point. */
export function compareStrings(a: string, b: string): number {
  if (a === b) return 0

  const end = Math.min(a.length, b.length)
  for (let i = 0; i < end; ) {
    const left = a.codePointAt(i)!
    const right = b.codePointAt(i)!
    if (left !== right) return left < right ? -1 : 1
    i += left > 0xffff ? 2 : 1
  }

  return a.length < b.length ? -1 : 1
}
