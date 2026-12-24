import { useEffect, useRef, useState } from 'react'
import Ikona from '../components/Ikona.jsx'
import Casa from '../components/Casa.jsx'
import Basta from '../components/Basta.jsx'
import { galerija, grupe, meni, lokal } from '../podaci.js'

const pica = meni.flatMap((k) => k.stavke)
function Prizor({ g, puna }) {
  if (g.foto) return <img src={g.foto} alt="" loading="lazy" />
  if (g.scena) return <Basta sat={g.sat} />
  if (g.pice) return <Casa {...pica.find((p) => p.naziv === g.pice)} puna={puna} />
  return <Ikona ime={g.ikona} />
}

export default function Galerija() {
  const [f, setF] = useState(null)
  const [o, setO] = useState(null)
  const dijalog = useRef(null)
  const lista = galerija.filter((g) => !f || g.grupa === f)
  const crtezi = galerija.some((g) => !g.foto)
  const idi = (d) => setO((x) => x == null ? x : (x + d + lista.length) % lista.length)
  useEffect(() => { const d = dijalog.current; if (o != null && !d.open) d.showModal(); if (o == null && d.open) d.close() }, [o])
  return <>
    <section className="odeljak krem vrh"><div className="container-fluid sirina">
      <h1 className="mega">Dokazni materijal</h1>
      <p className="uvod">{f ? grupe[f] : 'Bez filtera. Dobro, možda jedan.'}</p>
      <div className="kategorije" role="group" aria-label="Grupe">
        {[null, ...Object.keys(grupe)].map((g) => <button type="button" key={g ?? 'sve'} aria-pressed={f === g} className={`ziva ${f === g ? 'on' : ''}`} onClick={() => setF(g)}>{g ?? 'Sve'}</button>)}
      </div>
      <div className="dokazi">{lista.map((g, i) => <button type="button" key={g.opis} className={`dokaz ziva ${g.boja ?? ''} ${g.siroko ? 'siroko' : ''}`} onClick={() => setO(i)}>
        <span className="dokaz-slika"><Prizor g={g} /></span><span className="dokaz-opis"><span className="visually-hidden">Uvećaj: </span>{g.opis}</span></button>)}</div>
      {crtezi && <p className="napomena">Fotograf je na putu. Do tada smo dokaze nacrtali.</p>}
    </div></section>
    <section className="odeljak zelena"><div className="container-fluid sirina"><div className="row align-items-center g-4">
      <div className="col-lg-8"><h2 className="veliki">Imaš bolju sliku?</h2><p className="uvod levo">Označi nas na Instagramu.</p></div>
      <div className="col-lg-4 text-lg-end"><a className="krug ziva narandza" href={lokal.instagram} target="_blank" rel="noreferrer"><Ikona ime="instagram" />{lokal.instagramIme}</a></div>
    </div></div></section>
    <dialog ref={dijalog} className="uvecano" aria-label="Uvećan prikaz" onClose={() => setO(null)} onClick={(e) => e.target === dijalog.current && setO(null)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') idi(1); if (e.key === 'ArrowLeft') idi(-1) }}>
      {o != null && lista[o] && <div>
        <div className={`uvecana-slika ziva on ${lista[o].boja ?? ''}`} role="img" aria-label={lista[o].alt}><Prizor key={o} g={lista[o]} puna /></div>
        <div className="uvecano-dno"><button type="button" className="ziva nazad" aria-label="Prethodno" onClick={() => idi(-1)}><Ikona ime="strelica" /></button>
          <p aria-live="polite">{lista[o].opis}</p>
          <button type="button" className="ziva" aria-label="Sledeće" onClick={() => idi(1)}><Ikona ime="strelica" /></button>
          <button type="button" className="zatvori" onClick={() => setO(null)}>Zatvori</button></div>
      </div>}
    </dialog>
  </>
}
