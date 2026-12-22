// Sadržaj sajta. Mijenjajte samo vrijednosti. PLACEHOLDER = zamijeniti prije objave.

export const site = {
  name: 'Ime Prezime', // PLACEHOLDER (ime i prezime idu u dva reda)
  role: 'Fotograf vjenčanja i proslava',
  city: 'Sarajevo', // PLACEHOLDER
  url: 'https://imeprezime.ba', // PLACEHOLDER: prava adresa sajta (za Google i dijeljenje linka)
  timeZone: 'Europe/Sarajevo',
  email: 'kontakt@imeprezime.ba', // PLACEHOLDER
  whatsapp: 'https://wa.me/387', // PLACEHOLDER
  instagram: 'https://instagram.com/imeprezime', // PLACEHOLDER
};

// Glavni meni i meni u podnožju (isti redoslijed kao sekcije na stranici).
export const nav = [
  { href: '/#radovi', label: 'Radovi' },
  { href: '/#usluge', label: 'Usluge' },
  { href: '/#paketi', label: 'Paketi' },
  { href: '/#o-meni', label: 'O meni' },
  { href: '/kontakt/', label: 'Kontakt' },
];

// Jedan naziv za glavnu radnju, svuda na sajtu.
export const cta = 'Pošalji upit';

export const hero = {
  // Naslov (h1) kaže šta se nudi, da ga razumije i neko ko vidi samo njega.
  title: 'Fotograf za vjenčanja, rođendane i slavlja',
  body: 'Vi slavite s gostima, a ja bilježim suze, smijeh i sitnice koje ćete tek na fotografijama primijetiti. Snimam u Sarajevu i van grada.', // PLACEHOLDER: grad
  reply: 'Odgovaram u roku od 24 sata',
  // Red od četiri fotografije ispod dugmeta. Dodajte fajl u /public/photos i upišite putanju u src.
  photos: [
    { src: '', alt: 'Mladenci u prvom plesu' }, // PLACEHOLDER
    { src: '', alt: 'Detalj buketa i burmi' }, // PLACEHOLDER
    { src: '', alt: 'Gosti nazdravljaju na proslavi' }, // PLACEHOLDER
    { src: '', alt: 'Dijete puše svjećice na torti' }, // PLACEHOLDER
  ],
};

// Galerija (Radovi). col = kolona u kojoj počinje (1–4), wide = zauzima dvije kolone.
// Raspored ide u redovima: 1 + široka, pa tri, pa tri, pa 1 + široka.
export const gallery = {
  title: 'Izdvojeni radovi',
  text: 'Nekoliko dana koje sam snimio, od prvog plesa do svjećica na torti.',
  // true: klik na fotografiju je otvara preko cijelog ekrana (sa strelicama i cijelom serijom). Za sada isključeno.
  lightbox: false,
  more: 'Još radova na Instagramu',
  items: [
    // series: cijeli dan jednog vjenčanja (6–8 kadrova); u prikazu preko cijelog ekrana lista se kao priča.
    { title: 'Amra i Haris', type: 'Vjenčanje', col: 1, src: '', alt: 'Mladenci ispred crkve', series: [ // PLACEHOLDER
      { src: '', alt: 'Mladenka se sprema kraj prozora' },
      { src: '', alt: 'Ispraćaj iz kuće uz harmoniku' },
      { src: '', alt: 'Mladenci ispred crkve' },
      { src: '', alt: 'Razmjena burmi' },
      { src: '', alt: 'Šetnja mladenaca kroz staru čaršiju' },
      { src: '', alt: 'Zdravica za glavnim stolom' },
      { src: '', alt: 'Prvi ples pod svjetlima' },
      { src: '', alt: 'Posljednja pjesma, gosti u krugu' },
    ] },
    { title: 'Prvi ples', type: 'Vjenčanje', col: 3, wide: true, src: '', alt: 'Mladenci plešu pod svjetlima' }, // PLACEHOLDER
    { title: 'Lejlin trideseti', type: 'Rođendan', col: 1, src: '', alt: 'Slavljenica puše svjećice' }, // PLACEHOLDER
    { title: 'Krštenje malog Davida', type: 'Krštenje', col: 2, src: '', alt: 'Beba u naručju kume' }, // PLACEHOLDER
    { title: 'Porodica na okupu', type: 'Porodično slavlje', col: 4, src: '', alt: 'Tri generacije za stolom' }, // PLACEHOLDER
    { title: 'Sarino punoljetstvo', type: 'Punoljetstvo', col: 2, src: '', alt: 'Djevojka u haljini sa prijateljicama' }, // PLACEHOLDER
    { title: 'Zdravica pod lampionima', type: 'Vjenčanje', col: 3, src: '', alt: 'Gosti podižu čaše' }, // PLACEHOLDER
    { title: 'Prvi rođendan', type: 'Rođendan', col: 4, src: '', alt: 'Dijete i torta' }, // PLACEHOLDER
    { title: 'Portret mladenke', type: 'Portret', col: 1, src: '', alt: 'Mladenka kraj prozora' }, // PLACEHOLDER
    { title: 'Ljeto u vinogradu', type: 'Vjenčanje', col: 3, wide: true, src: '', alt: 'Svatovi među vinovom lozom' }, // PLACEHOLDER
  ],
};

