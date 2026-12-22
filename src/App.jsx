import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { LanguageContext, initialLanguage, useLanguage } from './language'
import { EMAIL, GITHUB, LINKEDIN, ui } from './content'
import Home from './pages/Home'
import Project from './pages/Project'
import About from './pages/About'
import NotFound from './pages/NotFound'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Header() {
  const { language, setLanguage, text } = useLanguage()
  const other = language === 'es' ? 'en' : 'es'
  return (
    <header className="site-header wrap">
      <Link className="site-name" to="/">Meritxell Guzmán</Link>
      <nav>
        <Link to="/#proyectos">{text.nav.projects}</Link>
        <NavLink to="/about">{text.nav.about}</NavLink>
        <a href="#contacto">{text.nav.contact}</a>
        <button type="button" lang={other} onClick={() => setLanguage(other)}>{text.switchLang}</button>
      </nav>
    </header>
  )
}

function Contact() {
  const { text } = useLanguage()
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {})
  return (
    <footer className="contact" id="contacto">
      <div className="wrap contact-in">
        <div>
          <h2>{text.contactTitle}</h2>
          <p>{text.contactText}</p>
        </div>
        <div>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="contact-links">
            <button type="button" onClick={copy} aria-live="polite">{copied ? text.copied : text.copy}</button>
            <a href={GITHUB}>GitHub</a>
            <a href={LINKEDIN}>LinkedIn</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [language, setLanguage] = useState(initialLanguage)
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolio_lang', language) } catch { /* solo se pierde la preferencia */ }
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, text: ui[language] }}>
      <BrowserRouter basename="/portfolio">
        <ScrollManager />
        <a className="skip" href="#contenido">{ui[language].skip}</a>
        <Header />
        <main id="contenido">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:id" element={<Project />} />
            <Route path="/about" element={<About />} />
            {/* Direcciones de la versión anterior */}
            <Route path="/projects" element={<Navigate to="/#proyectos" replace />} />
            <Route path="/labs" element={<Navigate to="/#proyectos" replace />} />
            <Route path="/contact" element={<Navigate to="/#contacto" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Contact />
      </BrowserRouter>
    </LanguageContext.Provider>
  )
}
