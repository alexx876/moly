import type { Platform } from '../../shared/platform'

const WINDOW_BUTTONS_RAIL_WIDTH = 84
const RAIL_WIDTH = 64
// The sidebar's column and the title row above it move as one.
export const SIDEBAR_SLIDE = '280ms var(--ease)'

export function railWidth(fullScreen: boolean, platform: Platform): number {
  return fullScreen || platform === 'windows' ? RAIL_WIDTH : WINDOW_BUTTONS_RAIL_WIDTH
}

export function titleSpacerWidth(fullScreen: boolean, platform: Platform): number {
  if (platform === 'windows') return RAIL_WIDTH
  return fullScreen ? 0 : WINDOW_BUTTONS_RAIL_WIDTH
}
