import { useState } from 'react'
import Ikona from '../components/Ikona.jsx'
import { Ziva } from '../components/Delovi.jsx'
import { lokal, verujemo, pogodnosti, ekipa } from '../podaci.js'

function Lanac() {
  const [puko, setPuko] = useState(false)
  return <button type="button" className={`lanac ${puko ? 'puko' : ''}`} aria-pressed={puko} onClick={() => setPuko(!puko)}>
    <svg viewBox="0 0 520 260" aria-hidden="true">
      <g className="l1"><rect x="20" y="95" width="150" height="70" rx="35" /><rect x="36" y="111" width="118" height="38" rx="19" /></g>
      <g className="l2"><path d="M262 95h-67a35 35 0 0 0 0 70h67" /><path d="M262 111h-65a19 19 0 0 0 0 38h65" /></g>
      <g className="l3"><path d="M262 95h63a35 35 0 0 1 0 70h-63" /><path d="M262 111h61a19 19 0 0 1 0 38h-61" /></g>
      <g className="l4"><rect x="350" y="95" width="150" height="70" rx="35" /><rect x="366" y="111" width="118" height="38" rx="19" /></g>
      <path className="iskre" d="M260 70V36M232 78l-20-26M288 78l20-26M260 190v34M232 182l-20 26M288 182l20 26" />
    </svg>
    <span>{puko ? 'Eto. Nismo lanac.' : 'Pritisni i proveri'}</span>
  </button>
}

export default function ONama() {
  return <>
    <section className="odeljak zelena vrh"><div className="container-fluid sirina"><div className="row g-5 align-items-center">
      <div className="col-lg-7"><h1 className="veliki">Ne, nismo lanac. Samo se tako zovemo.</h1>
        <p className="veliki-tekst">Najčešće pitanje koje dobijamo nije „šta ćete popiti“, nego „čija ste vi franšiza?“</p>
        <p className="tekst">Ničija. Franšiza nam je ime. Nemamo centralu u inostranstvu ni priručnik od trista strana. Imamo kafu, baštu i Mirijevo.</p>
        {lokal.pricaOImenu && <p className="tekst"><b>Kako smo dobili ime: </b>{lokal.pricaOImenu}</p>}
        {lokal.godinaOtvaranja && <p className="tekst"><b>Tu smo od {lokal.godinaOtvaranja}.</b></p>}
      </div>
      <div className="col-lg-5"><Lanac /></div>
    </div></div></section>
    <section className="odeljak krem"><div className="container-fluid sirina">
      <h2 className="mega">U šta verujemo</h2>
      <div className="row g-5 verujemo">{verujemo.map((v) => <div className="col-md-4" key={v.naslov}><Ziva><Ikona ime={v.ikona} /><h3>{v.naslov}</h3><p>{v.tekst}</p></Ziva></div>)}</div>
    </div></section>
    <section className="odeljak braon"><div className="container-fluid sirina"><div className="row g-5">
      <div className="col-lg-4"><h2 className="veliki">Šta te čeka</h2></div>
      <div className="col-lg-8"><ul className="list-unstyled pogodnosti">{pogodnosti.map((p) => <Ziva as="li" key={p.naziv}><Ikona ime={p.ikona} />{p.naziv}</Ziva>)}</ul></div>
    </div></div></section>
    {ekipa.length > 0 && <section className="odeljak krem"><div className="container-fluid sirina"><h2 className="veliki">Ljudi iza šanka</h2>
      <div className="row g-4">{ekipa.map((e) => <div className="col-6 col-lg-3" key={e.ime}>{e.foto && <div className="ram foto"><img src={e.foto} alt={e.ime} loading="lazy" /></div>}<h3 className="mt-3">{e.ime}</h3><p>{e.opis}</p></div>)}</div></div></section>}
  </>
}
