import { useEffect } from 'react'

// Shared count so stacked overlays (the apply form with its status card on top) only unlock
// the page once the last one closes, instead of each restoring whatever it saw on open.
let locks = 0

// Only <html> is locked. Also setting overflow on <body> turns it into its own scroll container,
// which detaches the sticky header from the viewport: once scrolled down, the header jumps back
// to the page top, out of view, and the page can't be scrolled to reach it.
function lock() {
  if (locks++ === 0) document.documentElement.style.overflow = 'hidden'
}

function unlock() {
  if (--locks === 0) document.documentElement.style.overflow = ''
}

// Stops the page behind an open overlay or menu from scrolling while `active` is true.
export default function useScrollLock(active = true) {
  useEffect(() => {
    if (!active) return undefined
    lock()
    return unlock
  }, [active])
}
