import { useEffect } from 'react'

/**
 * While `active`: locks background scroll and closes on Escape.
 */
export default function useModalDismiss(active, onClose) {
  useEffect(() => {
    if (!active) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [active, onClose])
}
