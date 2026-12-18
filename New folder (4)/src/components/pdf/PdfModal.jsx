import { useEffect, useRef, useState } from 'react'
import usePdfDocument from '../../hooks/usePdfDocument'
import useModalDismiss from '../../hooks/useModalDismiss'
import PdfPage from './PdfPage'

const SIDE_PADDING = 24
const MOBILE_SIDE_PADDING = 10
const MOBILE_BREAKPOINT = 720

export default function PdfModal({ isOpen, src, title, onClose }) {
  const scrollRef = useRef(null)
  const [scrollEl, setScrollEl] = useState(null)
  const [pageWidth, setPageWidth] = useState(0)

  const { pdf, numPages, status } = usePdfDocument(src, isOpen)

  useModalDismiss(isOpen, onClose)

  // Keep page width fitted to the modal's scroll area
  useEffect(() => {
    if (!scrollEl) return
    const measure = () => {
      const pad = window.innerWidth <= MOBILE_BREAKPOINT ? MOBILE_SIDE_PADDING : SIDE_PADDING
      setPageWidth(Math.max(0, Math.floor(scrollEl.clientWidth - pad * 2)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(scrollEl)
    return () => observer.disconnect()
  }, [scrollEl])

  // Focus the scroll area so arrow keys / space / page-up/down scroll immediately
  useEffect(() => {
    if (status === 'ready') scrollRef.current?.focus()
  }, [status])

  const setScrollNode = (node) => {
    scrollRef.current = node
    setScrollEl(node)
  }

  if (!isOpen) return null

  return (
    <div className="pdf-modal-backdrop" onClick={onClose}>
      <div
        className="pdf-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pdf-modal-head">
          <span className="pdf-modal-title">{title}</span>
          <div className="pdf-modal-actions">
            <a className="pdf-modal-open" href={src} target="_blank" rel="noopener noreferrer">
              Open PDF ↗
            </a>
            <button className="pdf-modal-close" onClick={onClose} aria-label="Close">
              ✕
            </button>
          </div>
        </div>

        <div className="pdf-scroll" ref={setScrollNode} tabIndex={-1}>
          {status === 'loading' && <div className="pdf-status">Loading PDF…</div>}

          {status === 'error' && (
            <div className="pdf-status">
              Couldn't load the PDF.{' '}
              <a href={src} target="_blank" rel="noopener noreferrer">
                Open the PDF directly ↗
              </a>
            </div>
          )}

          {status === 'ready' && pageWidth > 0 && (
            <div className="pdf-pages">
              {Array.from({ length: numPages }, (_, i) => (
                <PdfPage
                  key={i + 1}
                  pdf={pdf}
                  pageNumber={i + 1}
                  width={pageWidth}
                  scrollRoot={scrollEl}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
