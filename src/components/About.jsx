import { ABOUT, SKILLS } from '../content'
import { useReveal } from '../hooks/useReveal'

export const About = () => {
  const [ref, cls] = useReveal()
  return (
    <section className="section section--sunk" id="about" aria-labelledby="about-title">
      <div className={`about wrap ${cls}`} ref={ref}>
        <div className="about__copy">
          <p className="eyebrow">About</p>
          <h2 id="about-title">Rules in, tested code out.</h2>
          {ABOUT.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <div className="skills">
          {SKILLS.map((s, i) => (
            <div key={s.group} className={`skill skill--${i}`}>
              <h3>{s.group}</h3>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
