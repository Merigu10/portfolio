import { Link } from 'react-router-dom'
import { useLanguage } from '../language'

export default function NotFound() {
  const { text } = useLanguage()
  return (
    <div className="wrap about">
      <h1>{text.notFound}</h1>
      <p>{text.notFoundText}</p>
      <p className="actions"><Link className="button" to="/#proyectos">{text.seeProjects}</Link></p>
    </div>
  )
}
