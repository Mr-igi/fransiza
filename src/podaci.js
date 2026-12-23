// ─────────────────────────────────────────────────────────────
//  SVE ŠTO SE MENJA NA SAJTU JE U OVOM FAJLU
//  null = podatak još nedostaje. Sajt ga preskače dok se ne upiše.
// ─────────────────────────────────────────────────────────────

export const lokal = {
  adresa: 'Mirijevski venac 16A',
  grad: '11160 Beograd',
  telefon: '011 343 0075',
  telLink: 'tel:+381113430075',
  otvara: 8,
  zatvara: 24,
  email: null,
  instagram: 'https://www.instagram.com/caffefransiza',
  instagramIme: '@caffefransiza',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Mirijevski+venac+16A+Beograd',
  navigacija: 'https://www.google.com/maps/dir/?api=1&destination=Mirijevski+venac+16A+Beograd',
  mapaEmbed: 'https://www.google.com/maps?q=Mirijevski+venac+16A+Beograd&z=16&hl=sr&output=embed',
  karticePotvrdjene: false, // true = „Plaćanje karticom“ se pojavljuje na stranici O nama
  pricaOImenu: null,
  godinaOtvaranja: null,
}

// Boje slojeva u čašama
const ESP = '#4a2a18', MLEKO = '#f3e3cb', PENA = '#fffaf0', KAFA = '#6b3f24', BELA = '#b98a5e', COKO = '#3d2013', KARAMELA = '#c67a2c', PISTAC = '#a9b36b'

