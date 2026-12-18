import { useEffect, useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'

// Bundle the pdf.js worker as an asset URL so it works offline / after `npm run build`
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

/**
 * Loads a PDF from `src` while `enabled` is true.
 * Returns { pdf, numPages, status } where status is 'loading' | 'ready' | 'error'.
 */
export default function usePdfDocument(src, enabled) {
  const [pdf, setPdf] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (!enabled || !src) return
    let cancelled = false
    setStatus('loading')
    setPdf(null)

    const loadingTask = pdfjsLib.getDocument({ url: src })
    loadingTask.promise.then(
      (doc) => {
        if (cancelled) return
        setPdf(doc)
        setStatus('ready')
      },
      (err) => {
        if (cancelled) return
        console.error('Failed to load PDF:', err)
        setStatus('error')
      },
    )

    return () => {
      cancelled = true
      loadingTask.destroy()
    }
  }, [enabled, src])

  return { pdf, numPages: pdf?.numPages ?? 0, status }
}
