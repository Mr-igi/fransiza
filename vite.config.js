import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { lokal, meni } from './src/podaci.js'

// Osnovni podaci i cenovnik za posetioce i pretraživače bez JavaScript-a
const bez = (t) => String(t).replace(/[&<>]/g, (z) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[z])
const bezSkripti = () => ({
  name: 'bez-skripti',
  transformIndexHtml: (html) => html.replace('<div id="root"', `<noscript><div style="max-width:40rem;margin:auto;padding:24px;color:#eadac5;font:18px/1.6 sans-serif">
    <style>body{background:#384337}</style>
    <h1>Caffe Franšiza</h1>
    <p>${bez(lokal.adresa)}, ${bez(lokal.grad)}<br>Svakog dana 08–24h<br><a style="color:#eadac5" href="${lokal.telLink}">${bez(lokal.telefon)}</a></p>
    ${meni.map((k) => `<h2>${bez(k.naziv)}</h2><ul>${k.stavke.map((s) => `<li>${bez(s.naziv)}${s.cena == null ? '' : `: ${s.cena} RSD`}</li>`).join('')}</ul>`).join('')}
  </div></noscript>
  <div id="root"`),
})

// Pet pravih HTML stranica: svaka ima svoj naslov i meta opis za pretraživače.
export default defineConfig({
  base: './',
  plugins: [react(), bezSkripti()],
  build: {
    rollupOptions: { input: ['index.html', 'meni.html', 'o-nama.html', 'galerija.html', 'kontakt.html'] },
  },
})
