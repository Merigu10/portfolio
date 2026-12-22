import { useLanguage } from '../language'
import { career, tools } from '../content'

const pick = (value, language) => (typeof value === 'string' ? value : value[language])

export default function About() {
  const { language, text } = useLanguage()
  return (
    <div className="wrap about">
      <h1>{text.aboutTitle}</h1>
      <div className="about-text">{text.about.map((p) => <p key={p}>{p}</p>)}</div>

      <h2>{text.career}</h2>
      <dl>
        {career.map((c) => (
          <div key={c.where}>
            <dt>{c.when[language]}</dt>
            <dd><strong>{pick(c.what, language)}, {c.where}</strong>{c[language]}</dd>
          </div>
        ))}
      </dl>

      <h2>{text.tools}</h2>
      <dl>
        {tools.map(([area, list]) => (
          <div key={list}>
            <dt>{pick(area, language)}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
