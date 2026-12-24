import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fontsource-variable/hanken-grotesk'
import './stil.css'
import { Zaglavlje, Podnozje } from './components/Delovi.jsx'
import Pocetna from './pages/Pocetna.jsx'
import Meni from './pages/Meni.jsx'
import ONama from './pages/ONama.jsx'
import Galerija from './pages/Galerija.jsx'
import Kontakt from './pages/Kontakt.jsx'

const root = document.getElementById('root')
const strana = root.dataset.page
const Strana = { pocetna: Pocetna, meni: Meni, 'o-nama': ONama, galerija: Galerija, kontakt: Kontakt }[strana]

createRoot(root).render(
  <StrictMode>
    <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
    <Zaglavlje strana={strana} />
    <main id="sadrzaj"><Strana /></main>
    <Podnozje />
  </StrictMode>,
)
