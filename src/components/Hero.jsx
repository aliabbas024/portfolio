import { PROFILE } from '../content'
import { useTilt } from '../hooks/useTilt'
import { DownIcon } from './Icons'

// The 3D stage: a code window, a test-run card and a note float at different depths
// and turn toward the mouse. The code is a shortened piece of the Dugout's auto-pick.
const CodeWindow = () => (
  <div className="win win--code" aria-hidden="true">
    <div className="win__bar">
      <span />
      <span />
      <span />
      <em>dugout/twist.py</em>
    </div>
    <pre>
      <code>
        <span className="k">def</span> <span className="f">greedy_xi</span>(players, points):{'\n'}
        {'    '}picks = []{'\n'}
        {'    '}<span className="k">for</span> p <span className="k">in</span> value_ranking(players, points):{'\n'}
        {'        '}<span className="k">if</span> len(picks) == <span className="n">11</span>:{'\n'}
        {'            '}<span className="k">break</span>{'\n'}
        {'        '}<span className="k">if</span> fits(p, picks, players):{'\n'}
        {'            '}picks.append(p){'\n'}
        {'    '}<span className="k">return</span> picks
      </code>
    </pre>
  </div>
)

export const Hero = () => {
  const stageRef = useTilt(7)

  return (
    <section className="hero" id="top">
      <div className="hero__inner wrap">
        <div className="hero__copy">
          {PROFILE.available && (
            <p className="status">
              <span className="status__dot" aria-hidden="true" /> Open to internships and junior roles
            </p>
          )}
          <p className="hero__name">
            {PROFILE.name} · {PROFILE.role}
          </p>
          <h1>{PROFILE.headline}</h1>
          <p className="hero__intro">{PROFILE.intro}</p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#work">
              See my work <DownIcon />
            </a>
            {PROFILE.resume ? (
              <a className="btn btn--ghost" href={PROFILE.resume} download>
                Download résumé
              </a>
            ) : (
              <a className="btn btn--ghost" href="#contact">
                Contact me
              </a>
            )}
          </div>
        </div>

        <div className="hero__stage" ref={stageRef}>
          <div className="stage">
            <CodeWindow />
            <div className="win win--tests" aria-hidden="true">
              <p className="mono dim">$ pytest -q tests</p>
              <p className="dots">
                {Array.from({ length: 30 }, (_, i) => (
                  <span key={i}>.</span>
                ))}
              </p>
              <p className="mono pass">122 passed in 1.9s</p>
            </div>
            <div className="chip-card" aria-hidden="true">
              <strong>4 / 4</strong>
              <span>rule breaks caught by my tests</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
