const HIGH_SURROGATE = /[\uD800-\uDBFF]/

/** Compare strings lexicographically by Unicode code point. */
export function compareStrings(a: string, b: string): number {
  if (a === b) return 0

  // Native comparison uses UTF-16 code units, which have the same order for BMP strings.
  if (!HIGH_SURROGATE.test(a) && !HIGH_SURROGATE.test(b)) return a < b ? -1 : 1

  const end = Math.min(a.length, b.length)
  for (let i = 0; i < end; ) {
    const left = a.codePointAt(i)!
    const right = b.codePointAt(i)!
    if (left !== right) return left < right ? -1 : 1
    i += left > 0xffff ? 2 : 1
  }

  return a.length < b.length ? -1 : 1
}
