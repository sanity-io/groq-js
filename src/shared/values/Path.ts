// A path is a list of segments separated by `.`. Each segment must match this.
const SEGMENT = '[A-Za-z0-9_][A-Za-z0-9_-]*'

const VALID_SEGMENT_RE = new RegExp(`^${SEGMENT}$`)
const VALID_PATH_RE = new RegExp(`^${SEGMENT}(?:\\.${SEGMENT})*$`)

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function pathRegExp(pattern: string): RegExp | null {
  const re = []
  for (const part of pattern.split('.')) {
    if (part === '*') {
      // Exactly one segment.
      re.push(SEGMENT)
    } else if (part === '**') {
      // One or more segments.
      re.push(`${SEGMENT}(?:\\.${SEGMENT})*`)
    } else if (VALID_SEGMENT_RE.test(part)) {
      re.push(escapeRegExp(part))
    } else {
      // The pattern contains an invalid segment, so no valid path can match it.
      return null
    }
  }

  return new RegExp(`^${re.join('\\.')}$`)
}

export class Path {
  private pattern: string
  private patternRe: RegExp | null

  constructor(pattern: string) {
    this.pattern = pattern
    this.patternRe = pathRegExp(pattern)
  }

  matches(str: string): boolean {
    if (this.patternRe === null || !VALID_PATH_RE.test(str)) {
      return false
    }

    return this.patternRe.test(str)
  }

  toJSON(): string {
    return this.pattern
  }
}
