/**
 * ICU subset used by the catalogues: `{name}` arguments,
 * `{n, plural, =1 {…} one {…} other {…}}` with `#`, `{v, select, …}`,
 * and apostrophe-quoted literals.
 */

export type IcuValues = Record<string, string | number | Date>

/** Index of the `}` closing the `{` at `start`. */
function closingBrace(msg: string, start: number): number {
  let depth = 0
  for (let i = start; i < msg.length; i++) {
    if (msg[i] === '{') depth++
    else if (msg[i] === '}' && --depth === 0) return i
  }
  return -1
}

function parseOptions(body: string): Map<string, string> {
  const options = new Map<string, string>()
  let i = 0
  while (i < body.length) {
    while (i < body.length && /\s/.test(body[i])) i++
    const keyStart = i
    while (i < body.length && body[i] !== '{' && !/\s/.test(body[i])) i++
    const key = body.slice(keyStart, i)
    while (i < body.length && body[i] !== '{') i++
    if (i >= body.length) break
    const end = closingBrace(body, i)
    if (end < 0) break
    options.set(key, body.slice(i + 1, end))
    i = end + 1
  }
  return options
}

function formatArgument(inner: string, values: IcuValues, pound: string | null): string {
  const comma = inner.indexOf(',')
  if (comma < 0) {
    const name = inner.trim()
    const value = values[name]
    return value === undefined ? `{${name}}` : String(value)
  }
  const name = inner.slice(0, comma).trim()
  const rest = inner.slice(comma + 1)
  const comma2 = rest.indexOf(',')
  const type = (comma2 < 0 ? rest : rest.slice(0, comma2)).trim()
  const body = comma2 < 0 ? '' : rest.slice(comma2 + 1)
  const value = values[name]

  if (type === 'plural' || type === 'selectordinal') {
    const n = Number(value)
    const options = parseOptions(body)
    const chosen =
      options.get(`=${n}`) ??
      (n === 1 ? options.get('one') : undefined) ??
      options.get('other') ??
      ''
    return formatIcu(chosen, values, String(value ?? ''))
  }
  if (type === 'select') {
    const options = parseOptions(body)
    return formatIcu(options.get(String(value)) ?? options.get('other') ?? '', values, pound)
  }
  return value === undefined ? `{${name}}` : String(value)
}

export function formatIcu(msg: string, values: IcuValues, pound: string | null = null): string {
  let out = ''
  for (let i = 0; i < msg.length; i++) {
    const ch = msg[i]
    if (ch === "'") {
      if (msg[i + 1] === "'") {
        out += "'"
        i++
        continue
      }
      if (msg[i + 1] === '{' || msg[i + 1] === '}') {
        const end = msg.indexOf("'", i + 1)
        out += msg.slice(i + 1, end < 0 ? undefined : end)
        i = end < 0 ? msg.length : end
        continue
      }
      out += ch
    } else if (ch === '{') {
      const end = closingBrace(msg, i)
      if (end < 0) {
        out += msg.slice(i)
        break
      }
      out += formatArgument(msg.slice(i + 1, end), values, pound)
      i = end
    } else if (ch === '#' && pound !== null) {
      out += pound
    } else {
      out += ch
    }
  }
  return out
}