// Fotografija preko cijele širine između Paketa i Kako radim. PLACEHOLDER: najjača horizontalna fotografija.
export const band = { src: '', alt: 'Mladenci na kraju dana, u daljini svjetla sale' };

// Usluge. meta = trajanje ili obim (PLACEHOLDER: uskladiti s paketima). photo = fotografija koja se pojavi na hover.
export const services = {
  title: 'Šta snimam',
  text: 'Proslave koje snimam najčešće, s okvirnim trajanjem. Izaberite svoju i forma za upit će je već imati upisanu.',
  outro: 'Vaše proslave nema na listi? Pišite, snimam i ono čega ovdje nema.',
  items: [
    { name: 'Vjenčanja', text: 'Od pripreme i ispraćaja do prvog plesa i zadnje pjesme.', meta: 'Cijeli dan', photo: { src: '', alt: 'Mladenci u prvom plesu' } },
    { name: 'Rođendani', text: 'Torta, svjećice i ljudi oko stola. Za male i velike, kod kuće ili u restoranu.', meta: '2–4 sata', photo: { src: '', alt: 'Dijete puše svjećice' } },
    { name: 'Krštenja', text: 'Tihi trenuci obreda i slavlje poslije, s porodicom na okupu.', meta: 'Obred i slavlje', photo: { src: '', alt: 'Beba u naručju kume' } },
    { name: 'Porodična slavlja', text: 'Godišnjice, svečani ručkovi i okupljanja. Sve generacije na jednoj fotografiji.', meta: 'Po dogovoru', photo: { src: '', alt: 'Tri generacije za stolom' } },
    { name: 'Punoljetstva', text: 'Priprema, dolazak, ples i prijatelji do kasno u noć.', meta: 'Večer', photo: { src: '', alt: 'Djevojka s prijateljicama na plesu' } },
    { name: 'Portreti', text: 'Za parove, porodice i pojedince, u studiju ili napolju, u mirnom tempu.', meta: '1–2 sata', photo: { src: '', alt: 'Portret para u parku' } },
  ],
};

// Paketi. Sve cijene i stavke su PLACEHOLDER: upisati prave prije objave. featured = istaknut (crna pozadina).
export const packages = {
  title: 'Paketi',
  text: 'Tri okvirne ponude za najčešće proslave. Tačnu cijenu šaljem kad znam datum, mjesto i trajanje.',
  note: 'Cijene su okvirne. Putni troškovi, dodatni sati i štampa se dogovaraju posebno.',
  items: [
    {
      name: 'Proslava', for: 'Rođendani, krštenja, punoljetstva', price: 'od 300 KM',
      includes: ['Do 4 sata snimanja', '150+ obrađenih fotografija', 'Online galerija za dijeljenje s\u00a0gostima', 'Isporuka za 2 sedmice'],
    },
    {
      name: 'Vjenčanje', for: 'Cijeli dan, od pripreme do prvog plesa', price: 'od 1.200 KM', featured: true,
      includes: ['Do 10 sati snimanja', '500+ obrađenih fotografija', 'Šetnja i portreti mladenaca', 'Online galerija i USB u kutiji', 'Isporuka za 4 sedmice'],
    },
    {
      name: 'Vjenčanje i album', for: 'Sve iz paketa Vjenčanje, i još:', price: 'od 1.700 KM',
      includes: ['Fotografisanje prije vjenčanja', 'Štampani album 30 × 30 cm, 40\u00a0stranica', 'Dva manja albuma za roditelje', 'Prednost pri isporuci'],
    },
  ],
};

