import { PROJECTS } from '../content'
import { useReveal } from '../hooks/useReveal'
import { useTilt } from '../hooks/useTilt'
import { ArrowIcon } from './Icons'

// Private repos open only for people invited on GitHub, so say so and point to the contact form.
const PrivateNote = ({ project }) =>
  project.private ? (
    <a className="private" href="#contact">
      Private repo · ask me for access
    </a>
  ) : null

const Project = ({ project, index }) => {
  const tiltRef = useTilt(4)
  return (
    <article className={`project ${index % 2 ? 'project--flip' : ''}`}>
      <div className="project__num" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </div>
      <div className="project__body">
        <p className="project__kind">{project.kind}</p>
        <h3>{project.name}</h3>
        <p className="project__summary">{project.summary}</p>
        <ul className="project__points">
          {project.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <ul className="tags" aria-label="Built with">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="project__links">
          {project.code && (
            <a className="btn btn--primary" href={project.code} target="_blank" rel="noreferrer">
              View the code <ArrowIcon />
            </a>
          )}
          {project.live && (
            <a className="btn btn--ghost" href={project.live} target="_blank" rel="noreferrer">
              Live demo <ArrowIcon />
            </a>
          )}
        </p>
        <PrivateNote project={project} />
      </div>
      <div className="project__panel" ref={tiltRef}>
        <dl className="stats">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}

const MiniProject = ({ project }) => (
  <article className="mini">
    <p className="project__kind">{project.kind}</p>
    <h3>{project.name}</h3>
    <p className="mini__summary">{project.summary}</p>
    {project.stats && (
      <dl className="mini__stats">
        {project.stats.map((s) => (
          <div key={s.label}>
            <dd>{s.value}</dd>
            <dt>{s.label}</dt>
          </div>
        ))}
      </dl>
    )}
    <ul className="tags" aria-label="Built with">
      {project.stack.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
    <div className="mini__links">
      {project.live && (
        <a className="code-link" href={project.live} target="_blank" rel="noreferrer">
          Visit the site <ArrowIcon />
        </a>
      )}
      {project.code && (
        <a className="code-link" href={project.code} target="_blank" rel="noreferrer">
          View the code <ArrowIcon />
        </a>
      )}
      <PrivateNote project={project} />
    </div>
  </article>
)

const FEATURED = PROJECTS.filter((p) => p.featured)
const MORE = PROJECTS.filter((p) => !p.featured)

export const Work = () => {
  const [ref, cls] = useReveal()
  const [moreRef, moreCls] = useReveal()
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Things I’ve built, with the numbers to back them.</h2>
        </div>
        <div className={`projects ${cls}`} ref={ref}>
          {FEATURED.map((p, i) => (
            <Project key={p.name} project={p} index={i} />
          ))}
        </div>
        {MORE.length > 0 && (
          <div className={`more ${moreCls}`} ref={moreRef}>
            <h3 className="more__title">More tools I’ve built</h3>
            <div className="more__grid">
              {MORE.map((p) => (
                <MiniProject key={p.name} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
