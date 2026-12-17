import type { CSSProperties } from 'react'
import type { Middleware, MiddlewareData } from '@floating-ui/react'

import { cn } from './cn'

export interface AnchorOrigin {
  x: number
  y: number
}

/**
 * Where a floating panel grows from: its edge that faces the anchor, at the
 * point nearest the anchor's centre. Put it last, after `shift`, so it sees
 * the final position.
 */
export function anchorOrigin(): Middleware {
  return {
    name: 'anchorOrigin',
    fn({ placement, rects, x, y }) {
      const side = placement.split('-')[0]
      const { floating, reference } = rects
      const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max)
      const data: AnchorOrigin = {
        x: side === 'left'
          ? floating.width
          : side === 'right'
            ? 0
            : clamp(reference.x + reference.width / 2 - x, floating.width),
        y: side === 'top'
          ? floating.height
          : side === 'bottom'
            ? 0
            : clamp(reference.y + reference.height / 2 - y, floating.height),
      }
      return { data }
    },
  }
}

/**
 * Styles for a panel that animates in (`animate-in zoom-in-95`). Use with
 * `useFloating({ transform: false, middleware: [..., anchorOrigin()] })`:
 * tw-animate-css's keyframes set `transform`, which would replace floating-ui's
 * inline `transform: translate(…)` for the whole animation, so the panel would
 * start at the top left of its container. Placed with top/left, it scales
 * from the anchor instead. It stays transparent until placed; start the
 * animation (`isPositioned && 'animate-in …'`) only then.
 */
export function floatingPanelStyle(
  floatingStyles: CSSProperties,
  middlewareData: MiddlewareData,
  isPositioned: boolean,
): CSSProperties {
  const origin = middlewareData.anchorOrigin as AnchorOrigin | undefined
  return {
    ...floatingStyles,
    transformOrigin: origin ? `${origin.x}px ${origin.y}px` : undefined,
    opacity: isPositioned ? undefined : 0,
  }
}

/**
 * Props for a `FloatingArrow` on a panel with a 1px `border-lake-line` border
 * and a `fill` background class. FloatingArrow takes the colour of the stroke
 * over its base from its `fill` prop, which can't be a CSS variable, so both
 * paths are coloured with classes; and it ends at the outside of the border, so
 * it moves 1px in (after its own rotation, so towards the panel on every side)
 * to cover the border where it joins.
 */
export function arrowProps(fill: 'surface' | 'surface-raised', className?: string) {
  return {
    strokeWidth: 1,
    style: { transform: 'translateY(-1px)' },
    className: cn(
      fill === 'surface'
        ? 'fill-lake-surface [&>path:nth-of-type(2)]:stroke-lake-surface'
        : 'fill-lake-surface-raised [&>path:nth-of-type(2)]:stroke-lake-surface-raised',
      '[&>path:first-of-type]:stroke-lake-line',
      className,
    ),
  }
}
