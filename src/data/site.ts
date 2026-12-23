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
    { src: 'https://images.unsplash.com/photo-1481653125770-b78c206c59d4?auto=format&fit=crop&w=1000&q=80', alt: 'Mladenci u prvom plesu' }, // PLACEHOLDER
    { src: 'https://images.unsplash.com/photo-1562249004-1f7289c19c49?auto=format&fit=crop&w=1000&q=80', alt: 'Detalj buketa i burmi' }, // PLACEHOLDER
    { src: 'https://images.unsplash.com/photo-1770135005669-0094609c733e?auto=format&fit=crop&w=1000&q=80', alt: 'Gosti nazdravljaju na proslavi' }, // PLACEHOLDER
    { src: 'https://images.unsplash.com/photo-1608790672275-309c02d888ff?auto=format&fit=crop&w=1000&q=80', alt: 'Dijete puše svjećice na torti' }, // PLACEHOLDER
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
    { title: 'Amra i Haris', type: 'Vjenčanje', col: 1, src: 'https://images.unsplash.com/photo-1631225893179-4d6e349189c2?auto=format&fit=crop&w=1200&q=80', alt: 'Mladenci ispred crkve', series: [ // PLACEHOLDER
      { src: '', alt: 'Mladenka se sprema kraj prozora' },
      { src: '', alt: 'Ispraćaj iz kuće uz harmoniku' },
      { src: '', alt: 'Mladenci ispred crkve' },
      { src: '', alt: 'Razmjena burmi' },
      { src: '', alt: 'Šetnja mladenaca kroz staru čaršiju' },
      { src: '', alt: 'Zdravica za glavnim stolom' },
      { src: '', alt: 'Prvi ples pod svjetlima' },
      { src: '', alt: 'Posljednja pjesma, gosti u krugu' },
    ] },
    { title: 'Prvi ples', type: 'Vjenčanje', col: 3, wide: true, src: 'https://images.unsplash.com/photo-1722805740128-b01efd09b4b7?auto=format&fit=crop&w=1800&q=80', alt: 'Mladenci plešu pod svjetlima' }, // PLACEHOLDER
    { title: 'Lejlin trideseti', type: 'Rođendan', col: 1, src: 'https://images.unsplash.com/photo-1482731910308-31e96e5d1d28?auto=format&fit=crop&w=1200&q=80', alt: 'Slavljenica puše svjećice' }, // PLACEHOLDER
    { title: 'Krštenje malog Davida', type: 'Krštenje', col: 2, src: 'https://images.unsplash.com/photo-1721862398978-4ae2d5b141d4?auto=format&fit=crop&w=1200&q=80', alt: 'Beba u naručju kume' }, // PLACEHOLDER
    { title: 'Porodica na okupu', type: 'Porodično slavlje', col: 4, src: 'https://images.unsplash.com/photo-1578496780896-7081cc23c111?auto=format&fit=crop&w=1200&q=80', alt: 'Tri generacije za stolom' }, // PLACEHOLDER
    { title: 'Sarino punoljetstvo', type: 'Punoljetstvo', col: 2, src: 'https://images.unsplash.com/photo-1595877786670-393ef0ac0961?auto=format&fit=crop&w=1200&q=80', alt: 'Djevojka u haljini sa prijateljicama' }, // PLACEHOLDER
    { title: 'Zdravica pod lampionima', type: 'Vjenčanje', col: 3, src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=80', alt: 'Gosti podižu čaše' }, // PLACEHOLDER
    { title: 'Prvi rođendan', type: 'Rođendan', col: 4, src: 'https://images.unsplash.com/photo-1508930883516-7f594c5b68b9?auto=format&fit=crop&w=1200&q=80', alt: 'Dijete i torta' }, // PLACEHOLDER
    { title: 'Portret mladenke', type: 'Portret', col: 1, src: 'https://images.unsplash.com/photo-1622277430358-f4d134452e2e?auto=format&fit=crop&w=1200&q=80', alt: 'Mladenka kraj prozora' }, // PLACEHOLDER
    { title: 'Ljeto u vinogradu', type: 'Vjenčanje', col: 3, wide: true, src: 'https://images.unsplash.com/photo-1596287452759-7c86e9afc617?auto=format&fit=crop&w=1800&q=80', alt: 'Svatovi među vinovom lozom' }, // PLACEHOLDER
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
    { name: 'Vjenčanja', text: 'Od pripreme i ispraćaja do prvog plesa i zadnje pjesme.', meta: 'Cijeli dan', photo: { src: 'https://images.unsplash.com/photo-1708569176813-746f00614012?auto=format&fit=crop&w=900&q=80', alt: 'Mladenci u prvom plesu' } },
    { name: 'Rođendani', text: 'Torta, svjećice i ljudi oko stola. Za male i velike, kod kuće ili u restoranu.', meta: '2–4 sata', photo: { src: 'https://images.unsplash.com/photo-1516668557604-c8e814fdb184?auto=format&fit=crop&w=900&q=80', alt: 'Dijete puše svjećice' } },
    { name: 'Krštenja', text: 'Tihi trenuci obreda i slavlje poslije, s porodicom na okupu.', meta: 'Obred i slavlje', photo: { src: 'https://images.unsplash.com/photo-1566516171511-1c411a59c8ba?auto=format&fit=crop&w=900&q=80', alt: 'Beba u naručju kume' } },
    { name: 'Porodična slavlja', text: 'Godišnjice, svečani ručkovi i okupljanja. Sve generacije na jednoj fotografiji.', meta: 'Po dogovoru', photo: { src: 'https://images.unsplash.com/photo-1627662166825-a860471632e4?auto=format&fit=crop&w=900&q=80', alt: 'Tri generacije za stolom' } },
    { name: 'Punoljetstva', text: 'Priprema, dolazak, ples i prijatelji do kasno u noć.', meta: 'Večer', photo: { src: 'https://images.unsplash.com/photo-1782060579914-8d5a6894f52a?auto=format&fit=crop&w=900&q=80', alt: 'Djevojka s prijateljicama na plesu' } },
    { name: 'Portreti', text: 'Za parove, porodice i pojedince, u studiju ili napolju, u mirnom tempu.', meta: '1–2 sata', photo: { src: 'https://images.unsplash.com/photo-1735571548003-4f84697e7b61?auto=format&fit=crop&w=900&q=80', alt: 'Portret para u parku' } },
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
    { title: 'Upit', when: 'Odgovor za 24 sata', photo: { src: 'https://images.unsplash.com/photo-1593733925160-6f78dc0be8b6?auto=format&fit=crop&w=800&q=80', alt: 'Poruka s datumom vjenčanja na telefonu' }, text: 'Pošaljete datum, mjesto i vrstu proslave. Javljam da li sam slobodan i šaljem ponudu.' },
    { title: 'Upoznavanje', when: 'Kafa ili video poziv', photo: { src: 'https://images.unsplash.com/photo-1558603669-d07e104e3e00?auto=format&fit=crop&w=800&q=80', alt: 'Dvije šoljice kafe i bilježnica na stolu' }, text: 'Dogovaramo plan dana, ljude i mjesta koja su vam važna, i šta ne želite na fotografijama.' },
    { title: 'Rezervacija', when: 'Ugovor i kapara', photo: { src: 'https://images.unsplash.com/photo-1627518788331-b3b7fdaa382f?auto=format&fit=crop&w=800&q=80', alt: 'Potpisivanje ugovora nalivperom' }, text: 'Potpisujemo kratak ugovor; uplatom kapare datum je samo vaš.' },
    { title: 'Dan proslave', when: 'Dolazim ranije', photo: { src: 'https://images.unsplash.com/photo-1769635177236-116c95222fab?auto=format&fit=crop&w=800&q=80', alt: 'Fotograf među gostima na proslavi' }, text: 'Dolazim prije gostiju da uhvatim pripreme, a poslije se tiho krećem između\u00a0stolova.' },
    { title: 'Isporuka', when: '2–4 sedmice poslije', photo: { src: 'https://images.unsplash.com/photo-1769021488255-c58d0b4748f0?auto=format&fit=crop&w=800&q=80', alt: 'Otvoren album s fotografijama na stolu' }, text: 'Obrađene fotografije stižu u online galeriji, spremne za dijeljenje i štampu.' },
  ],
};

