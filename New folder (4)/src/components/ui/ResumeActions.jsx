import { useState } from 'react'
import LazyPdfModal from '../pdf/LazyPdfModal'
import { SITE } from '../../data/site'

const RESUME_ITEM = { pdf: SITE.resumeUrl, title: `${SITE.name} — Resume` }

/**
 * "View résumé" opens the PDF in the site's popup viewer;
 * "Download" saves the file directly.
 */
export default function ResumeActions({ className = '' }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" className={`btn btn-line ${className}`} onClick={() => setOpen(true)}>
        View résumé
      </button>
      <LazyPdfModal item={open ? RESUME_ITEM : null} onClose={() => setOpen(false)} />
    </>
  )
}
