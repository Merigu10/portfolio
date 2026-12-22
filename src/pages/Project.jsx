import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../language'
import { projects } from '../content'
import Shot from '../Shot'
import NotFound from './NotFound'

export default function Project() {
  const { id } = useParams()
  const { language, text } = useLanguage()
  const index = projects.findIndex((p) => p.id === id)
  const p = projects[index]

  useEffect(() => {
    if (!p) return
    const before = document.title
    document.title = `${p.name}, Meritxell Guzmán`
    return () => { document.title = before }
  }, [p])

  if (!p) return <NotFound />
  const next = projects[(index + 1) % projects.length]

  return (
    <article>
      <section className={`band case-top ${p.theme}`}>
        <div className="wrap">
          <h1>{p.name}</h1>
          <div className="case-intro">
            <p className="for">{text.forWho} {p.forWho[language]}</p>
            <p>{p.summary[language]}</p>
          </div>
          <Shot name={p.cover} alt={p.coverAlt[language]} eager />
        </div>
      </section>

      <div className="wrap case-body">
        <div className="figures">
          {p.shots.map((s) => (
            <figure key={s.img}>
              <Shot name={s.img} alt={s[language]} />
              <figcaption>{s[language]}</figcaption>
            </figure>
          ))}
        </div>

        <section className="inside">
          <div>
            <h2>{text.how}</h2>
            {p.how[language].map((line) => <p key={line}>{line}</p>)}
            <h3>{text.stack}</h3>
            <p>{p.stack}</p>
            <p className="small">{text.privateCode} {p.note ? p.note[language] : text.sample}</p>
          </div>
          <Shot name={p.phone} alt={p.phoneAlt[language]} kind="phone" />
        </section>

        <nav className="case-nav">
          <Link to={`/projects/${next.id}`}>{text.next}: {next.name}</Link>
          <Link to="/#proyectos">{text.all}</Link>
        </nav>
      </div>
    </article>
  )
}
