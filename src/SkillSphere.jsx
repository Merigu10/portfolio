import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './language'
import { skillAreas } from './skills'

const RAD = Math.PI / 180
const TILT = 0.16
const SPIN = -0.28 // giro automático, en radianes por segundo
const PULL = 4.2 // rapidez del giro hacia un área: tarda unos 2 segundos en asentarse
const pick = (value, language) => (typeof value === 'string' ? value : value[language])

function direction(lon, lat) {
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]
}

/** Reparte los elementos de un área en espiral alrededor de su centro, sobre la esfera. */
function placeArea({ at, items, weight }) {
  const [lon, lat] = [at[0] * RAD, at[1] * RAD]
  const c = direction(lon, lat)
  const east = [Math.cos(lon), 0, -Math.sin(lon)]
  const north = [-Math.sin(lat) * Math.sin(lon), Math.cos(lat), -Math.sin(lat) * Math.cos(lon)]
  const reach = weight > 1 ? 0.8 : 0.58
  return items.map((label, i) => {
    const angle = i * 2.4 + 0.6
    const away = reach * Math.sqrt((i + 0.6) / items.length)
    const [x, y] = [Math.cos(angle) * Math.sin(away), Math.sin(angle) * Math.sin(away)]
    return { label, p: c.map((v, k) => v * Math.cos(away) + east[k] * x + north[k] * y) }
  })
}

const AREAS = skillAreas.map((a) => ({ ...a, center: direction(a.at[0] * RAD, a.at[1] * RAD), points: placeArea(a) }))
// Meridianos y paralelos: dan volumen a la esfera sin competir con los textos.
const steps = Array.from({ length: 49 }, (_, i) => i * 7.5 * RAD)
const GRID = [
  ...[0, 30, 60, 90, 120, 150].map((lon) => steps.map((a) => direction(lon * RAD, a))),
  ...[-60, -30, 0, 30, 60].map((lat) => steps.map((a) => direction(a, lat * RAD))),
]
const nearest = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from))

