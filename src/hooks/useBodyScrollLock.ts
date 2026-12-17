import { useEffect } from 'react'

export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    const scrollY = window.scrollY
    if (!window.matchMedia('(pointer: coarse)').matches) {
      const previousOverflow = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'

      return () => {
        document.documentElement.style.overflow = previousOverflow
      }
    }

    const previousStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      overflow: document.body.style.overflow,
    }

    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.position = previousStyles.position
      document.body.style.top = previousStyles.top
      document.body.style.left = previousStyles.left
      document.body.style.right = previousStyles.right
      document.body.style.overflow = previousStyles.overflow
      window.scrollTo({ top: scrollY, behavior: 'instant' })
    }
  }, [locked])
}
