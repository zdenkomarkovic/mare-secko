export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  serviceSlug: string;
  intro: string;
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
}

export const POSTS: Post[] = [
  {
    slug: "kada-je-potrebna-seca-opasnog-stabla",
    title: "Kada je stablo opasno i kada je vreme za seču?",
    description:
      "Kako prepoznati opasno stablo: nagib, trulež, suve grane, pukotine i oštećeno korenje. Znaci upozorenja i šta da uradite pre nego što dođe do štete.",
    date: "2026-11-20",
    readMinutes: 5,
    image: "/usluge/hero-nocna-seca.jpg",
    imageAlt: "Penjač sa motornom testerom na stablu u noćnoj ilustraciji",
    serviceSlug: "seca-i-uklanjanje-visokih-stabala",
    intro:
      "Većina stabala decenijama stoji bez problema, ali pojedina vremenom postaju opasna – za kuću, automobil, vodove i ljude. Prepoznavanje znakova upozorenja na vreme može vas spasiti ozbiljne štete, a seča opasnog stabla uvek je bezbednija i jeftinija pre nego što stablo padne nego posle.",
    sections: [
      {
        title: "Znaci da je stablo opasno",
        paragraphs: [
          "Neke znake možete da uočite i sami, iz dvorišta, bez penjanja. Ako primetite bilo koji od sledećih, vreme je da stablo pregleda stručno lice.",
        ],
        list: [
          "stablo se vidno nakrivilo, naročito ako se to desilo u kratkom roku",
          "u zemlji oko debla pojavile su se ispupčenja ili pukotine",
          "kora otpada ili su na deblu duboke pukotine i šupljine",
          "na deblu rastu gljive, što je često znak truleži iznutra",
          "veći deo krošnje je suv ili se suše pojedine velike grane",
          "stablo je delimično oštećeno olujom ili udarom groma",
          "grane vise iznad krova, dalekovoda ili parkirnog mesta",
        ],
      },
      {
        title: "Zašto se opasna stabla ne seku sama",
        paragraphs: [
          "Seča stabla pored kuće, ograde ili dalekovoda jedan je od najopasnijih kućnih poslova. Težina debla i grana često je veća nego što izgleda, a stablo koje je trulo ili napeto može da se ponaša nepredvidivo. Svake godine ima povreda i štete nastale pokušajima seče bez opreme i iskustva.",
          "Zato se za visoka i opasna stabla angažuju specijalisti koji rade penjanjem i segmentnim spuštanjem, uz zaštitnu opremu i obezbeđenje radne zone.",
        ],
      },
      {
        title: "Šta da uradite kada primetite problem",
        paragraphs: [
          "Najpre sklonite vozila i stvari ispod stabla i ograničite pristup ako je rizik veliki. Zatim kontaktirajte stručnjaka za procenu – mi radimo besplatnu procenu i na osnovu fotografija. Ako stablo dodiruje električne vodove, ne prilazite mu i obavestite nadležnu elektrodistribuciju.",
        ],
      },
      {
        title: "Dozvole i pravila",
        paragraphs: [
          "Za seču stabala na privatnom zemljištu najčešće važe blaža pravila, ali za stabla na javnim površinama, uz puteve i ona pod zaštitom postoje posebni uslovi koji se razlikuju po opštinama. Pre seče proverite sa lokalnom upravom šta je potrebno – rado vam pomognemo oko toga.",
        ],
      },
    ],
  },
  {
    slug: "pranje-crepa-kada-i-zasto",
    title: "Pranje crepa: kada i zašto isplati da se opere krov",
    description:
      "Mahovina i alge skraćuju vek crepa. Saznajte kada pranje krova ima smisla, koliko često ga raditi i zašto je pranje jeftinije od zamene pokrivača.",
    date: "2026-11-12",
    readMinutes: 4,
    image: "/usluge/pranje-crepa.jpg",
    imageAlt: "Pranje crepa mlazom vode pod pritiskom",
    serviceSlug: "pranje-crepova",
    intro:
      "Krov koji je pozeleneo ili pocrneo nije samo ružan – on upija vlagu i brže propada. Pranje crepa pod pritiskom je jedan od najisplativijih radova na kući jer produžava vek pokrivača i čuva izgled objekta.",
    sections: [
      {
        title: "Šta mahovina radi krovu",
        paragraphs: [
          "Mahovina i lišajevi zadržavaju vodu na površini crepa. Preko zime se ta voda smrzava, širi i polako ljušti i puca crep. Osim toga, nagomilani organski ostaci mogu da zapuše oluke i da odvedu vodu tamo gde ne treba.",
        ],
      },
      {
        title: "Kada je pravo vreme za pranje",
        paragraphs: [
          "Najbolje je pranje obaviti u toplijem delu godine, kada je vreme suvo i stabilno, tako da se krov posle pranja brzo osuši. Ako su na krovu vidljive zelene i crne naslage, ne treba čekati više godina.",
        ],
        list: [
          "kada se na crepu primeti mahovina ili tamne mrlje",
          "pre farbanja ili impregnacije crepa",
          "pre prodaje ili renoviranja kuće",
          "nakon jeseni, kada se oluci pune lišćem",
        ],
      },
      {
        title: "Pranje ili zamena?",
        paragraphs: [
          "Ako crep nije pukao i strukturno je zdrav, pranje je višestruko jeftinije od zamene. Zamena je opravdana tek kada je crep dotrajao ili je krov neispravan. Za sve ostalo dovoljno je dubinsko čišćenje uz eventualnu zaštitu.",
        ],
      },
      {
        title: "Zaštita od ponovnog rasta mahovine",
        paragraphs: [
          "Posle pranja može se naneti zaštitno sredstvo koje usporava ponovni rast mahovine i algi. To produžava period dok krov ne zahteva ponovno čišćenje.",
        ],
      },
    ],
  },
  {
    slug: "antikorozivna-zastita-metala-vodic",
    title: "Antikorozivna zaštita metala: vodič za ograde i konstrukcije",
    description:
      "Kako pravilno zaštititi metalnu ogradu, konstrukciju ili halu od rđe: priprema površine, temelj, završni sloj i najčešće greške koje skraćuju vek zaštite.",
    date: "2026-11-05",
    readMinutes: 4,
    image: "/usluge/antikorozivna-zastita.jpg",
    imageAlt: "Radnik radi antikorozivnu zaštitu čelične konstrukcije",
    serviceSlug: "antikorozivna-zastita-metalnih-povrsina",
    intro:
      "Rđa je tihi neprijatelj svakog metala. Dobra vest je da se korozija može zaustaviti i usporiti – ako se zaštita radi na pravi način. Evo na šta treba obratiti pažnju.",
    sections: [
      {
        title: "Najčešća greška: farbanje preko rđe",
        paragraphs: [
          "Mnogi prefarbaju ogradu ili konstrukciju bez prethodnog čišćenja. Rezultat izgleda dobro nekoliko meseci, a onda se boja ljušti jer rđa nastavlja da se širi ispod nje. Pravilna zaštita počinje uklanjanjem rđe i stare boje do zdravog metala.",
        ],
      },
      {
        title: "Koraci kvalitetne zaštite",
        paragraphs: [
          "Svaki korak je jednako važan, a preskakanje bilo kojeg skraćuje vek zaštite.",
        ],
        list: [
          "uklanjanje rđe i ljuspave boje čeličnom četkom ili mehaničkim alatom",
          "čišćenje i odmašćivanje površine",
          "nanošenje antikorozivnog temeljnog sloja",
          "nanošenje završnog sloja boje u dva prolaza",
          "posebna pažnja na šavove, zavrtnje i ivice, gde rđa kreće prva",
        ],
      },
      {
        title: "Redovna kontrola",
        paragraphs: [
          "Metalne površine treba pregledati bar jednom godišnje. Mali oštećeni delovi popravljaju se brzo i jeftino, dok zapuštena korozija zahteva složenu sanaciju. Za konstrukcije na visini kontrola se obavlja uz penjačku opremu, bez skele.",
        ],
      },
    ],
  },
  {
    slug: "orezivanje-ili-seca-drveta",
    title: "Orezivanje ili seča: kako da odlučite šta je potrebno stablu",
    description:
      "Ne mora svako problematično stablo da se poseče. Saznajte kada je dovoljno orezivanje, a kada je seča jedino bezbedno rešenje.",
    date: "2026-10-28",
    readMinutes: 4,
    image: "/usluge/seca-drveca.jpg",
    imageAlt: "Penjač seče granu na visokom stablu motornom testerom",
    serviceSlug: "seca-i-uklanjanje-visokih-stabala",
    intro:
      "Stablo koje ometa ili preti ne mora uvek da završi na sečenju. Ponekad je dovoljno orezati krošnju, ukloniti suve grane ili smanjiti visinu. Ipak, postoje slučajevi u kojima je seča jedino bezbedno rešenje.",
    sections: [
      {
        title: "Kada je dovoljno orezivanje",
        paragraphs: [
          "Ako je stablo zdravo, ali ima suve ili preduge grane, ometa vodove ili zaklanja svetlo, stručno orezivanje rešava problem i čuva stablo.",
        ],
        list: [
          "uklanjanje suvih i oštećenih grana",
          "skraćivanje grana koje dodiruju krov ili vodove",
          "proređivanje krošnje radi svetlosti i provetravanja",
          "sanitarno orezivanje voćki i ukrasnog drveća",
        ],
      },
      {
        title: "Kada je seča jedino rešenje",
        paragraphs: [
          "Ako je stablo trulo, šuplje, nagnuto, oštećeno korenjem ili je veći deo mrtav, orezivanje ne može da ukloni rizik – stablo treba ukloniti. Isto važi kada stablo ugrožava temelje, kanalizaciju ili objekat.",
        ],
        list: [
          "stablo je mrtvo ili većim delom suvo",
          "debelo trulo ili šuplje deblo",
          "nagnuto stablo ili oštećeno korenje",
          "stablo ugrožava temelje, ogradu ili instalacije",
        ],
      },
      {
        title: "Stručna procena",
        paragraphs: [
          "Najbolji način da odlučite je da stablo pregleda stručno lice. Mi besplatno procenjujemo i predlažemo orezivanje ili seču – pozovite ili pošaljite fotografije.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
