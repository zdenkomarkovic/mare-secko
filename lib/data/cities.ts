export interface CityFaq {
  q: string;
  a: string;
}

export interface City {
  slug: string;
  name: string;
  /** Lokativ: "u Beogradu" */
  locative: string;
  region: string;
  nearby: string[];
  /** Jedinstven SEO title (bez naziva sajta) */
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  /** Lokalne sekcije – tekst je jedinstven za svaki grad */
  sections: { title: string; text: string }[];
  /** Tipični problemi u ovom gradu */
  problems: string[];
  /** Usluga koja se ističe u ovom gradu */
  featured: { serviceSlug: string; title: string; text: string };
  faq: CityFaq[];
}

export const cityPath = (slug: string) => `/seca-stabala/${slug}`;

export const CITIES: City[] = [
  {
    slug: "beograd",
    name: "Beograd",
    locative: "Beogradu",
    region: "Grad Beograd",
    nearby: ["Zemun", "Novi Beograd", "Zvezdara", "Voždovac", "Rakovica", "Čukarica", "Palilula", "Obrenovac", "Barajevo", "Lazarevac", "Mladenovac", "Sopot", "Grocka", "Surčin"],
    seoTitle: "Seča stabala Beograd – opasna i visoka stabla, penjanje bez skele",
    seoDescription:
      "Seča visokih i opasnih stabala u Beogradu: Zemun, Novi Beograd, Zvezdara, Voždovac, Čukarica i okolina. Segmentno spuštanje u tesnim dvorištima, odvoz drveta. Besplatna procena 063 731 4206.",
    h1: "Seča stabala u Beogradu – visoka i opasna stabla uklanjamo bez štete",
    lead: "Mare Secko ima sedište u Beogradu, pa na beogradske adrese stižemo najbrže. Beograd je grad sa mnogo starih lipa, kestenova, topola i bagrema u dvorištima, uz zgrade i uz ulice. Kada takvo stablo pređe granicu bezbednosti, a ispod je krov, automobil ili susedno dvorište, rešenje je penjanje i segmentno spuštanje – upravo ono što radimo širom Beograda.",
    sections: [
      {
        title: "Stara dvorišta u Zemunu, na Voždovcu i Zvezdari",
        text: "U starijim delovima grada kuće su blizu jedna drugoj, a stabla su često posađena pre pedeset i više godina. Kod takvih stabala nema prostora za obaranje u jednom komadu, pa ih skidamo od vrha ka dnu, deo po deo, uz užad i kolotur. Tako ni jedna grana ne dotakne crep, ogradu ili komšijski plac.",
      },
      {
        title: "Naselja uz Savu i Dunav, od Čukarice do Palilule",
        text: "Teren uz reke i aluvijalna zemljišta čest su razlog za topole i vrbe koje brzo rastu, ali imaju krt drvni materijal. Posle jačih vetrova prave probleme: lomljenje velikih grana i nagnuta stabla. Pregled i pravovremeno uklanjanje opasnih stabala sprečava štetu pre nego što se desi.",
      },
      {
        title: "Višespratnice i parkinzi na Novom Beogradu",
        text: "Visoka stabla između zgrada često ometaju fasade, prozore i parking. Zbog stanara i vozila radimo uz obezbeđenje radne zone i u dogovoru sa kućnim savetom ili upravnikom, a odvoz drveta i granja obavljamo istog dana kad god je moguće.",
      },
    ],
    problems: [
      "stare lipe i kestenovi iznad krova porodične kuće",
      "topole i vrbe oštećene vetrom u naseljima uz reku",
      "stabla uz zgrade koja zaklanjaju prozore i oštećuju fasade",
      "suva stabla na zapuštenim placevima u prigradskim opštinama",
    ],
    featured: {
      serviceSlug: "seca-i-uklanjanje-visokih-stabala",
      title: "Segmentno spuštanje u tesnim beogradskim dvorištima",
      text: "Za stabla bez prostora za pad dolazimo sa penjačkom opremom i skidamo stablo u delovima – bez skele, bez dizalice i bez štete po okolinu.",
    },
    faq: [
      {
        q: "Da li je za seču stabla u dvorištu u Beogradu potrebna dozvola?",
        a: "Za stablo na privatnom placu najčešće nije, ali za stabla na javnim površinama, uz ulice i u zaštićenim celinama postoje posebna pravila gradske uprave i komunalnih službi. Pre rada vam pomažemo da proverite šta se traži za vašu lokaciju.",
      },
      {
        q: "Radite li seču u svim beogradskim opštinama?",
        a: "Da – od Zemuna i Novog Beograda do Barajeva, Lazarevca, Mladenovca i Grocke. Pozovite i dogovorite izlazak na vašu adresu.",
      },
      {
        q: "Koliko brzo možete da dođete u Beograd na procenu?",
        a: "Za hitne slučajeve, kao što je stablo oštećeno nevremenom, pokušavamo da reagujemo što pre. Fotografije stabla poslate na Viber ili WhatsApp ubrzavaju procenu.",
      },
    ],
  },
  {
    slug: "novi-sad",
    name: "Novi Sad",
    locative: "Novom Sadu",
    region: "Južnobački okrug",
    nearby: ["Petrovaradin", "Sremska Kamenica", "Futog", "Veternik", "Bačka Palanka", "Temerin", "Beočin", "Sremski Karlovci", "Bečej", "Vrbas"],
    seoTitle: "Seča i orezivanje stabala Novi Sad – Petrovaradin, Kamenica, Futog",
    seoDescription:
      "Seča opasnih i visokih stabala u Novom Sadu, Petrovaradinu, Sremskoj Kamenici i Futogu. Penjanje, segmentno spuštanje, odvoz granja i drveta. Pozovite za besplatnu procenu: 063 731 4206.",
    h1: "Seča opasnih stabala u Novom Sadu, Petrovaradinu i Futogu",
    lead: "Novi Sad je grad drvoreda, parkova i dvorišta sa zrelim stablima, od platana i lipa do bagrema i topola uz Dunav. Takva stabla ulepšavaju grad, ali kada se osuše, nakrive ili pređu preko krova, potrebna je stručna i bezbedna intervencija.",
    sections: [
      {
        title: "Novosadska dvorišta i kuće u užem centru",
        text: "U Podbari, Rotkvariji, na Limanu i oko centra mnoge kuće imaju dvorišta sa stablima koja su starija od same kuće. Kada su krošnje preguste ili grane vise nad krovom, orezivanje i skidanje rizičnih delova krošnje često je pametnije od potpune seče – a ako stablo mora da ode, radimo ga kontrolisano, iz delova.",
      },
      {
        title: "Petrovaradin i Sremska Kamenica na obroncima Fruške gore",
        text: "Teren na padinama znači stabla na kosinama, ispod kojih su često zidovi, terase i kuće. Obaranje u celini tu nije bezbedno, pa se stabla uklanjaju penjanjem i spuštaju užadima na mesto gde se mogu bezbedno odneti.",
      },
      {
        title: "Futog, Veternik i naselja u ravnici",
        text: "Ravničarska naselja imaju mnogo topola, bagrema i voćaka, a plac je često veći i zarastao. Pored seče visokih stabala u tim naseljima radimo i krčenje šiblja, čišćenje zapuštenih parcela i odvoz zelenog otpada.",
      },
    ],
    problems: [
      "platani i lipe sa suvim granama nad automobilima i krovovima",
      "topole uz Dunav i kanale, sklone lomu grana",
      "stabla na padinama u Petrovaradinu i Kamenici",
      "zapušteni placevi sa šibljem u Futogu i Veterniku",
    ],
    featured: {
      serviceSlug: "uklanjanje-rastinja",
      title: "Čišćenje zapuštenih placeva u novosadskim naseljima",
      text: "Posle seče visokih stabala radimo krčenje šiblja i korova i odvozimo sav zeleni otpad, pa plac ostaje spreman za gradnju ili prodaju.",
    },
    faq: [
      {
        q: "Da li radite i orezivanje krošnji u Novom Sadu, ne samo seču?",
        a: "Da. Ako je stablo zdravo, često je dovoljno skinuti suve i opasne grane ili proređivati krošnju. Na licu mesta predlažemo orezivanje ili seču, zavisno od stanja stabla.",
      },
      {
        q: "Da li dolazite u Petrovaradin i na Frušku goru?",
        a: "Da, radimo u Petrovaradinu, Sremskoj Kamenici, Sremskim Karlovcima, Beočinu i okolnim naseljima, uključujući teže pristupačne terene.",
      },
      {
        q: "Šta posle seče – da li odvozite drvo?",
        a: "Odvozimo granje i deblo, ili sečemo stablo u ogrevna drva koja ostaju vama. Plac ostavljamo čist.",
      },
    ],
  },
  {
    slug: "nis",
    name: "Niš",
    locative: "Nišu",
    region: "Nišavski okrug",
    nearby: ["Niška Banja", "Aleksinac", "Svrljig", "Doljevac", "Merošina", "Ražanj", "Gadžin Han"],
    seoTitle: "Seča stabala Niš – visoka i opasna stabla, Niška Banja i okolina",
    seoDescription:
      "Seča visokih i opasnih stabala u Nišu, Niškoj Banji, Aleksincu i okolini. Segmentno spuštanje uz penjačku opremu, odvoz drveta i čišćenje. Besplatna procena – 063 731 4206.",
    h1: "Seča visokih stabala u Nišu i Nišavskom okrugu",
    lead: "Niš i južna Srbija imaju topla i suva leta, olujne udare i hladne zime sa naglim promenama, a sve to ostavlja traga na stablima. Suva stabla, napukle grane i nagnuta debla u nišlijskim dvorištima i uz puteve ne bi trebalo da čekaju sledeće nevreme.",
    sections: [
      {
        title: "Stabla pored kuća u Nišu i prigradskim naseljima",
        text: "Individualne kuće sa velikim dvorištima, kakvih je u Nišu mnogo, često imaju orahe, dudove, bagreme i borove pored samog objekta. Kada koren počne da podriva temelj ili krošnja pređe preko krova, stablo se uklanja iz delova, bez udara u kuću i ogradu.",
      },
      {
        title: "Niška Banja, Gadžin Han i brdsko-planinski teren",
        text: "Naselja u podnožju planina imaju strmije parcele i stabla koja rastu na kosinama. Radimo penjanjem, jer pristup mehanizacijom tu često nije moguć, a stablo se mora spustiti kontrolisano.",
      },
      {
        title: "Aleksinac, Doljevac, Svrljig i okolna sela",
        text: "Za sela i manja mesta oko Niša dolazimo na dogovoreni termin sa kompletnom opremom. Pored seče stabala rešavamo i krčenje zapuštenih parcela, radove na krovovima i pranje crepa.",
      },
    ],
    problems: [
      "orasi, dudovi i bagremi uz objekte koji podriju temelje",
      "suva stabla posle vrućih i sušnih leta",
      "stabla na kosinama oko Niške Banje",
      "dotrajali krovovi i crep zarastao u mahovinu",
    ],
    featured: {
      serviceSlug: "radovi-na-krovovima",
      title: "Popravka krova i pranje crepa u Nišu",
      text: "Kad stablo nestane iz dvorišta, često ostane oštećen crep i opšiv. Pregledamo krov i rešavamo popravku u istom izlasku.",
    },
    faq: [
      {
        q: "Da li dolazite u Nišku Banju i okolna sela?",
        a: "Da, radimo u Niškoj Banji, Aleksincu, Svrljigu, Doljevcu, Merošini, Ražnju i Gadžinom Hanu kao i u drugim mestima Nišavskog okruga.",
      },
      {
        q: "Šta ako stablo preti da padne na kuću u Nišu?",
        a: "Pozovite odmah. Ako je opasnost akutna, sklonite vozila i ljude ispod stabla, a mi dogovaramo najbrži mogući izlazak.",
      },
      {
        q: "Da li se seče i voćno drveće u dvorištu?",
        a: "Da, uklanjamo i voćke i orahe, a ako želite ogrevno drvo, stablo isečemo i ostavimo vama.",
      },
    ],
  },
  {
    slug: "kragujevac",
    name: "Kragujevac",
    locative: "Kragujevcu",
    region: "Šumadijski okrug",
    nearby: ["Topola", "Aranđelovac", "Rača", "Batočina", "Knić", "Lapovo", "Mladenovac"],
    seoTitle: "Seča stabala Kragujevac – Šumadija, Topola, Aranđelovac",
    seoDescription:
      "Seča visokih i opasnih stabala u Kragujevcu, Topoli, Aranđelovcu i Šumadiji. Uklanjanje stabala uz kuće i vodove, odvoz drveta, čišćenje placa. Besplatna procena: 063 731 4206.",
    h1: "Seča i uklanjanje stabala u Kragujevcu i Šumadiji",
    lead: "Šumadija je zelena, brdovita i puna stabala – hrastova, bukava, voćaka i borova. U Kragujevcu i okolini veliki deo posla čine stabla na stranama, uz kuće i uz puteve, gde je klasična seča često neizvodljiva.",
    sections: [
      {
        title: "Kragujevac: kuće sa baštama i stabla uz objekte",
        text: "U kragujevačkim naseljima sa prizemnim kućama dvorišta imaju zrela stabla blizu zida i ograde. Za takve slučajeve koristimo tehniku segmentnog spuštanja, tako da stablo ne ošteti objekat, vodove ni susedni plac.",
      },
      {
        title: "Šumadijski brežuljci: Topola, Knić i Rača",
        text: "Seoski placevi u Šumadiji često imaju padine, voćnjake i zarasle međe. Pored seče visokih stabala čistimo i zapuštene parcele, krčimo šiblje i uklanjamo samonikla stabla koja ometaju obradu ili gradnju.",
      },
      {
        title: "Aranđelovac, Bukovička banja i vikendice",
        text: "Vikend naselja i parkovska okruženja imaju visoka stabla i guste živice. Uklanjamo suva i opasna stabla, a po dogovoru radimo i orezivanje da bi okućnica ostala senovita i uredna.",
      },
    ],
    problems: [
      "hrastovi i bukve na padinama iznad kuća",
      "voćnjaci i međe zarasle u šiblje",
      "borovi i smrče u vikend naseljima",
      "stabla blizu električnih vodova na seoskim putevima",
    ],
    featured: {
      serviceSlug: "uklanjanje-rastinja",
      title: "Krčenje šiblja i čišćenje parcela u Šumadiji",
      text: "Za zapuštene voćnjake, međe i placeve radimo krčenje i odvoz zelenog otpada, da zemljište ponovo bude upotrebljivo.",
    },
    faq: [
      {
        q: "Radite li i na selima oko Kragujevca?",
        a: "Da, radimo u Topoli, Aranđelovcu, Rači, Batočini, Kniću, Lapovu i okolnim selima, kao i na teže dostupnim parcelama.",
      },
      {
        q: "Da li možete da uklonite stablo blizu dalekovoda?",
        a: "Možemo, ali uz prethodni dogovor sa nadležnom elektrodistribucijom. Posavetujemo vas kako da to organizujete.",
      },
      {
        q: "Da li čistite i zapuštene voćnjake?",
        a: "Da, krčimo šiblje, uklanjamo suva i samonikla stabla i odvozimo zeleni otpad.",
      },
    ],
  },
  {
    slug: "subotica",
    name: "Subotica",
    locative: "Subotici",
    region: "Severnobački okrug",
    nearby: ["Palić", "Bačka Topola", "Mali Iđoš", "Kanjiža", "Senta"],
    seoTitle: "Seča stabala Subotica – Palić, Bačka Topola, Kanjiža",
    seoDescription:
      "Seča stabala u Subotici, na Paliću, u Bačkoj Topoli i Kanjiži. Uklanjanje velikih bagrema i topola, orezivanje, čišćenje placa i odvoz. Besplatna procena – 063 731 4206.",
    h1: "Seča stabala u Subotici i na Paliću – bagremi, topole i stara stabla",
    lead: "Severna Bačka je ravnica kojom dominiraju bagremi, topole i stara voćnjaci uz salaše i kuće. U Subotici i okolini česti su veliki i visoki bagremi i topole, kojima je potreban stručan pristup, jer su im grane krte, a krošnje široke.",
    sections: [
      {
        title: "Subotica: secesijske kuće i gradska dvorišta",
        text: "U užem gradu mnoge kuće imaju stara dvorišta sa zrelim stablima, a krovovi su često složeni. Na takvim lokacijama stabla skidamo u delovima, uz posebnu pažnju na crep, opšive i fasadu.",
      },
      {
        title: "Palić i vikend naselja oko jezera",
        text: "Oko Palića su vile, vikendice i parkovi sa visokim i starim stablima. Radimo uklanjanje opasnih stabala, orezivanje i čišćenje okućnica, uz poštovanje okoline i zelenila koje treba da ostane.",
      },
      {
        title: "Salaši i njive: Bačka Topola, Mali Iđoš, Kanjiža",
        text: "Na salašima su česti dugačke topole i bagremi uz put, kao i zarasle međe. Pored seče, nudimo čišćenje parcela i krčenje rastinja, i odvoz posečenog materijala po dogovoru.",
      },
    ],
    problems: [
      "bagremi sa suvim granama koje se lome pri vetru",
      "topole uz puteve i salaše preko 20 metara visine",
      "stabla iznad složenih krovova u starom delu grada",
      "zarasle međe i parcele u ravnici",
    ],
    featured: {
      serviceSlug: "seca-i-uklanjanje-visokih-stabala",
      title: "Bagremi i topole – bezbedno uklanjanje u ravnici",
      text: "Visoke topole i bagreme skidamo penjanjem, deo po deo, i odvozimo ili sečemo u ogrevno drvo prema dogovoru.",
    },
    faq: [
      {
        q: "Radite li seču stabala na Paliću?",
        a: "Da, radimo na Paliću i u okolnim naseljima, uz dogovor oko pristupa i zaštite zelenila koje ostaje.",
      },
      {
        q: "Da li dolazite na salaše van grada?",
        a: "Da, dolazimo na salaše i seoske parcele u okolini Subotice, Bačke Topole, Malog Iđoša, Kanjiže i Sente.",
      },
      {
        q: "Šta radite sa velikim topolama koje su blizu puta?",
        a: "Takva stabla uklanjamo penjanjem uz obezbeđenje radne zone. Za stabla uz javne puteve prethodno proverite saglasnost nadležnog upravljača puta.",
      },
    ],
  },
  {
    slug: "pancevo",
    name: "Pančevo",
    locative: "Pančevu",
    region: "Južnobanatski okrug",
    nearby: ["Vršac", "Kovin", "Smederevska Palanka", "Opovo", "Alibunar", "Bela Crkva"],
    seoTitle: "Seča stabala Pančevo – Vršac, Kovin, Opovo i Južni Banat",
    seoDescription:
      "Seča visokih i opasnih stabala u Pančevu, Vršcu, Kovinu i Južnom Banatu. Uklanjanje stabala, čišćenje placeva, odvoz otpada. Besplatna procena: 063 731 4206.",
    h1: "Seča stabala u Pančevu, Vršcu i Južnom Banatu",
    lead: "Južni Banat je ravnica sa rekama Tamiš i Dunav, vlažnim zemljištem i brzorastućim stablima poput topola, vrba i bagrema. Takva stabla brzo narastu, ali su često podložna truleži i lomu grana, što u Pančevu i okolnim mestima donosi posao za penjače.",
    sections: [
      {
        title: "Pančevo: kuće uz Tamiš i gradska naselja",
        text: "Vlažna zemljišta uz reku pogoduju vrbama i topolama, ali stabla često imaju šuplja debla. Pre seče procenjujemo stanje stabla, jer neka od njih ne smeju da se podižu klasičnim obaranjem i zahtevaju uklanjanje iz delova.",
      },
      {
        title: "Vršac i vinogradarski bregovi",
        text: "Oko Vršca su padine, vinogradi i voćnjaci, gde se stabla i šiblje nalaze na nepristupačnim kosinama. Radimo penjanjem i ručnim alatom, a posle toga čistimo i odvozimo posečeno.",
      },
      {
        title: "Kovin, Opovo, Alibunar i Bela Crkva",
        text: "U selima i manjim mestima Banata česti su zapušteni placevi i napuštena dvorišta. Uklanjamo stabla, čistimo parcele i krčimo rastinje, uz odvoz otpada po dogovoru.",
      },
    ],
    problems: [
      "šuplje vrbe i topole uz Tamiš i kanale",
      "stabla na padinama oko Vršca",
      "zapuštena dvorišta i napuštene parcele",
      "stabla uz banatske puteve i vodove",
    ],
    featured: {
      serviceSlug: "uklanjanje-rastinja",
      title: "Sređivanje zapuštenih parcela u Banatu",
      text: "Krčimo šiblje, uklanjamo samonikla stabla i odvozimo zeleni otpad sa napuštenih placeva i vinograda.",
    },
    faq: [
      {
        q: "Radite li na vinogradima i voćnjacima oko Vršca?",
        a: "Da, radimo čišćenje, krčenje i uklanjanje starih stabala u vinogradima i voćnjacima, uključujući strmije terene.",
      },
      {
        q: "Da li je stablo koje je šuplje opasno?",
        a: "Može biti. Šuplje stablo ima smanjenu nosivost i može da pukne bez upozorenja, pa ga treba pregledati i, ako je potrebno, ukloniti.",
      },
      {
        q: "Da li dolazite u Kovin, Opovo i Alibunar?",
        a: "Da, radimo u celom Južnobanatskom okrugu i okolini.",
      },
    ],
  },
  {
    slug: "cacak",
    name: "Čačak",
    locative: "Čačku",
    region: "Moravički okrug",
    nearby: ["Gornji Milanovac", "Ivanjica", "Lučani", "Kraljevo", "Požega", "Arilje"],
    seoTitle: "Seča stabala Čačak – Gornji Milanovac, Ivanjica, Lučani",
    seoDescription:
      "Seča opasnih i visokih stabala u Čačku, Gornjem Milanovcu, Ivanjici i Lučanima. Penjanje na terenu i uz kuće, čišćenje parcela, odvoz. Besplatna procena: 063 731 4206.",
    h1: "Seča opasnih stabala u Čačku, Gornjem Milanovcu i Ivanjici",
    lead: "Moravički okrug se proteže od doline Zapadne Morave do planinskih predela oko Ovčara, Kablara i Ivanjice. Stabla su ovde najčešće hrastovi, bukve, jele i voćke, a teren je često strm, pa je penjanje često jedini bezbedan način uklanjanja.",
    sections: [
      {
        title: "Čačak i ravničarski deo uz Zapadnu Moravu",
        text: "U Čačku i okolnim naseljima uz reku česta su stabla uz kuće i dvorišta, kao i brzorastuće vrste uz kanale. Radimo seču stabala, orezivanje krošnji i čišćenje placeva, uz odvoz otpada.",
      },
      {
        title: "Gornji Milanovac, Lučani i brdovita sela",
        text: "Brdovita sela imaju parcele na kosinama sa voćnjacima, šumarcima i visokim stablima. Pristup mehanizacijom je često težak, pa ekipa dolazi sa opremom za penjanje i ručnim alatom.",
      },
      {
        title: "Ivanjica i Arilje: planinski predeli",
        text: "U ivanjičkom kraju seču su često potrebni smrča i jela uz kuće i puteve, kao i čišćenje zapuštenih voćnjaka. Posle zimskih oluja i snega pregledamo oštećena stabla i uklanjamo ona koja ugrožavaju objekte.",
      },
    ],
    problems: [
      "stabla oštećena snegom i ledom u planinskim selima",
      "smrče i jele uz kuće i puteve",
      "voćnjaci zapušteni i zarasli u šiblje",
      "stabla na strmim kosinama gde mehanizacija ne može da priđe",
    ],
    featured: {
      serviceSlug: "seca-i-uklanjanje-visokih-stabala",
      title: "Penjanje tamo gde mehanizacija ne dolazi",
      text: "Na strmim parcelama u brdima oko Čačka stabla uklanjamo penjanjem i spuštamo užadima, bez teške mehanizacije.",
    },
    faq: [
      {
        q: "Radite li i u planinskim selima oko Ivanjice?",
        a: "Da, dolazimo u planinska sela i na teže dostupne parcele, jer je penjanje prilagođeno takvom terenu.",
      },
      {
        q: "Da li uklanjate stabla oštećena snegom i olujom?",
        a: "Da. Pregledamo oštećena stabla i uklanjamo ona koja ugrožavaju kuću, put ili vodove.",
      },
      {
        q: "Da li odvozite drvo posle seče?",
        a: "Da, ili ga sečemo u ogrevna drva koja ostaju vama – što je u brdskom kraju često poželjno.",
      },
    ],
  },
  {
    slug: "krusevac",
    name: "Kruševac",
    locative: "Kruševcu",
    region: "Rasinski okrug",
    nearby: ["Trstenik", "Aleksandrovac", "Varvarin", "Brus", "Ćićevac"],
    seoTitle: "Seča stabala Kruševac – Trstenik, Aleksandrovac, Brus",
    seoDescription:
      "Seča visokih i opasnih stabala u Kruševcu, Trsteniku, Aleksandrovcu i Brusu. Uklanjanje stabala uz objekte, čišćenje vinograda i placeva. Pozovite za besplatnu procenu – 063 731 4206.",
    h1: "Seča stabala u Kruševcu, Trsteniku i Aleksandrovcu",
    lead: "Rasinski okrug je poznat po vinogradima župe Aleksandrovačke, plodnoj dolini Zapadne Morave i brdima ka Kopaoniku. Pored stabala u dvorištima, posla ima i oko voćnjaka i vinograda, gde se stabla i šiblje brzo šire.",
    sections: [
      {
        title: "Kruševac: dvorišta i stabla uz objekte",
        text: "U gradskim naseljima Kruševca stabla često rastu tik uz kuće i garaže. Zato ih uklanjamo penjanjem, sa kontrolisanim spuštanjem delova, a okolinu štitimo od oštećenja.",
      },
      {
        title: "Župa Aleksandrovačka: vinogradi i voćnjaci",
        text: "U vinogradarskim krajevima važno je da se zapuštene međe i voćnjaci očiste pre nego što rastinje preuzme parcelu. Krčimo šiblje, uklanjamo stara stabla i odvozimo otpad, da vinograd ostane obradiv.",
      },
      {
        title: "Trstenik, Varvarin, Ćićevac i Brus",
        text: "Za sela i manja mesta Rasinskog okruga dolazimo na dogovoreni termin. Pored seče stabala nudimo radove na krovovima, pranje crepova i antikorozivnu zaštitu metalnih konstrukcija.",
      },
    ],
    problems: [
      "stabla uz kuće i garaže u gradskim naseljima",
      "zapušteni vinogradi i voćnjaci",
      "suva stabla posle sušnih leta",
      "metalne ograde i nadstrešnice zahvaćene rđom",
    ],
    featured: {
      serviceSlug: "uklanjanje-rastinja",
      title: "Čišćenje vinograda i voćnjaka u Župi",
      text: "Krčimo zarasle međe i parcele, uklanjamo stara stabla i odvozimo zeleni otpad.",
    },
    faq: [
      {
        q: "Radite li u Aleksandrovcu i Župi?",
        a: "Da, radimo u Aleksandrovcu, Trsteniku, Varvarinu, Brusu i Ćićevcu, kao i u okolnim selima.",
      },
      {
        q: "Da li čistite zapuštene vinograde?",
        a: "Da, krčimo šiblje, uklanjamo stabla koja ometaju zasad i odvozimo otpad.",
      },
      {
        q: "Da li radite i antikorozivnu zaštitu u Kruševcu?",
        a: "Da, štitimo metalne konstrukcije, ograde i nadstrešnice od rđe, uključujući i one na visini.",
      },
    ],
  },
  {
    slug: "kraljevo",
    name: "Kraljevo",
    locative: "Kraljevu",
    region: "Raški okrug",
    nearby: ["Vrnjačka Banja", "Novi Pazar", "Raška", "Ušće", "Mataruška Banja"],
    seoTitle: "Seča stabala Kraljevo – Vrnjačka Banja, Novi Pazar, Raška",
    seoDescription:
      "Seča stabala i visinski radovi u Kraljevu, Vrnjačkoj Banji, Novom Pazaru i Raški. Uklanjanje opasnih stabala, krovovi, čišćenje placeva. Besplatna procena: 063 731 4206.",
    h1: "Seča stabala u Kraljevu, Vrnjačkoj Banji i Novom Pazaru",
    lead: "Raški okrug povezuje Ibar, Zapadnu Moravu i planinske predele Kopaonika i Golije. U Kraljevu i okolini rade se i gradske seče uz kuće i parkove, ali i radovi na višim terenima, gde je pristup težak.",
    sections: [
      {
        title: "Kraljevo: grad na ušću Ibra i Zapadne Morave",
        text: "Uz reke rastu vrbe, topole i jasenovi, često sa oštećenim korenom. U kraljevačkim dvorištima ta stabla uklanjamo bezbedno i odvozimo, a pre rada procenjujemo stabilnost debla i koren.",
      },
      {
        title: "Vrnjačka Banja: parkovi, vile i smeštajni objekti",
        text: "U banjskom mestu stabla su deo identiteta, pa gde je to moguće, nudimo orezivanje i sanaciju umesto seče. Za rizična stabla uz objekte i staze radimo kontrolisano uklanjanje uz zaštitu zelenila i posetilaca.",
      },
      {
        title: "Novi Pazar, Raška i Ušće",
        text: "U brdovitim krajevima Raške i oko Novog Pazara radimo na strmim parcelama, uz kuće i puteve. Pored seče nudimo čišćenje rastinja i radove na krovovima.",
      },
    ],
    problems: [
      "vrbe i topole uz Ibar i Moravu sa oštećenim korenom",
      "rizična stabla u parkovima i uz smeštajne objekte",
      "strme parcele u Raškoj i oko Novog Pazara",
      "krovovi i oluci oštećeni snegom",
    ],
    featured: {
      serviceSlug: "radovi-na-krovovima",
      title: "Krovovi posle zime u Kraljevu i Raškoj",
      text: "Sneg i led oštećuju crep i oluke. Pregledamo krov i radimo popravke i zamenu crepa, uz opremu za rad na visini.",
    },
    faq: [
      {
        q: "Radite li u Vrnjačkoj Banji?",
        a: "Da, radimo u Vrnjačkoj Banji, Mataruškoj Banji i okolnim mestima, uz poseban oprez prema zelenilu i objektima.",
      },
      {
        q: "Dolazite li u Novi Pazar i Rašku?",
        a: "Da, pokrivamo ceo Raški okrug, uključujući brdovita sela i teže dostupne parcele.",
      },
      {
        q: "Šta uz seču mogu da dobijem u istom izlasku?",
        a: "Po želji i čišćenje placa, odvoz otpada, kao i pregled i popravku krova.",
      },
    ],
  },
  {
    slug: "smederevo",
    name: "Smederevo",
    locative: "Smederevu",
    region: "Podunavski okrug",
    nearby: ["Velika Plana", "Smederevska Palanka", "Požarevac", "Kovin", "Mala Krsna"],
    seoTitle: "Seča stabala Smederevo – Velika Plana, Smederevska Palanka",
    seoDescription:
      "Seča visokih stabala u Smederevu, Velikoj Plani, Smederevskoj Palanci i okolini. Uklanjanje opasnih stabala, vinogradi, krovovi. Besplatna procena: 063 731 4206.",
    h1: "Seča stabala u Smederevu, Velikoj Plani i Smederevskoj Palanci",
    lead: "Smederevo leži na Dunavu, u kraju vinograda i košave – jakog vetra koji nanosi štetu stablima i krovovima. U takvim uslovima suve grane i nakrivljena stabla postaju brz rizik, naročito u naseljima uz reku.",
    sections: [
      {
        title: "Smederevo i naselja uz Dunav",
        text: "Dunavska naselja imaju mnogo topola i vrba, a jak vetar ume da ih lomi. Procenjujemo stabla koja prete objektima, i uklanjamo ih iz delova, uz zaštitu vozila, ograde i krovova.",
      },
      {
        title: "Vinogradi i voćnjaci smederevskog kraja",
        text: "U vinogradarskom području česti su zapušteni zasadi i napuštene parcele. Krčimo rastinje, uklanjamo stara i suva stabla i odvozimo posečeno, da bi zemljište opet bilo obradivo.",
      },
      {
        title: "Velika Plana, Mala Krsna i Smederevska Palanka",
        text: "U Pomoravlju i Šumadiji, oko Smederevske Palanke, radimo seču dvorišnih stabala, uklanjanje korova i radove na krovovima. Dolazimo u sela i manja mesta na dogovoreni termin.",
      },
    ],
    problems: [
      "topole i vrbe lomljene košavom",
      "stabla blizu vodova i krovova u naseljima uz Dunav",
      "napušteni vinogradi i zapuštene parcele",
      "polomljen crep posle olujnog vetra",
    ],
    featured: {
      serviceSlug: "seca-i-uklanjanje-visokih-stabala",
      title: "Oštećena stabla posle košave i oluje",
      text: "Pregledamo i uklanjamo napukla, nakrivljena i polomljena stabla pre nego što prave štetu na kući ili vozilu.",
    },
    faq: [
      {
        q: "Šta uraditi sa stablom koje je oštećeno vetrom?",
        a: "Ne zadržavajte se ispod njega i sklonite vozila. Pozovite nas za procenu – oštećeno stablo može da pukne naknadno.",
      },
      {
        q: "Da li radite i u Velikoj Plani i Maloj Krsni?",
        a: "Da, radimo u Podunavskom okrugu i susednim opštinama.",
      },
      {
        q: "Da li popravljate krov oštećen olujom?",
        a: "Da, radimo popravku krova, zamenu crepa i opšiva.",
      },
    ],
  },
  {
    slug: "valjevo",
    name: "Valjevo",
    locative: "Valjevu",
    region: "Kolubarski okrug",
    nearby: ["Ub", "Lajkovac", "Mionica", "Osečina", "Ljig", "Divčibare"],
    seoTitle: "Seča stabala Valjevo – Divčibare, Mionica, Ub, Lajkovac",
    seoDescription:
      "Seča opasnih i visokih stabala u Valjevu, na Divčibarama, u Mionici, Ubu i Osečini. Penjanje, segmentno spuštanje, čišćenje i odvoz. Besplatna procena – 063 731 4206.",
    h1: "Seča visokih stabala u Valjevu, na Divčibarama i u Kolubarskom okrugu",
    lead: "Valjevo i okolina smešteni su između Kolubare, Gradca i brda Valjevskih planina. Veći deo okruga je pošumljen, a četinari na Divčibarama i oko Maljena prave posebne izazove: visoka stabla, vetar, sneg i ograničen pristup.",
    sections: [
      {
        title: "Valjevo: dvorišta u dolini Kolubare",
        text: "U gradskim naseljima uz Kolubaru česta su stabla pored kuća, uz ograde i na malim placevima. Radimo penjanjem i segmentnim spuštanjem, uz zaštitu objekata i odvoz granja.",
      },
      {
        title: "Divčibare i vikend naselja u šumi",
        text: "Smrče, jele i borovi u vikend naseljima mogu biti visoki i do dvadeset metara, a sneg ih dodatno opterećuje. Uklanjamo suva i oštećena stabla uz vikendice i puteve, uz čišćenje placa.",
      },
      {
        title: "Mionica, Osečina, Ub, Lajkovac i Ljig",
        text: "U selima Kolubarskog okruga radimo na dogovoreni termin, bilo da je reč o seči stabla iznad kuće, čišćenju parcele ili radovima na krovu i fasadi.",
      },
    ],
    problems: [
      "visoki četinari uz vikendice na Divčibarama",
      "stabla oštećena snegom i vetrom",
      "grane nad krovovima u dolini Kolubare",
      "zapuštene seoske parcele i voćnjaci",
    ],
    featured: {
      serviceSlug: "seca-i-uklanjanje-visokih-stabala",
      title: "Visoki četinari na Divčibarama",
      text: "Visoka stabla smrče i bora skidamo iz delova, uz užad i zaštitu vikendice, ograde i staze ispod.",
    },
    faq: [
      {
        q: "Da li dolazite na Divčibare?",
        a: "Da, radimo na Divčibarama i u okolnim vikend naseljima, uključujući uklanjanje visokih četinara.",
      },
      {
        q: "Da li radite i zimi?",
        a: "Radimo tokom cele godine, a po hladnom i vetrovitom vremenu rad na visini prilagođavamo uslovima bezbednosti.",
      },
      {
        q: "Šta sa stablima koja su pala preko puta ili ograde?",
        a: "Pozovite nas – uklanjamo oborena i oštećena stabla i čistimo prostor.",
      },
    ],
  },
  {
    slug: "sabac",
    name: "Šabac",
    locative: "Šapcu",
    region: "Mačvanski okrug",
    nearby: ["Loznica", "Bogatić", "Vladimirci", "Mali Zvornik", "Sremska Mitrovica"],
    seoTitle: "Seča stabala Šabac – Mačva, Loznica, Bogatić, Vladimirci",
    seoDescription:
      "Seča visokih i opasnih stabala u Šapcu, Loznici, Bogatiću i Mačvi. Uklanjanje topola i vrba, čišćenje parcela, odvoz drveta. Besplatna procena: 063 731 4206.",
    h1: "Seča stabala u Šapcu, Loznici i Mačvi",
    lead: "Mačva je ravničarski kraj uz Savu i Drinu, sa mnogo topola, vrba i hrastova, kao i velikih seoskih placeva. Za visoka i vlažna stabla koja rastu uz kanale i reke potrebni su iskustvo i oprema, jer se ona drugačije ponašaju nego suva stabla u brdima.",
    sections: [
      {
        title: "Šabac i naselja uz Savu",
        text: "Uz Savu se nalaze vrbe i topole, često sa starim, šupljim deblima. U šabačkim dvorištima ih uklanjamo iz delova, a pre seče procenjujemo stanje debla i korena.",
      },
      {
        title: "Mačvanska sela: Bogatić, Vladimirci i okolina",
        text: "Seoski placevi u Mačvi su veliki, često zapušteni, sa šibljem, korovom i samoniklim drvećem. Pored seče stabala radimo i krčenje, čišćenje parcela i odvoz zelenog otpada.",
      },
      {
        title: "Loznica i Pocerina, Podrinje",
        text: "U Loznici i Podrinju radimo seču stabala uz objekte, radove na krovovima i pranje crepova, kao i zaštitu metalnih konstrukcija. Dolazimo i u Mali Zvornik.",
      },
    ],
    problems: [
      "topole i vrbe sa šupljim deblima uz Savu i kanale",
      "zapuštene seoske parcele u Mačvi",
      "stabla uz kuće u Loznici i Podrinju",
      "mahovina na crepu zbog vlažne klime",
    ],
    featured: {
      serviceSlug: "pranje-crepova",
      title: "Pranje crepa u vlažnoj Mačvi",
      text: "Vlaga i hladovina pogoduju mahovini na krovovima. Perimo crep pod pritiskom i štitimo ga od ponovnog rasta.",
    },
    faq: [
      {
        q: "Radite li u Loznici i Podrinju?",
        a: "Da, radimo u Loznici, Malom Zvorniku, Bogatiću, Vladimircima i Sremskoj Mitrovici.",
      },
      {
        q: "Da li možete da očistite veliki zapušten plac?",
        a: "Da, krčimo šiblje i samoniklo drveće i odvozimo otpad. Posle procene dobijate ponudu i rok.",
      },
      {
        q: "Da li vlaga utiče na stabla?",
        a: "Da, vlažna zemljišta ubrzavaju truljenje debla i korena kod pojedinih vrsta, pa takva stabla treba redovno proveravati.",
      },
    ],
  },
  {
    slug: "zrenjanin",
    name: "Zrenjanin",
    locative: "Zrenjaninu",
    region: "Srednjebanatski okrug",
    nearby: ["Žitište", "Novi Bečej", "Sečanj", "Nova Crnja", "Kikinda"],
    seoTitle: "Seča stabala Zrenjanin – Banat, Kikinda, Novi Bečej, Žitište",
    seoDescription:
      "Seča stabala u Zrenjaninu, Kikindi, Novom Bečeju i Banatu. Uklanjanje topola i bagrema, čišćenje placeva i odvoz. Besplatna procena – 063 731 4206.",
    h1: "Seča stabala u Zrenjaninu, Kikindi i Srednjem Banatu",
    lead: "Srednji Banat je ravnica uz Begej i Tisu, otvorena za vetar. Tu su česte visoke topole, bagremi i duti, kao i velika dvorišta sa starim stablima. Izloženost vetru čini suva stabla i grane posebno opasnim.",
    sections: [
      {
        title: "Zrenjanin: kuće sa velikim dvorištima",
        text: "Zrenjaninske kuće imaju prostrana dvorišta, ali stabla pored objekta i dalje predstavljaju rizik. Radimo uklanjanje iz delova, uz zaštitu objekta i vodova, i čistimo posle seče.",
      },
      {
        title: "Kikinda, Novi Bečej i Žitište",
        text: "U manjim banatskim gradovima i selima uklanjamo stabla uz kuće, salaše i puteve. Dolazimo i na udaljenije lokacije, uz dogovor termina.",
      },
      {
        title: "Ravnica i vetar: zašto je pregled stabla važan",
        text: "U otvorenoj ravnici vetar bez prepreka udara u krošnje. Stabla sa suvim granama, pukotinama ili nagnuta treba pregledati pre sezone nevremena, a ako treba, ukloniti.",
      },
    ],
    problems: [
      "visoke topole i bagremi izloženi vetru",
      "stabla uz salaše i seoske puteve",
      "duti i voćke u napuštenim dvorištima",
      "veliki zarasli placevi u banatskim selima",
    ],
    featured: {
      serviceSlug: "sve-vrste-visinskih-radova",
      title: "Visinski radovi u ravnici – silosi, dimnjaci, fasade",
      text: "Pored seče stabala radimo i visinske radove: čišćenje i popravke dimnjaka, fasada i metalnih konstrukcija bez skele.",
    },
    faq: [
      {
        q: "Radite li u Kikindi i okolini?",
        a: "Da, radimo u Kikindi, Novom Bečeju, Žitištu, Sečnju i Novoj Crnji.",
      },
      {
        q: "Da li postoji vreme godine kada je najbolje seći stabla?",
        a: "Stabla se mogu seći tokom cele godine, a opasna stabla ne treba odlagati do nevremena. Pregled pre sezone oluja je dobra praksa.",
      },
      {
        q: "Radite li i na salašima?",
        a: "Da, dolazimo na salaše i seoske placeve.",
      },
    ],
  },
  {
    slug: "uzice",
    name: "Užice",
    locative: "Užicu",
    region: "Zlatiborski okrug",
    nearby: ["Zlatibor", "Čajetina", "Požega", "Priboj", "Prijepolje", "Kosjerić"],
    seoTitle: "Seča stabala Užice – Zlatibor, Čajetina, Požega, Priboj",
    seoDescription:
      "Seča visokih i opasnih stabala u Užicu, na Zlatiboru, u Čajetini, Požegi i Priboju. Uklanjanje četinara, penjanje na strmom terenu, odvoz. Besplatna procena: 063 731 4206.",
    h1: "Seča visokih stabala u Užicu, na Zlatiboru i u Čajetini",
    lead: "Zlatiborski okrug je planinski kraj sa dubokim kanjonima, strmim padinama i prostranim četinarskim šumama. Za stabla uz vile, smeštajne objekte i puteve na Zlatiboru i u Užicu potrebna je oprema za rad na strmom terenu i na velikoj visini.",
    sections: [
      {
        title: "Zlatibor: vile, apartmani i visoke smrče",
        text: "Smrče, jele i borovi na Zlatiboru često rastu tik uz vile i apartmane, na terenima gde je kretanje mehanizacije ograničeno. Uklanjamo ih penjanjem i segmentnim spuštanjem, uz zaštitu objekata i gostiju.",
      },
      {
        title: "Užice: strme padine i dvorišta uz Đetinju",
        text: "Užice je izdužen duž doline Đetinje, a kuće se penju uz brda. Stabla na kosinama iznad kuće ili puta nisu sigurna za obaranje; zato ih uklanjamo penjanjem.",
      },
      {
        title: "Čajetina, Požega, Priboj, Prijepolje i Kosjerić",
        text: "Dolazimo u sva mesta Zlatiborskog okruga. Posle zimskih oluja i snega proveravamo stabla koja je sneg opteretio ili nakrivio, a uz seču radimo i popravke krovova i oluka.",
      },
    ],
    problems: [
      "visoke smrče i jele uz vile i apartmane na Zlatiboru",
      "stabla opterećena snegom i ledom",
      "stabla na strmim padinama iznad kuća i puteva",
      "oštećeni krovovi i oluci posle zime",
    ],
    featured: {
      serviceSlug: "radovi-na-krovovima",
      title: "Krovovi i oluci posle zlatiborske zime",
      text: "Sneg i led opterećuju krovove i oluke. Pregledamo ih, popravljamo i postavljamo opšive i snegobrane.",
    },
    faq: [
      {
        q: "Radite li na Zlatiboru za vlasnike vila i apartmana?",
        a: "Da, uklanjamo opasna stabla uz objekte, čistimo okućnice i radimo na krovovima, uz zaštitu objekta i gostiju.",
      },
      {
        q: "Da li radite po snegu?",
        a: "Zavisi od uslova. Rad na visini po ledu i jakom vetru nije bezbedan, pa termin prilagođavamo vremenu. Hitne slučajeve procenjujemo posebno.",
      },
      {
        q: "Da li dolazite u Priboj i Prijepolje?",
        a: "Da, radimo u celom Zlatiborskom okrugu.",
      },
    ],
  },
  {
    slug: "pozarevac",
    name: "Požarevac",
    locative: "Požarevcu",
    region: "Braničevski okrug",
    nearby: ["Kostolac", "Veliko Gradište", "Petrovac na Mlavi", "Žabari", "Smederevo"],
    seoTitle: "Seča stabala Požarevac – Kostolac, Veliko Gradište, Petrovac",
    seoDescription:
      "Seča stabala u Požarevcu, Kostolcu, Velikom Gradištu i Petrovcu na Mlavi. Uklanjanje visokih stabala, vikendice na Srebrnom jezeru, čišćenje placeva. Pozovite 063 731 4206.",
    h1: "Seča stabala u Požarevcu, Kostolcu i Velikom Gradištu",
    lead: "Braničevski okrug obuhvata ravnice uz Veliku Moravu i Mlavu, ali i Dunav i Srebrno jezero kod Velikog Gradišta. Zato kombinuje gradska dvorišta, seoske parcele i vikend zone sa visokim stablima oko vikendica.",
    sections: [
      {
        title: "Požarevac i Kostolac: gradska dvorišta i naselja",
        text: "U gradskim naseljima uklanjamo stabla uz kuće, garaže i parkinge. Radimo kontrolisano, iz delova, uz obezbeđenje radne zone i odvoz granja.",
      },
      {
        title: "Veliko Gradište i Srebrno jezero: vikend naselja",
        text: "Vikendice oko jezera često su okružene visokim stablima i gustim zelenilom. Uklanjamo suva i opasna stabla, orezujemo krošnje i čistimo okućnice, tako da sezona počne bez nepotrebnih rizika.",
      },
      {
        title: "Petrovac na Mlavi, Žabari i okolna sela",
        text: "U selima Braničeva nudimo uklanjanje stabala, krčenje parcela i odvoz otpada, kao i radove na krovovima, pranje crepa i visinske radove.",
      },
    ],
    problems: [
      "visoka stabla oko vikendica na Srebrnom jezeru",
      "suve topole i vrbe u moravskoj ravnici",
      "stabla uz kuće u Kostolcu i Požarevcu",
      "zapuštene seoske okućnice",
    ],
    featured: {
      serviceSlug: "uklanjanje-rastinja",
      title: "Priprema vikendice za sezonu",
      text: "Krčimo šiblje, uklanjamo opasna stabla i uređujemo okućnicu pre početka sezone na jezeru.",
    },
    faq: [
      {
        q: "Radite li oko Srebrnog jezera?",
        a: "Da, radimo u Velikom Gradištu i okolnim vikend naseljima.",
      },
      {
        q: "Da li dolazite u Kostolac i Petrovac na Mlavi?",
        a: "Da, radimo u celom Braničevskom okrugu.",
      },
      {
        q: "Da li čistite vikend parcele?",
        a: "Da, krčenje, odvoz zelenog otpada i uređenje okućnice su deo naših usluga.",
      },
    ],
  },
  {
    slug: "jagodina",
    name: "Jagodina",
    locative: "Jagodini",
    region: "Pomoravski okrug",
    nearby: ["Ćuprija", "Paraćin", "Svilajnac", "Despotovac", "Velika Plana"],
    seoTitle: "Seča stabala Jagodina – Ćuprija, Paraćin, Svilajnac, Despotovac",
    seoDescription:
      "Seča visokih i opasnih stabala u Jagodini, Ćupriji, Paraćinu, Svilajncu i Despotovcu. Uklanjanje stabala uz kuće, krovovi, čišćenje placeva. Besplatna procena – 063 731 4206.",
    h1: "Seča stabala u Jagodini, Ćupriji i Paraćinu",
    lead: "Pomoravlje je ravnica uz Veliku Moravu, bogata voćnjacima, njivama i naseljima sa velikim dvorištima. Stabla u Jagodini i okolini rastu brzo, a u tom kraju su česte oluje i letnji pljuskovi, koji lome grane i nakrive stabla.",
    sections: [
      {
        title: "Jagodina: gradska naselja i dvorišta",
        text: "U Jagodini su česta stabla pored zgrada i porodičnih kuća, koja zaklanjaju prozore i ugrožavaju krovove. Uklanjamo ih iz delova, uz odvoz otpada.",
      },
      {
        title: "Ćuprija i Paraćin: uz Moravu i Crnicu",
        text: "Stabla uz reke i kanale često imaju oštećen koren i trulež u deblu. Pre uklanjanja procenjujemo stanje, a stabla koja prete objektima uklanjamo bezbedno.",
      },
      {
        title: "Svilajnac i Despotovac: sela i šumovit kraj",
        text: "Oko Despotovca teren postaje brdovit i pošumljen. Radimo seču stabala na nepristupačnim parcelama, krčenje rastinja i uređenje seoskih placeva.",
      },
    ],
    problems: [
      "stabla uz zgrade koja zaklanjaju prozore",
      "topole i vrbe uz Moravu i Crnicu",
      "stabla posle letnjih nevremena",
      "zarasle parcele i voćnjaci u okolnim selima",
    ],
    featured: {
      serviceSlug: "seca-i-uklanjanje-visokih-stabala",
      title: "Stabla posle nevremena u Pomoravlju",
      text: "Posle jakih pljuskova i vetra pregledamo oštećena stabla i uklanjamo ona koja ugrožavaju kuće i vozila.",
    },
    faq: [
      {
        q: "Radite li u Ćupriji, Paraćinu i Svilajncu?",
        a: "Da, radimo u celom Pomoravskom okrugu.",
      },
      {
        q: "Da li dolazite u Despotovac?",
        a: "Da, radimo i u Despotovcu i u pošumljenim i brdskim selima oko njega.",
      },
      {
        q: "Da li mogu da pošaljem fotografije umesto da vi dolazite na procenu?",
        a: "Možete. Fotografije stabla i lokacije poslate na Viber ili WhatsApp često su dovoljne za okvirnu procenu.",
      },
    ],
  },
];

export function getCity(slug: string) {
  return CITIES.find((c) => c.slug === slug);
}
