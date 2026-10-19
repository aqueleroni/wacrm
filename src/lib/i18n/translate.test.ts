import { describe, expect, it, vi } from 'vitest'

vi.mock('../../../messages/en.json', () => ({
  default: {
    Api: {
      plain: 'Enter an API key to test.',
      arg: 'Too large: {size} (max {max})',
      count: '{count, plural, =1 {# member} other {# members}} left',
      kind: '{kind, select, image {Photo} other {File}}',
      quoted: "Use '{{1}}' placeholders",
      nested: { deep: 'Deep {name}' },
    },
  },
}))

import { getT } from './translate'

describe('getT (server shim)', () => {
  const t = getT('Api')

  it('reads plain strings by namespace', () => {
    expect(t('plain')).toBe('Enter an API key to test.')
    expect(getT('Api.nested')('deep', { name: 'x' })).toBe('Deep x')
  })

  it('substitutes arguments', () => {
    expect(t('arg', { size: '20 MB', max: '16 MB' })).toBe('Too large: 20 MB (max 16 MB)')
  })

  it('handles plural with exact match and #', () => {
    expect(t('count', { count: 1 })).toBe('1 member left')
    expect(t('count', { count: 3 })).toBe('3 members left')
  })

  it('handles select', () => {
    expect(t('kind', { kind: 'image' })).toBe('Photo')
    expect(t('kind', { kind: 'pdf' })).toBe('File')
  })

  it('keeps apostrophe-quoted braces literal', () => {
    expect(t('quoted')).toBe('Use {{1}} placeholders')
  })

  it('falls back to the key path when missing', () => {
    expect(t('nope')).toBe('Api.nope')
  })
})
