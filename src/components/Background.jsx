import { TIMELINE } from '../content'
import { useReveal } from '../hooks/useReveal'

export const Background = () => {
  const [ref, cls] = useReveal()
  return (
    <section className="section" id="background" aria-labelledby="bg-title">
      <div className="background wrap">
        <div className="background__head">
          <p className="eyebrow">Background</p>
          <h2 id="bg-title">Where I’ve learned.</h2>
        </div>
        <ol className={`timeline ${cls}`} ref={ref}>
          {TIMELINE.map((t) => (
            <li key={t.title + t.when}>
              <span className="timeline__when">{t.when}</span>
              <div>
                <h3>{t.title}</h3>
                {t.place && <p className="timeline__place">{t.place}</p>}
                {t.text && <p>{t.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
