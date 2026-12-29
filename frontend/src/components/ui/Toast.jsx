import { useEffect, useRef } from 'react'
import { toast as glassToast } from '@/components/liquid-glass/glass-toast'

/**
 * Bridge component that routes legacy <Toast toast={...} /> callers into the root <GlassToaster />.
 */
export default function Toast({ toast, onClose }) {
  const lastKeyRef = useRef(null)

  useEffect(() => {
    if (!toast) {
      lastKeyRef.current = null
      return
    }

    const title = toast.title || toast.message || 'Notification'
    const description = toast.title ? (toast.detail || toast.message) : toast.detail
    const key = `${toast.type || 'info'}:${title}:${description || ''}`
    if (lastKeyRef.current === key) return
    lastKeyRef.current = key

    const opts = description ? { description } : undefined
    switch (toast.type) {
      case 'success':
        glassToast.success(title, opts)
        break
      case 'warning':
        glassToast.warning(title, opts)
        break
      case 'info':
        glassToast.info(title, opts)
        break
      case 'error':
      default:
        glassToast.error(title, opts)
        break
    }

    onClose?.()
  }, [toast, onClose])

  return null
}
