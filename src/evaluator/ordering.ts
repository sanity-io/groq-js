import {compareStrings} from '../shared/compareStrings'
import {getType, type GroqType} from '../shared/values'

const TYPE_ORDER: {[key in GroqType]?: number} = {
  datetime: 1,
  number: 2,
  string: 3,
  boolean: 4,
}

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export function partialCompare(a: any, b: any): null | number {
  const aType = getType(a)
  const bType = getType(b)

  if (aType !== bType) {
    return null
  }

  switch (aType) {
    case 'number':
    case 'boolean':
      return a - b
    case 'string':
      return compareStrings(a, b)
    case 'datetime':
      return a.compareTo(b)
    default:
      return null
  }
}

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export function totalCompare(a: any, b: any): number {
  const aType = getType(a)
  const bType = getType(b)

  const aTypeOrder = TYPE_ORDER[aType] || 100
  const bTypeOrder = TYPE_ORDER[bType] || 100

  if (aTypeOrder !== bTypeOrder) {
    return aTypeOrder - bTypeOrder
  }

  let result = partialCompare(a, b)
  if (result === null) {
    result = 0
  }
  return result
}