// cena: broj u dinarima. mera: osnovna veličina. vece: [[mera, cena], ...]
// casa: espreso | solja | fildzan | visoka | cinija | krigla | flasa | vino | koktel
// slojevi: [boja, udeo u čaši, naziv] od dna ka vrhu. Ukrasi: toplo, slag, sladoled, led, slamka, limun, mehurici
export const meni = [
  {
    id: 'kafa', naziv: 'Kafa', ikona: 'zrno', uvod: 'Zbog nje si ustao. Mi smo tu da se isplati.',
    stavke: [
      { naziv: 'Espresso', cena: 235, casa: 'espreso', toplo: true, slojevi: [[ESP, .7, 'espreso'], ['#b9793f', .12, 'krema']] },
      { naziv: 'Macchiato', cena: 250, casa: 'espreso', toplo: true, slojevi: [[ESP, .62, 'espreso'], [PENA, .2, 'mleko']] },
      { naziv: 'Domaća kafa', mera: '0,2 l', cena: 275, sastojci: 'Mlevena kafa, voda', casa: 'fildzan', toplo: true, slojevi: [['#2b1810', .18, 'talog'], [ESP, .55, 'kafa'], ['#9a6536', .12, 'kajmak']] },
      { naziv: 'Espresso sa mlekom', cena: 280, casa: 'espreso', toplo: true, slojevi: [[ESP, .5, 'espreso'], [BELA, .32, 'mleko']] },
      { naziv: 'Espresso sa šlagom', cena: 290, casa: 'espreso', slag: true, slojevi: [[ESP, .72, 'espreso'], [PENA, .28, 'šlag']] },
      { naziv: 'Espresso sa sladoledom', cena: 310, casa: 'espreso', sladoled: true, slojevi: [[ESP, .72, 'espreso'], [MLEKO, .28, 'sladoled']] },
      { naziv: 'Dupli espresso', cena: 320, casa: 'solja', toplo: true, slojevi: [[ESP, .7, 'espreso × 2'], ['#b9793f', .1, 'krema']] },
      { naziv: 'Filter kafa', mera: '0,2 l', cena: 330, sastojci: 'Mlevena kafa, voda', casa: 'solja', toplo: true, slojevi: [[KAFA, .82, 'filter kafa']] },
      { naziv: 'Nescafé', mera: '0,2 l', cena: 340, sastojci: 'Instant kafa, voda', casa: 'solja', toplo: true, slojevi: [['#7a4a2a', .72, 'instant kafa'], ['#c39a70', .12, 'pena']] },
    ],
  },
  {
    id: 'mleko', naziv: 'Cappuccino i latte', ikona: 'solja', uvod: 'Za jutra koja ne vole nagle pokrete.',
    stavke: [
      { naziv: 'Cappuccino', mera: '0,2 l', cena: 325, sastojci: 'Espreso, mleko, mlečna pena', casa: 'solja', toplo: true, slojevi: [[ESP, .3, 'espreso'], ['#c39a70', .3, 'mleko'], [PENA, .3, 'mlečna pena']] },
      { naziv: 'Caffè Latte', mera: '0,2 l', cena: 328, sastojci: 'Espreso, puno mleka', casa: 'visoka', toplo: true, slojevi: [[ESP, .25, 'espreso'], ['#d2ae86', .6, 'puno mleka']] },
      { naziv: 'Cinnamon Latte', mera: '0,2 l', cena: 328, sastojci: 'Espreso, mleko, cimet', casa: 'visoka', toplo: true, slojevi: [[ESP, .25, 'espreso'], ['#d2ae86', .52, 'mleko'], ['#a4562a', .08, 'cimet']] },
      { naziv: 'Caramel Macchiato', mera: '0,2 l', cena: 365, sastojci: 'Espreso, mleko, sirup od karamele', casa: 'visoka', toplo: true, slojevi: [[KARAMELA, .16, 'karamela'], [MLEKO, .44, 'mleko'], [ESP, .24, 'espreso']] },
      { naziv: 'Choco Cookie Latte', mera: '0,2 l', cena: 370, sastojci: 'Espreso, mleko, čokolada, keks', casa: 'visoka', toplo: true, slojevi: [[COKO, .16, 'čokolada'], [MLEKO, .34, 'mleko'], [KAFA, .22, 'espreso'], ['#c99a5b', .12, 'keks']] },
      { naziv: 'Latte Macchiato', mera: '0,2 l', cena: 378, sastojci: 'Mleko, espreso, mlečna pena', casa: 'visoka', toplo: true, slojevi: [[MLEKO, .44, 'mleko'], ['#8b5a35', .22, 'espreso'], [PENA, .2, 'mlečna pena']] },
    ],
  },
  {
    id: 'slatko', naziv: 'Mocha i slatke kafe', ikona: 'caj', uvod: 'Desert koji se pravi da je kafa.',
    stavke: [
      { naziv: 'Karamel kafa', mera: '0,2 l', cena: 365, vece: [['0,3 l', 405], ['0,5 l', 435]], sastojci: 'Crna, bela, karamel', casa: 'solja', toplo: true, slojevi: [[KARAMELA, .25, 'karamel'], [KAFA, .58, 'kafa']] },
      { naziv: 'Krem kafa', mera: '0,2 l', cena: 370, vece: [['0,3 l', 410], ['0,5 l', 440]], sastojci: 'Sa šlagom ili pavlakom', casa: 'visoka', slag: true, slojevi: [[BELA, .78, 'krem kafa'], [PENA, .22, 'šlag']] },
      { naziv: 'Double Dutch', mera: '0,2 l', cena: 370, vece: [['0,3 l', 405], ['0,5 l', 435]], sastojci: 'Crni, beli, nana, boli', casa: 'solja', slojevi: [[COKO, .82, 'Double Dutch']] },
      { naziv: 'Kafa sa medom', mera: '0,2 l', cena: 375, casa: 'solja', toplo: true, slojevi: [['#e0a02c', .2, 'med'], [KAFA, .62, 'kafa']] },
      { naziv: 'Amaretto kafa', mera: '0,2 l', cena: 375, casa: 'solja', toplo: true, slojevi: [['#b5622a', .2, 'amaretto'], [KAFA, .62, 'kafa']] },
      { naziv: 'Mocha', mera: '0,2 l', cena: 378, sastojci: 'Espreso, čokolada, mleko', casa: 'visoka', toplo: true, slojevi: [[COKO, .24, 'čokolada'], [KAFA, .26, 'espreso'], [MLEKO, .34, 'mleko']] },
      { naziv: 'Mochaccino', mera: '0,2 l', cena: 380, vece: [['0,3 l', 420], ['0,5 l', 450]], sastojci: 'Crni, beli, nana, boli', casa: 'visoka', toplo: true, slojevi: [['#5b3018', .84, 'Mochaccino']] },
      { naziv: 'Mocha Chili', mera: '0,2 l', cena: 385, casa: 'visoka', toplo: true, slojevi: [['#a32c14', .1, 'čili'], [COKO, .74, 'mocha']] },
      { naziv: 'Mocha Pistachio', mera: '0,2 l', cena: 405, vece: [['0,3 l', 445], ['0,5 l', 475]], sastojci: 'Pistać', casa: 'visoka', toplo: true, slojevi: [[PISTAC, .26, 'pistać'], [KAFA, .58, 'mocha']] },
    ],
  },
  {
    id: 'dodaci', naziv: 'Dodaci', ikona: 'kasika', uvod: 'Sitnice zbog kojih „samo kafa“ nikad nije samo kafa.',
    stavke: [
      { naziv: 'Šlag', cena: 65, casa: 'cinija', slag: true, slojevi: [[PENA, 1, 'šlag']] },
      { naziv: 'Pavlaka', cena: 65, casa: 'cinija', slojevi: [[PENA, .75, 'pavlaka']] },
      { naziv: 'Mleveni oraščići', cena: 85, casa: 'cinija', slojevi: [['#a9713d', .75, 'oraščići']] },
      { naziv: 'Karamela preliv', cena: 100, casa: 'cinija', slojevi: [[KARAMELA, .75, 'karamela']] },
      { naziv: 'Plazma', cena: 110, casa: 'cinija', slojevi: [['#cfa165', .75, 'plazma']] },
      { naziv: 'Mleveni pistać', cena: 110, casa: 'cinija', slojevi: [[PISTAC, .75, 'pistać']] },
      { naziv: 'Čokolada preliv', cena: 120, casa: 'cinija', slojevi: [[COKO, .75, 'čokolada']] },
      { naziv: 'Dodatak kafe', cena: 120, sastojci: 'U desert ili piće', casa: 'espreso', toplo: true, slojevi: [[ESP, .75, 'kafa']] },
      { naziv: 'Mleko', mera: '0,2 l', cena: 150, casa: 'visoka', slojevi: [[PENA, .8, 'mleko']] },
    ],
  },
]

