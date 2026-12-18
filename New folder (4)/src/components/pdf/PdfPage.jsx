import { useEffect, useRef, useState } from 'react'

/**
 * One PDF page, drawn at `width` CSS pixels.
 * The placeholder is sized from the page's aspect ratio straight away, but the
 * canvas is only painted once the page scrolls near the viewport.
 */
export default function PdfPage({ pdf, pageNumber, width, scrollRoot }) {
  const holderRef = useRef(null)
  const canvasRef = useRef(null)
  const [page, setPage] = useState(null)
  const [visible, setVisible] = useState(false)

  // Fetch the page object (cheap) so we know its aspect ratio
  useEffect(() => {
    let cancelled = false
    pdf.getPage(pageNumber).then((p) => {
      if (!cancelled) setPage(p)
    })
    return () => {
      cancelled = true
    }
  }, [pdf, pageNumber])

  // Mark visible once close to the scroll viewport (and keep it painted after)
  useEffect(() => {
    const el = holderRef.current
    if (!el || !scrollRoot) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { root: scrollRoot, rootMargin: '800px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [scrollRoot])

  // Paint (and repaint on resize)
  useEffect(() => {
    if (!page || !visible || !width) return
    const canvas = canvasRef.current
    const base = page.getViewport({ scale: 1 })
    const dpr = window.devicePixelRatio || 1
    const viewport = page.getViewport({ scale: (width / base.width) * dpr })

    canvas.width = viewport.width
    canvas.height = viewport.height

    const task = page.render({ canvasContext: canvas.getContext('2d'), viewport })
    task.promise.catch((err) => {
      if (err?.name !== 'RenderingCancelledException') console.error(err)
    })
    return () => task.cancel()
  }, [page, visible, width])

  const base = page?.getViewport({ scale: 1 })
  const height = base ? (width / base.width) * base.height : width * 0.5625

  return (
    <div
      ref={holderRef}
      className="pdf-page"
      style={{ width, height }}
      aria-label={`Page ${pageNumber}`}
    >
      <canvas ref={canvasRef} className="pdf-page-canvas" />
    </div>
  )
}
