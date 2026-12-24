import { useEffect, useRef, useState } from 'react'
import Ikona from '../components/Ikona.jsx'
import Casa from '../components/Casa.jsx'
import Basta from '../components/Basta.jsx'
import { Ziva, Plovi, cena, beogradSat, useOtvoreno } from '../components/Delovi.jsx'
import { lokal, izdvojeno, uslovi, zaKoga, recenzije } from '../podaci.js'

const poruka = (s) => s < 11 ? 'Prva kafa. Ne pričaj mi ništa.' : s < 14 ? 'Druga kafa. Sad može.' : s < 17 ? 'Laptop otvoren, mail nije.'
  : s < 20 ? 'Kancelarija zatvorena, bašta nije.' : s < 23 ? 'Samo još jedno.' : 'Fajront je u ponoć. Navodno.'

function Naslovna() {
  const [sat, setSat] = useState(() => { const s = beogradSat(); return s < 8 ? 9 : Math.round(s * 2) / 2 })
  const h = Math.floor(sat), prikaz = `${String(h).padStart(2, '0')}:${sat % 1 ? '30' : '00'}`
  return (
    <section className="naslovna">
      <div className="naslovna-tekst">
        <h1>Jedina Franšiza sa samo jednom adresom.</h1>
        <p>Dobra kafa i bašta u Mirijevu. Lanac nismo, ali se gosti rado vezuju.</p>
        <div className="d-flex flex-wrap gap-3">
          <a className="btn dugme ziva" href={lokal.navigacija} target="_blank" rel="noreferrer"><Ikona ime="pin" />Kako do nas</a>
          <a className="btn dugme svetlo ziva" href="./meni.html"><Ikona ime="solja" />Pogledaj meni</a>
        </div>
        <div className="ime-red" aria-hidden="true"><span>FRANŠIZA</span></div>
      </div>
      <div className="naslovna-slika">
        <Basta sat={sat} interaktivna />
        <div className="dan">
          <label htmlFor="sat"><strong>{prikaz}</strong><span>{poruka(sat)}</span></label>
          <input id="sat" type="range" className="form-range" min="8" max="24" step="0.5" value={sat} aria-valuetext={`${prikaz}. ${poruka(sat)}`} onChange={(e) => setSat(+e.target.value)} />
        </div>
      </div>
    </section>
  )
}

function Traka() {
  const { tekst } = useOtvoreno()
  return (
    <section className="traka" aria-label="Osnovne informacije"><div className="container-fluid sirina"><div className="row g-0">
      <a className="col-md-4 ziva" href={lokal.mapa} target="_blank" rel="noreferrer"><Ikona ime="pin" /><span><b>{lokal.adresa}</b>Mirijevo, Zvezdara</span></a>
      <Ziva className="col-md-4"><Ikona ime="sat" /><span><b>Svakog dana 08–24h</b>{tekst}</span></Ziva>
      <a className="col-md-4 ziva" href={lokal.telLink}><Ikona ime="telefon" /><span><b>{lokal.telefon}</b>Pozovi, javljamo se</span></a>
    </div></div></section>
  )
}

function Pokretna() {
  const niz = [['KAFA', 'zrno'], ['BAŠTA', 'basta'], ['MIRIJEVO', 'pin'], ['EKIPA', 'ljudi']]
  return <div className="pokretna" aria-hidden="true"><div>{[0, 1, 2, 3].map((k) => niz.map(([t, i]) => <span className="ziva" key={k + t}>{t}<Ikona ime={i} /></span>))}</div></div>
}