const nadji = (n) => meni.flatMap((k) => k.stavke).find((s) => s.naziv === n)
export const izdvojeno = [
  { ...nadji('Espresso'), opis: 'Kratak, jasan i bez uvoda.', link: 'kafa' },
  { ...nadji('Cappuccino'), opis: 'Za jutra kojima treba malo nežnosti.', link: 'mleko' },
  { ...nadji('Domaća kafa'), opis: 'Za razgovore duže od šolje.', link: 'kafa' },
  { ...nadji('Mocha Pistachio'), opis: 'Kad hoćeš desert, a kažeš kafa.', link: 'slatko' },
]

export const uslovi = [
  { ikona: 'zrno', naslov: 'Kafa mora da bude dobra.', tekst: 'O ovome ne pregovaramo. Sve ostalo može uz dogovor.' },
  { ikona: 'basta', naslov: 'Bašta se koristi bez ograničenja.', tekst: '„Samo na pola sata“ ovde retko traje pola sata.' },
  { ikona: 'laptop', naslov: 'Laptop je dobrodošao.', tekst: 'Wi-Fi radi, utičnice postoje, a šef ne mora da zna odakle se javljaš.' },
  { ikona: 'pas', naslov: 'Vodi celu ekipu.', tekst: 'Decu, komšije, psa. Pas ne mora da poruči.' },
]

export const zaKoga = [
  { ikona: 'laptop', naslov: 'Radiš od kuće?', tekst: 'Radi od nas. Kafa je bolja, a veš te ne gleda iz ugla.' },
  { ikona: 'balon', naslov: 'Dolaziš sa porodicom?', tekst: 'Klinci imaju svoje mesto, a ti konačno popiješ kafu dok je topla.' },
  { ikona: 'kuca', naslov: 'Komšija si?', tekst: 'Onda već znaš gde smo. Pitanje je samo gde si ti.' },
]

// Samo prave recenzije, uz saglasnost gosta: { tekst: '...', ime: '...', link: '...' }
// Sekcija „Šta kažu potpisnici“ se pojavi čim upišeš prvu.
export const recenzije = []

export const verujemo = [
  { ikona: 'solja', naslov: 'Kafa je ozbiljna stvar.', tekst: 'Mi baš i nismo, ali kafa jeste.' },
  { ikona: 'sat', naslov: 'Dobro mesto ne požuruje.', tekst: 'Popij, ostani, naruči još jednu. Ili samo ostani.' },
  { ikona: 'ljudi', naslov: 'Kraj čine ljudi.', tekst: 'Kod nas se za susednim stolovima sreću jutarnji sastanak, porodica sa kolicima i pas koji poznaje sve.' },
]