// Kako radim: koraci od upita do isporuke, svaki sa svojom fotografijom. when = okvirno vrijeme (PLACEHOLDER).
export const workflow = {
  title: 'Kako radim',
  text: 'Pet koraka od prve poruke do gotovih fotografija. Uvijek znate šta slijedi.',
  steps: [
    { title: 'Upit', when: 'Odgovor za 24 sata', photo: { src: '', alt: 'Poruka s datumom vjenčanja na telefonu' }, text: 'Pošaljete datum, mjesto i vrstu proslave. Javljam da li sam slobodan i šaljem ponudu.' },
    { title: 'Upoznavanje', when: 'Kafa ili video poziv', photo: { src: '', alt: 'Dvije šoljice kafe i bilježnica na stolu' }, text: 'Dogovaramo plan dana, ljude i mjesta koja su vam važna, i šta ne želite na fotografijama.' },
    { title: 'Rezervacija', when: 'Ugovor i kapara', photo: { src: '', alt: 'Potpisivanje ugovora nalivperom' }, text: 'Potpisujemo kratak ugovor; uplatom kapare datum je samo vaš.' },
    { title: 'Dan proslave', when: 'Dolazim ranije', photo: { src: '', alt: 'Fotograf među gostima na proslavi' }, text: 'Dolazim prije gostiju da uhvatim pripreme, a poslije se tiho krećem između\u00a0stolova.' },
    { title: 'Isporuka', when: '2–4 sedmice poslije', photo: { src: '', alt: 'Otvoren album s fotografijama na stolu' }, text: 'Obrađene fotografije stižu u online galeriji, spremne za dijeljenje i štampu.' },
  ],
};

// O meni. Sve je PLACEHOLDER: zamijeniti pravim tekstom, činjenicama i fotografijama.
export const about = {
  short: 'Proslave snimam od 2016. Godišnje snimim oko četrdeset. Na snimanju sam tih i blizu i čekam trenutak kad zaboravite na kameru. Svaku fotografiju obrađujem sam, da cijela priča ima isti ton.', // PLACEHOLDER: godina i broj proslava
  lead: 'Zovem se Ime Prezime. Snimam ljude u danima koje će pamtiti cijeli život.',
  body: [
    'Fotografijom se bavim od studentskih dana, a proslave su mi postale omiljene jer se na njima ništa ne ponavlja: isti zagrljaj nikad ne izgleda dvaput isto.',
    'Na snimanju sam tih i blizu. Ne namještam ljude satima; čekam trenutak kad zaborave na kameru. Poslije toga obrađujem svaku fotografiju sam, da cijela priča ima isti ton.',
  ],
  facts: [
    { k: 'Snimam od', v: '2016.' },
    { k: 'Proslava godišnje', v: 'oko 40' },
    { k: 'Jezici', v: 'BHS, engleski' },
  ],
  signature: 'Ime Prezime',
  portrait: { src: '', alt: 'Portret fotografa s fotoaparatom' },
  detail: { src: '', alt: 'Fotoaparat i objektivi na stolu' },
};

// Utisci. PLACEHOLDER: izmišljeni primjeri (sajt je vježba). Za pravi sajt upisati samo stvarne utiske klijenata.
export const testimonials = {
  label: 'Utisci',
  title: 'Riječi klijenata',
  items: [
    { quote: 'Ni jednom nismo osjetili da nas neko slika, a opet je uhvaćen svaki pogled. Album listamo svake godišnjice.', name: 'Amra i Haris', occasion: 'Vjenčanje' },
    { quote: 'Dvadeset klinaca i torta koja se topila na suncu. Fotografije su nekako ispale mirnije nego što je taj dan bio.', name: 'Lejla', occasion: 'Prvi rođendan' },
    { quote: 'Nana je rekla da joj je to najljepša porodična fotografija koju ima. Nama je to bilo dovoljno.', name: 'Porodica Hodžić', occasion: 'Porodično slavlje' },
    { quote: 'Obred je trajao kratko, a uhvaćeno je sve: i kumina suza i bebin prvi osmijeh.', name: 'Marija i Ivan', occasion: 'Krštenje' },
    { quote: 'Cijelo veče sam se skrivala od kamere, a sad su mi to najdraže fotografije iz cijele godine.', name: 'Sara', occasion: 'Punoljetstvo' },
  ],
};

