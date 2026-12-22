import { createContext, useContext } from 'react'

export const LanguageContext = createContext(null)
export const useLanguage = () => useContext(LanguageContext)

/** Idioma guardado o, la primera vez, el del navegador (español también para catalán y gallego). */
export function initialLanguage() {
  try {
    const saved = localStorage.getItem('portfolio_lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch { /* sin almacenamiento: se usa el del navegador */ }
  return /^(es|ca|gl|eu)/i.test(navigator.language || '') ? 'es' : 'en'
}
