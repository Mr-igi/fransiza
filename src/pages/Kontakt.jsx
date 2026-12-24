import { useState } from 'react'
import Ikona from '../components/Ikona.jsx'
import { Ziva, useOtvoreno } from '../components/Delovi.jsx'
import { lokal, dolazak, pitanja } from '../podaci.js'

export default function Kontakt() {
  const { otvoreno, tekst } = useOtvoreno()
  const [d, setD] = useState(0)
  const [p, setP] = useState(0)
  return <>
    <section className="odeljak zelena vrh"><div className="container-fluid sirina">
      <h1 className="veliki">Lako nas je naći. Teže je otići.</h1>
      <div className="row g-4 kontakti">
        <div className="col-sm-6 col-xl-3"><a className="ziva" href={lokal.mapa} target="_blank" rel="noreferrer"><Ikona ime="pin" /><b>{lokal.adresa}</b><span>{lokal.grad}, Zvezdara</span></a></div>
        <div className="col-sm-6 col-xl-3"><a className="ziva" href={lokal.telLink}><Ikona ime="telefon" /><b>{lokal.telefon}</b><span>Najbrži način</span></a></div>
        <div className="col-sm-6 col-xl-3"><Ziva><Ikona ime="sat" /><b>Pon–ned, 08–24h</b><span className={otvoreno ? 'otv' : ''}>{tekst}</span></Ziva></div>
        <div className="col-sm-6 col-xl-3"><a className="ziva" href={lokal.instagram} target="_blank" rel="noreferrer"><Ikona ime="instagram" /><b>{lokal.instagramIme}</b><span>Slike i najave</span></a></div>
      </div>
      {lokal.email && <p className="tekst mt-4"><a href={`mailto:${lokal.email}`}>{lokal.email}</a></p>}
    </div></section>
    <section className="odeljak krem"><div className="container-fluid sirina">
      <h2 className="mega">Kako do nas</h2>
      <div className="row g-4">
        <div className="col-lg-5"><div className="dolazak">{dolazak.map((x, i) => <button type="button" key={x.naslov} aria-pressed={d === i} className={d === i ? 'on ziva' : ''} onMouseEnter={() => setD(i)} onFocus={() => setD(i)} onClick={() => setD(i)}><Ikona ime={x.ikona} /><span><b>{x.naslov}</b>{x.tekst}</span></button>)}</div></div>
        <div className="col-lg-7"><div className="ram mapa"><iframe title="Mapa: Caffe Franšiza, Mirijevski venac 16A" src={lokal.mapaEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a className="btn dugme ziva" href={lokal.navigacija} target="_blank" rel="noreferrer"><Ikona ime="strelica" />Pokreni navigaciju</a></div></div>
      </div>
    </div></section>
    <section className="odeljak braon"><div className="container-fluid sirina"><div className="row g-5">
      <div className="col-lg-4"><h2 className="veliki">Česta pitanja</h2></div>
      <div className="col-lg-8"><div className="pitanja">{pitanja.map(([q, a], i) => <div key={q} className={p === i ? 'on' : ''}>
        <h3><button type="button" id={`q${i}`} aria-expanded={p === i} aria-controls={`o${i}`} onClick={() => setP(p === i ? -1 : i)}>{q}<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 16h22" /><path className="uspravna" d="M16 5v22" /></svg></button></h3>
        <div id={`o${i}`} role="region" aria-labelledby={`q${i}`} className="odgovor" inert={p !== i}><p>{a}</p></div></div>)}</div></div>
    </div></div></section>
  </>
}
