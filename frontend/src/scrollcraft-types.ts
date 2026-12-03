// Minimal typings for the vanilla scroll-craft engine (public/scrollcraft/scrollcraft.js).
// The engine is loaded as a plain script and exposes window.ScrollCraft.
//
// Re-exported types only; no runtime emission (erasableSyntaxOnly).

export interface ScrollCraftApi {
  layout: () => void
  read: () => void
  acts: unknown[]
  worlds: unknown[]
  clips: unknown[]
  lerp: number
  destroy: () => void
}

export interface ScrollCraftGlobal {
  mount: (root?: Element | Document | string, opts?: { lerp?: number }) => ScrollCraftApi
  reduce: boolean
  instances: ScrollCraftApi[]
}

declare global {
  interface Window {
    ScrollCraft?: ScrollCraftGlobal
  }
}

export {}