// Česta pitanja. Odgovori su PLACEHOLDER: uskladiti s paketima i stvarnim načinom rada.
export const faq = {
  title: 'Česta pitanja',
  text: 'Niste našli odgovor? Pitajte me direktno, preko forme ili na WhatsAppu.',
  items: [
    { q: 'Da li putujete van grada?', a: 'Da. Snimam svuda u Bosni i Hercegovini i regiji. Putni troškovi se dogovaraju posebno i zavise od udaljenosti.' },
    { q: 'Koliko unaprijed trebamo rezervisati termin?', a: 'Za vjenčanja je najbolje šest do dvanaest mjeseci ranije, jer se ljetne subote brzo popune. Za rođendane i manje proslave obično je dovoljno nekoliko sedmica.' },
    { q: 'Kako se rezerviše datum?', a: 'Potpisujemo kratak ugovor i uplatite kaparu od 30%. Tek tada je datum samo vaš. Ostatak se plaća na dan proslave.' },
    { q: 'Kada dobijamo fotografije?', a: 'Fotografije s proslava stižu za dvije sedmice, a s vjenčanja za najviše četiri. Dobijate ih u online galeriji, spremne za dijeljenje i štampu.' },
    { q: 'Koliko fotografija dobijamo?', a: 'Zavisi od paketa i dužine snimanja: oko 150 s manje proslave i 500 ili više s vjenčanja. Dobijate samo izabrane i obrađene fotografije.' },
    { q: 'Šta ako se datum proslave pomjeri?', a: 'Ako je novi datum slobodan, kapara se prenosi na njega bez dodatnih troškova.' },
    { q: 'Da li objavljujete fotografije djece?', a: 'Samo uz vaš pisani pristanak. Bez njega fotografije djece ostaju u vašoj galeriji i ne pojavljuju se ni na sajtu ni na Instagramu.' }, // PLACEHOLDER: uskladiti sa stvarnim pravilom
    { q: 'Možemo li naručiti štampani album?', a: 'Možete. Album je uključen u paket Vjenčanje i album, a za ostale pakete se može naručiti posebno.' },
  ],
};

// Kontakt. Forma otvara email program posjetioca s popunjenom porukom (sajt nema server).
export const contact = {
  title: 'Pišite mi',
  text: 'Recite mi datum, mjesto i vrstu proslave. Javljam da li sam slobodan i šaljem ponudu.',
  reply: 'Odgovaram u roku od 24 sata',
  types: ['Vjenčanje', 'Rođendan', 'Krštenje', 'Porodično slavlje', 'Punoljetstvo', 'Portret', 'Nešto drugo'],
  note: 'Upit vas ni na šta ne obavezuje. Otvara se u vašem email programu, već popunjen, a isti upit možete poslati i na WhatsApp.',
  required: 'Polja sa * su obavezna.',
  dateHint: 'Datum još nije siguran? Napišite okvirni mjesec u poruci.',
  sent: 'Upit je spreman u vašem email programu. Ako se nije otvorio, pošaljite ga na jedan od ova dva načina:',
};

// Podnožje.
// Završni poziv prije podnožja (samo na početnoj).
export const closing = {
  // Završni poziv prije podnožja: fotografija lijevo, desno naslov i mini forma (vrsta + datum) koja vodi na Kontakt već popunjena.
  photo: { src: '', alt: 'Mladenci drže se za ruke na proslavi' }, // PLACEHOLDER
  title: ['Imate datum?', 'Provjerimo da li je slobodan.'],
  text: 'Izaberite vrstu proslave i datum. Na sljedećoj stranici dopišete ostalo, a ja javim da li sam slobodan.',
  button: 'Provjeri termin',
  reply: 'Odgovaram u roku od 24 sata.',
  whatsapp: 'Radije pišete poruku?',
};

export const footer = {
  top: 'Na vrh',
  // Tri fotografije lijevo u podnožju; rašire se u lepezu kad podnožje uđe u ekran.
  photos: [
    { src: '', alt: 'Mladenka s buketom' }, // PLACEHOLDER
    { src: '', alt: 'Torta sa svjećicama' }, // PLACEHOLDER
    { src: '', alt: 'Ples na proslavi' }, // PLACEHOLDER
  ],
  // PLACEHOLDER: stranice još ne postoje. Upisati prave adrese (npr. '/privatnost/') kad se naprave.
  legal: [
    { label: 'Politika privatnosti', href: '/' },
    { label: 'Uslovi korištenja', href: '/' },
  ],
};