function Uslovi() {
  const [da, setDa] = useState([])
  const sve = da.length === uslovi.length
  return (
    <section className="odeljak krem">
      <div className="container-fluid sirina">
        <Plovi className="crtez-levo" brzina={.14}><Ziva><Ikona ime="solja" /></Ziva></Plovi>
        <h2 className="mega">Uslovi franšize</h2>
        <p className="uvod">Pročitaj pažljivo. Sitnih slova nema.</p>
        <div className="row g-4 uslovi">
          {uslovi.map((u, i) => {
            const on = da.includes(i)
            return <div className="col-sm-6 col-xl-3" key={u.naslov}>
              <button type="button" className={`uslov ziva ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => setDa((s) => s.includes(i) ? s.filter((x) => x !== i) : [...s, i])}>
                <Ikona ime={u.ikona} />
                <span className="uslov-naslov">{u.naslov}</span>
                <span>{u.tekst}</span>
                <span className="kvacica"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="5" /><path pathLength="1" d="M9 17l5 5 10-13" /></svg>{on ? 'Prihvaćeno' : 'Prihvatam'}</span>
              </button>
            </div>
          })}
        </div>
        <p className={`presuda ${sve ? 'vazi' : ''}`} role="status">{sve ? 'Ugovor važi. Vidimo se u bašti.' : `Prihvaćeno ${da.length} od ${uslovi.length}. Bez pritiska.`}</p>
      </div>
    </section>
  )
}

function Izdvojeno() {
  return (
    <section className="odeljak zelena">
      <div className="container-fluid sirina">
        <h2 className="veliki">Najtraženije stavke ugovora</h2>
        <div className="row g-4 align-items-stretch">
          {izdvojeno.filter((p) => p.naziv).map((p) => <div className="col-6 col-lg-3" key={p.naziv}>
            <a className="pice ziva" href={`./meni.html#${p.link}/${encodeURIComponent(p.naziv)}`}>
              <div className="ram"><Casa {...p} /></div>
              <div className="pice-red"><h3>{p.naziv}</h3>{cena(p.cena) && <b>{cena(p.cena)}</b>}</div>
              <p>{p.opis}</p>
            </a>
          </div>)}
        </div>
        <div className="text-center"><a className="krug ziva" href="./meni.html"><Ikona ime="strelica" />Ceo meni</a></div>
      </div>
    </section>
  )
}

function ZaKoga() {
  const [a, setA] = useState(0)
  return (
    <section className="odeljak braon">
      <div className="container-fluid sirina">
        <h2 className="veliki">Kancelarija do pet, dnevna soba posle</h2>
        <div className="paneli">
          {zaKoga.map((z, i) => <button type="button" key={z.naslov} className={`panel ${a === i ? 'on ziva' : ''}`} aria-pressed={a === i}
            onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)}>
            <Ikona ime={z.ikona} /><span className="panel-naslov">{z.naslov}</span><span>{z.tekst}</span>
          </button>)}
        </div>
      </div>
    </section>
  )
}

function Recenzije() {
  if (!recenzije.length) return null
  return <section className="odeljak krem"><div className="container-fluid sirina"><h2 className="veliki">Šta kažu potpisnici</h2>
    <div className="row g-4">{recenzije.map((r) => <div className="col-md-4" key={r.ime}><blockquote className="recenzija"><p>„{r.tekst}“</p><footer>{r.link ? <a href={r.link}>{r.ime}</a> : r.ime}</footer></blockquote></div>)}</div></div></section>
}

function Potpis() {
  const platno = useRef(null), crta = useRef(false)
  const [ima, setIma] = useState(false)
  const pripremi = () => {
    const c = platno.current, k = devicePixelRatio || 1
    c.width = c.clientWidth * k; c.height = c.clientHeight * k
    const x = c.getContext('2d'); x.scale(k, k); x.lineWidth = 2.200; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#000'
  }
  const obrisi = () => { pripremi(); setIma(false) }
  useEffect(() => {
    pripremi()
    let w = platno.current.clientWidth
    // Promena širine ili okretanje telefona ne sme da obriše potpis
    const r = () => {
      const c = platno.current
      if (c.clientWidth === w) return
      const stari = document.createElement('canvas')
      const sirina = w, visina = c.clientHeight
      stari.width = c.width; stari.height = c.height
      stari.getContext('2d').drawImage(c, 0, 0)
      w = c.clientWidth
      const k = Math.min(1, w / sirina)
      pripremi()
      c.getContext('2d').drawImage(stari, 0, 0, sirina * k, visina * k)
    }
    addEventListener('resize', r); return () => removeEventListener('resize', r)
  }, [])
  const tacka = (e) => { const r = platno.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  return (
    <section className="odeljak krem potpis">
      <div className="container-fluid sirina"><div className="row g-5 align-items-center">
        <div className="col-lg-7">
          <h2 className="veliki">Potpis nije potreban. Dovoljno je da svratiš.</h2>
          <p className="uvod levo">{lokal.adresa}, svakog dana od 8 do ponoći.</p>
          <div className="d-flex flex-wrap gap-3">
            <a className="btn dugme ziva" href={lokal.mapa} target="_blank" rel="noreferrer"><Ikona ime="pin" />Otvori mapu</a>
            <a className="btn dugme tamno ziva" href={lokal.telLink}><Ikona ime="telefon" />Pozovi nas</a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="papir">
            <p>{ima ? 'Pravno ne znači ništa. Nama znači.' : 'Ako baš hoćeš, potpiši ovde.'}</p>
            <canvas ref={platno} aria-label="Polje za potpis, samo za zabavu"
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); crta.current = true; const x = platno.current.getContext('2d'); x.beginPath(); x.moveTo(...tacka(e)) }}
              onPointerMove={(e) => { if (!crta.current) return; const x = platno.current.getContext('2d'); x.lineTo(...tacka(e)); x.stroke(); if (!ima) setIma(true) }}
              onPointerUp={() => { crta.current = false }} onPointerCancel={() => { crta.current = false }} />
            <div className="papir-dno"><span>Gost</span><button type="button" onClick={obrisi} disabled={!ima}>Obriši</button></div>
          </div>
        </div>
      </div></div>
    </section>
  )
}

export default function Pocetna() {
  return <><Naslovna /><Traka /><Pokretna /><Uslovi /><Izdvojeno /><ZaKoga /><Recenzije /><Potpis /></>
}
