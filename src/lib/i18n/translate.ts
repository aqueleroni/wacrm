import catalogue from '../../../messages/en.json'
import { formatIcu } from './icu-format'

/**
 * Server-side `getT` with the same API as upstream's next-intl helper,
 * so cherry-picked API routes and validators compile unchanged. This fork
 * does not run next-intl: UI strings live in `src/i18n/locales` (`useT`),
 * and these server messages stay English, read from `messages/en.json`
 * (keep that file in sync with upstream).
 *
 * Messages are formatted with the ICU subset in `./icu-format`.
 */

export type TranslateValues = Record<string, string | number | Date>
export type Translate = (key: string, values?: TranslateValues) => string

function lookup(path: string): unknown {
  let node: unknown = catalogue
  for (const part of path.split('.')) {
    if (node && typeof node === 'object' && part in (node as Record<string, unknown>)) {
      node = (node as Record<string, unknown>)[part]
    } else {
      return undefined
    }
  }
  return node
}

/** Returns a `t(key, values)` bound to `namespace` (e.g. `'Api'`). */
export function getT(namespace: string): Translate {
  return (key, values = {}) => {
    const path = namespace ? `${namespace}.${key}` : key
    const message = lookup(path)
    return typeof message === 'string' ? formatIcu(message, values) : path
  }
}
