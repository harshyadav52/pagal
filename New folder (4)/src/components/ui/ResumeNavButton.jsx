import { useState } from 'react'
import LazyPdfModal from '../pdf/LazyPdfModal'
import { SITE } from '../../data/site'

const RESUME_ITEM = { pdf: SITE.resumeUrl, title: `${SITE.name} — Resume` }

export default function ResumeNavButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className="nav-cta nav-resume neu-raised" onClick={() => setOpen(true)}>
        résumé
      </button>
      <LazyPdfModal item={open ? RESUME_ITEM : null} onClose={() => setOpen(false)} />
    </>
  )
}
