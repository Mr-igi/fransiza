import { useEffect, useState } from 'react'
import Ikona from '../components/Ikona.jsx'
import Casa from '../components/Casa.jsx'
import { cena } from '../components/Delovi.jsx'
import { meni as svi, lokal } from '../podaci.js'

const meni = svi.filter((k) => k.stavke.length)

// Adresa može da bude #kafa ili #slatko/Mocha%20Pistachio
function izAdrese() {
  let deo = ''
  try { deo = decodeURIComponent(location.hash.slice(1)) } catch { /* neispravna adresa: ide prva kategorija */ }
  const [id, ime] = deo.split('/')
  const k = meni.find((x) => x.id === id)
  return k && [k.id, Math.max(0, k.stavke.findIndex((s) => s.naziv === ime))]
}

export default function Meni() {
  const [kat, setKat] = useState(() => izAdrese()?.[0] ?? meni[0].id)
  const [i, setI] = useState(() => izAdrese()?.[1] ?? 0)
  const [puna, setPuna] = useState(false)
  const k = meni.find((x) => x.id === kat)
  const s = k.stavke[i]
  const imaCena = meni.some((x) => x.stavke.some((y) => y.cena != null))
  useEffect(() => { setPuna(false); const t = setTimeout(() => setPuna(true), 60); return () => clearTimeout(t) }, [kat, i])
  useEffect(() => {
    const f = () => { const n = izAdrese(); if (n) { setKat(n[0]); setI(n[1]) } }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  const izaberi = (id) => { setKat(id); setI(0); history.replaceState(null, '', '#' + id) }
  return <>
    <section className="odeljak krem vrh">
      <div className="container-fluid sirina">
        <h1 className="mega">Meni</h1>
        <p className="uvod">Ovo je jedini dokument koji ovde treba da pročitaš do kraja.</p>
        <div className="kategorije" role="group" aria-label="Kategorije">
          {meni.map((x) => <button type="button" key={x.id} aria-pressed={x.id === kat} className={`ziva ${x.id === kat ? 'on' : ''}`} onClick={() => izaberi(x.id)}><Ikona ime={x.ikona} />{x.naziv}</button>)}
        </div>
      </div>
    </section>
    <section className="odeljak zelena meni-telo">
      <div className="container-fluid sirina"><div className="row g-5">
        <div className="col-lg-5 order-lg-2"><div className="anatomija">
          <Casa key={kat + i} {...s} puna={puna} oznake /><p>{s.naziv}</p>
        </div></div>
        <div className="col-lg-7 order-lg-1">
          <h2 className="veliki">{k.naziv}</h2>
          <p className="uvod levo">{k.uvod}</p>
          <ul className="list-unstyled stavke">
            {k.stavke.map((x, n) => <li key={x.naziv}><button type="button" className={n === i ? 'on' : ''} aria-pressed={n === i} onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)}>
              <span className="stavka-ime">{x.naziv}{x.mera && <em>{x.mera}</em>}</span><i />{cena(x.cena) && <b>{cena(x.cena)}</b>}
              {x.sastojci && <small>{x.sastojci}</small>}
              {x.vece && <small className="vece">{x.vece.map(([m, c]) => <span key={m}>{m} <strong>{cena(c)}</strong></span>)}</small>}
            </button></li>)}
          </ul>
          {!imaCena && <p className="napomena jaka">Cene uskoro stižu na sajt. Do tada: <a href={lokal.telLink}>{lokal.telefon}</a>.</p>}
          <p className="napomena">{imaCena && 'Cene su u dinarima. '}Za alergene i sastojke pitaj osoblje. Alkohol ne služimo mlađima od 18 godina.</p>
        </div>
      </div></div>
    </section>
  </>
}
