import { useEffect, useRef, useState } from 'react'
import Ikona from './Ikona.jsx'
import { lokal } from '../podaci.js'

export const strane = [
  ['pocetna', 'Početna', './index.html'], ['meni', 'Meni', './meni.html'], ['o-nama', 'O nama', './o-nama.html'],
  ['galerija', 'Galerija', './galerija.html'], ['kontakt', 'Kontakt', './kontakt.html'],
]

export const cena = (c) => (c == null ? null : `${c.toLocaleString('sr-Latn-RS')} RSD`)

export function beogradSat() {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':').map(Number)
  return h + m / 60
}

export function useOtvoreno() {
  const [s, setS] = useState(beogradSat)
  useEffect(() => { const i = setInterval(() => setS(beogradSat()), 30000); return () => clearInterval(i) }, [])
  const otvoreno = s >= lokal.otvara && s < lokal.zatvara
  return { otvoreno, tekst: otvoreno ? 'Otvoreno je. Sto te čeka.' : 'Zatvoreno. Vidimo se u 8.' }
}

// Element čija ikonica oživi na miš, fokus ili dodir
export function Ziva({ as: T = 'div', className = '', children, onClick, ...p }) {
  const [on, setOn] = useState(false)
  return <T className={`ziva ${on ? 'on' : ''} ${className}`} {...p}
    onPointerDown={(e) => { if (e.pointerType !== 'mouse') setOn((v) => !v) }} onClick={onClick}>{children}</T>
}

// Crtež koji lagano putuje dok skroluješ, kao slike u template-u
export function Plovi({ brzina = .12, className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let f
    const go = () => { cancelAnimationFrame(f); f = requestAnimationFrame(() => {
      const el = ref.current; if (!el) return
      const r = el.parentElement.getBoundingClientRect()
      el.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) * brzina).toFixed(1)}px)`
    }) }
    go(); addEventListener('scroll', go, { passive: true })
    return () => { cancelAnimationFrame(f); removeEventListener('scroll', go) }
  }, [brzina])
  return <div ref={ref} className={`plovi ${className}`}>{children}</div>
}

export function Zaglavlje({ strana }) {
  const [meni, setMeni] = useState(false)
  const [dole, setDole] = useState(false)
  useEffect(() => {
    const f = () => setDole(scrollY > 40)
    const esc = (e) => e.key === 'Escape' && setMeni(false)
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('keydown', esc)
    return () => { removeEventListener('scroll', f); removeEventListener('keydown', esc) }
  }, [])
  return (
    <header className={`navbar navbar-expand-lg zaglavlje ${dole || meni ? 'puno' : ''} ${strana === 'pocetna' ? 'preko' : ''}`}>
      <div className="container-fluid sirina">
        <a className="navbar-brand" href="./index.html">FRANŠIZA</a>
        <button className={`navbar-toggler hamburger ${meni ? 'on' : ''}`} aria-expanded={meni} aria-controls="nav" aria-label={meni ? 'Zatvori meni' : 'Otvori meni'} onClick={() => setMeni(!meni)}>
          <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14h24" /><path d="M8 20h24" /><path d="M8 26h24" /></svg>
        </button>
        <nav id="nav" className={`navbar-collapse collapse ${meni ? 'show' : ''}`} aria-label="Glavna navigacija">
          <ul className="navbar-nav mx-lg-auto">
            {strane.map(([id, ime, href]) => <li className="nav-item" key={id}><a className={`nav-link ${id === strana ? 'active' : ''}`} aria-current={id === strana ? 'page' : undefined} href={href}>{ime}</a></li>)}
          </ul>
          <a className="btn dugme ziva" href={lokal.navigacija} target="_blank" rel="noreferrer"><Ikona ime="pin" />Kako do nas</a>
        </nav>
      </div>
    </header>
  )
}

export function Podnozje() {
  const slova = [...'FRANŠIZA']
  return (
    <footer className="podnozje">
      <div className="container-fluid sirina">
        <div className="row gy-5">
          <div className="col-lg-5">
            <p className="veliki-tekst">Ime je Franšiza, a&nbsp;adresa je jedna.</p>
          </div>
          <div className="col-6 col-lg-2"><ul className="list-unstyled">{strane.map(([id, ime, href]) => <li key={id}><a href={href}>{ime}</a></li>)}</ul></div>
          <div className="col-6 col-lg-2"><ul className="list-unstyled">
            <li><a className="ziva" href={lokal.instagram} target="_blank" rel="noreferrer"><Ikona ime="instagram" />Instagram</a></li>
            <li><a className="ziva" href={lokal.telLink}><Ikona ime="telefon" />Pozovi</a></li>
            <li><a className="ziva" href={lokal.mapa} target="_blank" rel="noreferrer"><Ikona ime="pin" />Mapa</a></li>
          </ul></div>
          <div className="col-lg-3"><address>{lokal.adresa}<br />{lokal.grad}<br />{lokal.telefon}<br />Svakog dana 08–24h</address></div>
        </div>
        <div className="ogromno" aria-hidden="true">{slova.map((s, i) => <span key={i}>{s}</span>)}</div>
        <p className="sitno">© {new Date().getFullYear()} Caffe Franšiza</p>
      </div>
    </footer>
  )
}