// O meni. Sve je PLACEHOLDER: zamijeniti pravim tekstom, činjenicama i fotografijama.
export const about = {
  name: 'Aleksandar Radak', // veliko ime ispod portreta u sekciji O meni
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
  portrait: { src: 'https://images.unsplash.com/photo-1603574670812-d24560880210?auto=format&fit=crop&w=1200&q=80', alt: 'Portret fotografa s fotoaparatom' },
  detail: { src: 'https://images.unsplash.com/photo-1602903835460-0de5c9fab926?auto=format&fit=crop&w=1200&q=80', alt: 'Fotoaparat i objektivi na stolu' },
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
  // Završni poziv (close-photo): naslov, jedna rečenica i glavno dugme u redu, ispod široka fotografija bez teksta.
  title: 'Provjerimo da li je vaš datum slobodan',
  text: 'Odgovaram u roku od 24 sata. Upit vas ni na šta ne obavezuje.',
  photo: { src: 'https://images.unsplash.com/photo-1769374075776-2a44ee11e086?auto=format&fit=crop&w=2400&q=80', alt: 'Mladenci i gosti na plesnom podiju pred kraj večeri' }, // PLACEHOLDER: ne ista kao u heroju
};

export const footer = {
  top: 'Na vrh',
  // Tri fotografije lijevo u podnožju; rašire se u lepezu kad podnožje uđe u ekran.
  photos: [
    { src: 'https://images.unsplash.com/photo-1574871786514-46e1680ea587?auto=format&fit=crop&w=700&q=80', alt: 'Mladenka s buketom' }, // PLACEHOLDER
    { src: 'https://images.unsplash.com/photo-1779103281115-517d7e572855?auto=format&fit=crop&w=700&q=80', alt: 'Torta sa svjećicama' }, // PLACEHOLDER
    { src: 'https://images.unsplash.com/photo-1648154164366-d067faecdc51?auto=format&fit=crop&w=700&q=80', alt: 'Ples na proslavi' }, // PLACEHOLDER
  ],
  // PLACEHOLDER: stranice još ne postoje. Upisati prave adrese (npr. '/privatnost/') kad se naprave.
  legal: [
    { label: 'Politika privatnosti', href: '/' },
    { label: 'Uslovi korištenja', href: '/' },
  ],
};
