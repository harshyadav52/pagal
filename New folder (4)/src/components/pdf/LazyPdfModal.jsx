import { lazy, Suspense } from 'react'

// pdf.js is heavy — only load it when a PDF is first opened
const PdfModal = lazy(() => import('./PdfModal'))

/** Opens a PDF popup for `item` ({ pdf, title }); renders nothing while `item` is null. */
export default function LazyPdfModal({ item, onClose }) {
  if (!item) return null
  return (
    <Suspense fallback={null}>
      <PdfModal isOpen src={item.pdf} title={item.title} onClose={onClose} />
    </Suspense>
  )
}
