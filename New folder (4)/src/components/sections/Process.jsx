import SectionHead from '../ui/SectionHead'
import { PROCESS_INTRO, PROCESS_STEPS } from '../../data/process'

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap process-layout">
        <div className="process-side">
          <SectionHead title="How I work" />
          <p className="process-intro">{PROCESS_INTRO}</p>
        </div>

        <ol className="process-steps">
          {PROCESS_STEPS.map(({ no, title, body, outputs }) => (
            <li className="process-step" key={no}>
              <span className="process-no">{no}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
                <div className="process-outputs" aria-label="Deliverables">
                  {outputs.map((o) => <span key={o}>{o}</span>)}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
