import { expect, it } from 'vitest'
import { railWidth, titleSpacerWidth } from '../../src/renderer/src/rail-width'

it('widens the collapsed rail past the macOS window buttons', () => {
  expect(railWidth(false, 'mac')).toBe(84)
  expect(titleSpacerWidth(false, 'mac')).toBe(84)
})

it('keeps the default spacing in full screen', () => {
  expect(railWidth(true, 'mac')).toBe(64)
  expect(titleSpacerWidth(true, 'mac')).toBe(0)
})

it('gives Windows a 64 px rail whose title cell holds the menu button', () => {
  expect(railWidth(false, 'windows')).toBe(64)
  expect(titleSpacerWidth(false, 'windows')).toBe(64)
  expect(titleSpacerWidth(true, 'windows')).toBe(64)
})