export const pogodnosti = [
  { ikona: 'basta', naziv: 'Bašta' },
  { ikona: 'uticnica', naziv: 'Wi-Fi i utičnice' },
  { ikona: 'auto', naziv: 'Parking u blizini' },
  { ikona: 'balon', naziv: 'Prostor prilagođen deci' },
  { ikona: 'pas', naziv: 'Ljubimci dobrodošli' },
  ...(lokal.karticePotvrdjene ? [{ ikona: 'kartica', naziv: 'Plaćanje karticom' }] : []),
]

// { ime: '...', opis: 'barista. Pamti tvoju kafu...', foto: './foto/ime.jpg' }
export const ekipa = []

// Kad stignu fotografije: ubaci ih u public/foto i dodaj foto: './foto/basta-1.jpg'
export const galerija = [
  { grupa: 'Bašta', scena: 'basta', sat: 10, alt: 'Bašta kafića Franšiza u Mirijevu, crtež, prepodne', opis: 'Bašta, prepodne', siroko: true },
  { grupa: 'Piće', pice: 'Cappuccino', boja: 'braon', alt: 'Cappuccino, crtež', opis: 'Cappuccino, pre prvog gutljaja' },
  { grupa: 'Ljudi i ljubimci', ikona: 'pas', boja: 'narandza', alt: 'Pas, crtež', opis: 'Stalni gost. Još ništa nije poručio' },
  { grupa: 'Enterijer', ikona: 'laptop', boja: 'zelena', alt: 'Laptop, crtež', opis: 'Kancelarija do pet' },
  { grupa: 'Piće', pice: 'Krem kafa', boja: 'zelena', alt: 'Krem kafa, crtež', opis: 'Krem kafa, dokaz broj dva' },
  { grupa: 'Bašta', scena: 'basta', sat: 22, alt: 'Bašta kafića Franšiza u Mirijevu, crtež, uveče', opis: 'Bašta, malo kasnije', siroko: true },
  { grupa: 'Enterijer', ikona: 'lampa', boja: 'krem', alt: 'Lampa, crtež', opis: 'Za kišu i zimu' },
  { grupa: 'Ljudi i ljubimci', ikona: 'ljudi', boja: 'braon', alt: 'Društvo, crtež', opis: 'Došli na pola sata' },
  { grupa: 'Enterijer', ikona: 'uticnica', boja: 'narandza', alt: 'Utičnica, crtež', opis: 'Za laptop na tri procenta' },
  { grupa: 'Piće', pice: 'Mocha Pistachio', boja: 'krem', alt: 'Mocha Pistachio, crtež', opis: 'Mocha Pistachio. Samo jedna' },
]
export const grupe = {
  'Bašta': 'Mesto gde planovi za dan propadaju, i to s razlogom.',
  'Enterijer': 'Za kišu, zimu i one koji ne vole vrapce.',
  'Piće': 'Slikaj pre prvog gutljaja. Posle je kasno.',
  'Ljudi i ljubimci': 'Stalna postavka.',
}

export const dolazak = [
  { ikona: 'bus', naslov: 'Prevozom', tekst: 'Najbliža stajališta su Stojčino brdo i Mirijevski venac, na par minuta hoda. Staju linije 27, 46 i 63.' },
  { ikona: 'auto', naslov: 'Kolima', tekst: 'Parking postoji u blizini. Ako je gužva, krug oko zgrade se računa kao šetnja.' },
  { ikona: 'patika', naslov: 'Peške', tekst: 'Prati miris kafe. Ako ne uspe, tu je mapa.' },
]

// Pitanje o pušenju nije na sajtu dok ne stignu pravila.
export const pitanja = [
  ['Da li ste vi stvarno franšiza?', 'Samo po imenu.'],
  ['Mogu li da radim sa laptopom?', 'Možeš. Imamo Wi-Fi i utičnice. Rokove ne rešavamo.'],
  ['Mogu li da dovedem psa?', 'Naravno. Ako je lepo vaspitan, možeš i ti.'],
  ['Da li je mesto pogodno za decu?', 'Jeste.'],
  ['Da li imate baštu?', 'Imamo.'],
  ['Da li mogu da rezervišem sto?', 'Za svaki slučaj, pozovi 011 343 0075.'],
]
