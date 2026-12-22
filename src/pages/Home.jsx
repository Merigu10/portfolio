import { Link } from 'react-router-dom'
import { useLanguage } from '../language'
import { EMAIL, others, projects } from '../content'
import Shot from '../Shot'
import SkillSphere from '../SkillSphere'

const pick = (value, language) => (typeof value === 'string' ? value : value[language])

export default function Home() {
  const { language, text } = useLanguage()
  return (
    <>
      <section className="hero wrap">
        <h1>{text.heroTitle}</h1>
        <div className="hero-side">
          <p>{text.heroText}</p>
          <p className="actions">
            <Link className="button" to="/#proyectos">{text.seeProjects}</Link>
            <a href={`mailto:${EMAIL}`}>{text.write}</a>
          </p>
        </div>
      </section>

      <div id="proyectos">
        {projects.map((p, i) => (
          <section key={p.id} className={`band ${p.theme}`}>
            <div className="wrap band-in">
              <div className="band-text">
                <h2>{p.name}</h2>
                <p>{p.summary[language]}</p>
                <Link className="button" to={`/projects/${p.id}`} aria-label={`${text.openCase}: ${p.name}`}>{text.openCase}</Link>
              </div>
              <div className="band-shots">
                <Shot name={p.cover} alt={p.coverAlt[language]} eager={i === 0} />
                <Shot name={p.phone} alt={p.phoneAlt[language]} kind="phone" eager={i === 0} />
              </div>
            </div>
          </section>
        ))}
      </div>

      <SkillSphere />

      <section className="others wrap">
        <h2>{text.otherTitle}</h2>
        <ul>
          {others.map((o) => (
            <li key={o.es}>
              <h3>{o.url ? <a href={o.url}>{pick(o.name, language)}</a> : pick(o.name, language)}</h3>
              <p>{o[language]}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
