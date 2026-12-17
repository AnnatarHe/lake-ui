import type { MiddlewareData, MiddlewareState } from '@floating-ui/react'
import { describe, expect, it } from 'vitest'

import { anchorOrigin, arrowProps, floatingPanelStyle } from './floating'

// A 40×40 trigger at (100, 500) and a 240×200 panel.
const rects = {
  reference: { x: 100, y: 500, width: 40, height: 40 },
  floating: { x: 0, y: 0, width: 240, height: 200 },
}

async function origin(placement: string, x: number, y: number) {
  const result = await anchorOrigin().fn({ placement, rects, x, y } as unknown as MiddlewareState)
  return result.data
}

describe('anchorOrigin', () => {
  it('grows from the edge facing the anchor, at the anchor', async () => {
    expect(await origin('top-start', 100, 292)).toEqual({ x: 20, y: 200 })
    expect(await origin('top-end', -100, 292)).toEqual({ x: 220, y: 200 })
    expect(await origin('bottom', 0, 548)).toEqual({ x: 120, y: 0 })
    expect(await origin('right', 148, 420)).toEqual({ x: 0, y: 100 })
    expect(await origin('left-end', -148, 340)).toEqual({ x: 240, y: 180 })
  })

  it('clamps to the panel when shift moved it past the anchor', async () => {
    expect(await origin('top', 400, 292)).toEqual({ x: 0, y: 200 })
  })
})

describe('floatingPanelStyle', () => {
  const placed = { position: 'absolute', left: 10, top: 20 } as const

  it('is transparent until placed', () => {
    expect(floatingPanelStyle(placed, {} as MiddlewareData, false)).toMatchObject({ opacity: 0 })
  })

  it('keeps top/left and sets the origin once placed', () => {
    const data = { anchorOrigin: { x: 20, y: 200 } } as unknown as MiddlewareData
    const style = floatingPanelStyle(placed, data, true)
    expect(style).toMatchObject({ left: 10, top: 20, transformOrigin: '20px 200px' })
    expect(style.opacity).toBeUndefined()
    expect(style.transform).toBeUndefined()
  })
})

describe('arrowProps', () => {
  it('colours both paths and moves the arrow over the border', () => {
    const props = arrowProps('surface', 'z-[51]')
    expect(props.className).toContain('[&>path:nth-of-type(2)]:stroke-lake-surface')
    expect(props.className).toContain('z-[51]')
    expect(props.style.transform).toBe('translateY(-1px)')
  })
})
