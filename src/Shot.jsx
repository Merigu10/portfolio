import { useLanguage } from './language'

const SIZE = { phone: [780, 1688], comando: [1800, 1125], boda: [1800, 1262] }

/** Una captura. Al pulsarla se abre a tamaño completo. */
export default function Shot({ name, alt, kind = 'desktop', eager = false, className = '' }) {
  const { text } = useLanguage()
  const src = `${import.meta.env.BASE_URL}capturas/${name}.webp`
  const [width, height] = SIZE[kind === 'phone' ? 'phone' : name.split('-')[0]]
  return (
    <a className={`shot ${kind} ${className}`} href={src} target="_blank" rel="noreferrer" title={text.enlarge}>
      <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} />
    </a>
  )
}