export default function SkillSphere() {
  const { language, text } = useLanguage()
  const canvas = useRef(null)
  const view = useRef({ yaw: 0.25, pitch: TILT, vy: 0, vp: 0, goal: null, drag: null, visible: true, area: null, paused: false, light: {} })
  const [area, setArea] = useState(null)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => { view.current.area = area; view.current.paused = paused }, [area, paused])

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const v = view.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0, height = 0, frame = 0, last = 0

    const project = ([x, y, z]) => {
      const x1 = x * Math.cos(v.yaw) + z * Math.sin(v.yaw)
      const z1 = z * Math.cos(v.yaw) - x * Math.sin(v.yaw)
      const y1 = y * Math.cos(v.pitch) - z1 * Math.sin(v.pitch)
      const z2 = z1 * Math.cos(v.pitch) + y * Math.sin(v.pitch)
      const radius = Math.min(width * 0.4, height * 0.51)
      const depth = 2.9 / (3.3 - z2 * 0.9)
      return { x: width / 2 + x1 * radius * depth, y: height / 2 - y1 * radius * depth, z: z2, depth }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const labels = []
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1
      for (const line of GRID) {
        const dots = line.map(project)
        for (let i = 1; i < dots.length; i++) {
          ctx.globalAlpha = 0.02 + 0.09 * ((dots[i].z + 1) / 2) ** 2
          ctx.beginPath(); ctx.moveTo(dots[i - 1].x, dots[i - 1].y); ctx.lineTo(dots[i].x, dots[i].y); ctx.stroke()
        }
      }
      for (const a of AREAS) {
        const dim = v.light[a.id] ?? 1
        const c = project(a.center)
        ctx.strokeStyle = a.color
        ctx.lineWidth = 1
        for (const { label, p } of a.points) {
          const q = project(p)
          const front = (q.z + 1) / 2
          ctx.globalAlpha = dim * 0.38 * front * front
          ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(q.x, q.y); ctx.stroke()
          labels.push({ ...q, a, dim, front, label: pick(label, language) })
        }
      }
      labels.sort((m, n) => m.z - n.z)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const base = Math.min(20, Math.max(13, width / 34))
      for (const l of labels) {
        ctx.globalAlpha = l.dim * (0.14 + 0.86 * l.front ** 2.2)
        ctx.font = `600 ${base * l.a.weight * l.depth * (0.62 + 0.38 * l.front)}px 'Bricolage Grotesque Variable', sans-serif`
        // Un borde del color del fondo separa el texto de las líneas y de lo que queda detrás.
        ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1b2236'
        ctx.strokeText(l.label, l.x, l.y)
        ctx.fillStyle = l.a.color
        ctx.fillText(l.label, l.x, l.y)
      }
      ctx.globalAlpha = 1
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      if (v.goal && still) {
        v.yaw = v.goal.yaw; v.pitch = v.goal.pitch
      } else if (v.goal) {
        // Un muelle sin rebote sigue a un punto guía que se desliza hasta el destino: así también el arranque es suave.
        const slide = 1 - Math.exp(-dt * PULL * 0.7)
        v.lead.yaw += (v.goal.yaw - v.lead.yaw) * slide
        v.lead.pitch += (v.goal.pitch - v.lead.pitch) * slide
        v.vy += (PULL * PULL * (v.lead.yaw - v.yaw) - 2 * PULL * v.vy) * dt
        v.vp += (PULL * PULL * (v.lead.pitch - v.pitch) - 2 * PULL * v.vp) * dt
      } else if (!v.drag) {
        // Sin área elegida, vuelve poco a poco al giro automático (o se detiene, si está en pausa).
        const ease = 1 - Math.exp(-dt * 1.8)
        v.vy += ((v.paused ? 0 : SPIN) - v.vy) * ease
        v.vp += ((v.paused ? 0 : (TILT - v.pitch) * 0.9) - v.vp) * ease
      }
      if (!v.drag) {
        v.yaw += v.vy * dt
        v.pitch = Math.max(-1.3, Math.min(1.3, v.pitch + v.vp * dt))
      }
      for (const a of AREAS) {
        const now = v.light[a.id] ?? 1
        v.light[a.id] = now + ((v.area && v.area !== a.id ? 0.22 : 1) - now) * (1 - Math.exp(-dt * 3.5))
      }
      draw()
      if (v.visible) frame = requestAnimationFrame(tick)
    }
    const start = () => { cancelAnimationFrame(frame); last = 0; frame = requestAnimationFrame(tick) }

    const resize = new ResizeObserver(() => {
      const scale = Math.min(2, window.devicePixelRatio || 1)
      width = el.clientWidth; height = el.clientHeight
      el.width = width * scale; el.height = height * scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      draw()
    })
    const watch = new IntersectionObserver(([e]) => { v.visible = e.isIntersecting; if (v.visible) start() })
    resize.observe(el); watch.observe(el); start()
    return () => { cancelAnimationFrame(frame); resize.disconnect(); watch.disconnect() }
  }, [language])

  const choose = (a) => {
    const v = view.current
    if (area === a.id) { setArea(null); v.goal = null; return }
    setArea(a.id)
    if (!v.goal) v.lead = { yaw: v.yaw, pitch: v.pitch }
    v.goal = { yaw: nearest(v.yaw, -a.at[0] * RAD), pitch: a.at[1] * RAD }
  }
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const v = view.current
    v.goal = null; v.vy = 0; v.vp = 0
    v.drag = { x: e.clientX, y: e.clientY }
  }
  const move = (e) => {
    const v = view.current
    if (!v.drag) return
    v.yaw += (e.clientX - v.drag.x) * 0.007
    v.pitch = Math.max(-1.2, Math.min(1.2, v.pitch + (e.clientY - v.drag.y) * 0.007))
    v.drag = { x: e.clientX, y: e.clientY }
  }
  const up = () => { view.current.drag = null }

  return (
    <section className="sphere-band">
      <div className="wrap sphere-in">
        <div>
          <h2>{text.tools}</h2>
          <ul className="areas">
            {AREAS.map((a) => (
              <li key={a.id}>
                <button type="button" aria-pressed={area === a.id} onClick={() => choose(a)} style={{ '--c': a.color }}>{a.name[language]}</button>
                <span className="sr">: {a.items.map((i) => pick(i, language)).join(', ')}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="pause" onClick={() => setPaused(!paused)}>{paused ? text.play : text.pause}</button>
        </div>
        <canvas ref={canvas} aria-hidden="true" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      </div>
    </section>
  )
}
