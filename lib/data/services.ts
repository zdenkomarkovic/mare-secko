export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  icon: "tree" | "leaf" | "shield" | "home" | "drop" | "rope";
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  bullets: string[];
  h1: string;
  intro: string;
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  process: { title: string; text: string }[];
  whenNeeded: string[];
  faq: ServiceFaq[];
  keywords: string[];
  related: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "seca-i-uklanjanje-visokih-stabala",
    name: "Seča i uklanjanje visokih stabala",
    shortName: "Seča visokih stabala",
    icon: "tree",
    image: "/usluge/seca-visokih-stabala.jpg",
    imageAlt:
      "Penjač u opremi za rad na visini seče visoko stablo segmentnim spuštanjem",
    seoTitle: "Seča visokih i opasnih stabala – segmentno spuštanje",
    seoDescription:
      "Profesionalna seča visokih, opasnih i visokorizičnih stabala u celoj Srbiji. Segmentno spuštanje uz penjačku opremu, bezbedno uklanjanje, odvoz i čišćenje. Besplatna procena – 063 731 4206.",
    summary:
      "Bezbedna seča visokih i opasnih stabala segmentnim spuštanjem, uz odvoz drveta i potpuno čišćenje placa.",
    bullets: [
      "Seča visokih i opasnih stabala",
      "Bezbedno uklanjanje",
      "Segmentno spuštanje",
      "Odvoz i čišćenje",
    ],
    h1: "Seča i uklanjanje visokih i opasnih stabala",
    intro:
      "Visoko, nagnuto, trulo ili pored kuće i dalekovoda – takva stabla ne seku se sa zemlje i bez plana. Mare Secko seče visokorizična stabla tehnikom penjanja i segmentnog spuštanja, tako da stablo ne padne tamo gde ne sme: na krov, ogradu, vozilo, vod ili komšijsko dvorište.",
    sections: [
      {
        title: "Šta su visokorizična stabla i zašto ih ne treba seći „na brzinu“",
        paragraphs: [
          "Visokorizično stablo je ono čiji pad ili lom grana može da napravi štetu ili povredi ljude: stablo uz objekat, uz put ili električne vodove, trulo i šuplje stablo, stablo oštećeno olujom, nagnuto stablo ili ono sa velikom suvom krošnjom. Takva stabla često nije moguće oboriti klasičnim obaranjem jer za to nema prostora.",
          "Zato se koristi tehnika rada na visini: radnik se penje uz stablo u zaštitnoj opremi, krošnja se skida granu po granu, a deblo se seče u segmente koji se kontrolisano spuštaju užadima. Ništa ne pada slobodno, pa su šteta i rizik svedeni na minimum.",
        ],
      },
      {
        title: "Kako izgleda segmentno spuštanje",
        paragraphs: [
          "Segmentno spuštanje znači da se stablo uklanja u delovima, od vrha ka dnu. Svaki deo se veže, odseca i polako spušta pomoću užadi i kolotura, bez udara u tlo i okolinu. To je najbezbedniji način za stabla u dvorištima, uskim ulicama, između zgrada i iznad krovova.",
        ],
        list: [
          "procena stabla, okoline i pravca spuštanja pre početka rada",
          "obezbeđenje radne zone i zaštita okoline",
          "penjanje i pozicioniranje na stablu uz dvostruko osiguranje",
          "skidanje grana i vrha, zatim sečenje debla u segmente",
          "kontrolisano spuštanje delova do tla",
          "odvoz drveta i grana ili sečenje u ogrevna drva po dogovoru",
        ],
      },
      {
        title: "Šta je uključeno u uslugu",
        paragraphs: [
          "Posle seče ne ostavljamo nered. Grane i deblo se uklanjaju sa placa, a prostor se čisti. Ako želite, stablo možemo iseći u ogrevno drvo koje ostaje vama, a uklanjanje panja se dogovara posebno.",
          "Radimo na privatnim placevima, u dvorištima kuća i zgrada, kod firmi, na parkinzima, uz puteve i industrijske objekte, kao i na zapuštenim parcelama.",
        ],
      },
    ],
    process: [
      {
        title: "Pozovite nas",
        text: "Opišite stablo, lokaciju i problem. Možete da pošaljete i fotografije putem Vibera ili WhatsApp-a.",
      },
      {
        title: "Besplatna procena",
        text: "Procenjujemo složenost, rizik i potrebnu opremu, pa dobijate jasnu ponudu pre početka rada.",
      },
      {
        title: "Bezbedna seča",
        text: "Stablo uklanjamo segmentnim spuštanjem uz profesionalnu penjačku opremu i zaštitu.",
      },
      {
        title: "Odvoz i čišćenje",
        text: "Odnosimo granje i deblo ili ih sečemo u drva po vašoj želji. Plac ostaje čist.",
      },
    ],
    whenNeeded: [
      "stablo je nagnuto ili ima oštećeno korenje",
      "stablo je trulo, šuplje ili suvo",
      "grane prete da padnu na krov, ogradu ili automobil",
      "krošnja dodiruje električne vodove",
      "stablo je oštećeno nevremenom, olujom ili udarom groma",
      "stablo zaklanja svetlo, ugrožava temelje ili kanalizaciju",
      "potrebno je očistiti zemljište za gradnju",
    ],
    faq: [
      {
        q: "Možete li da isečete stablo koje je iznad kuće ili blizu vodova?",
        a: "Da. Upravo za takva stabla koristimo segmentno spuštanje: stablo se skida u delovima i spušta kontrolisano, bez slobodnog pada. Za stabla u neposrednoj blizini električnih vodova potrebno je prethodno dogovoriti situaciju sa nadležnom elektrodistribucijom, a mi vas rado posavetujemo kako.",
      },
      {
        q: "Da li mi je potrebna dozvola za seču stabla?",
        a: "Zavisi od lokacije i vrste stabla. Za stabla na privatnom placu najčešće nije potrebno ništa posebno, dok za stabla na javnim površinama, zaštićena stabla i u pojedinim opštinama važe posebna pravila i potrebna je saglasnost nadležne službe. Pre rada vam rado pomognemo da proverite šta se traži u vašoj opštini.",
      },
      {
        q: "Šta se dešava sa drvetom posle seče?",
        a: "Drvo možemo da odvezemo ili da ga isečemo na ogrevna drva i ostavimo vama. Sve dogovaramo unapred, a plac ostavljamo čist.",
      },
      {
        q: "Koliko košta seča stabla?",
        a: "Cena zavisi od visine, prečnika i stanja stabla, pristupa, okoline i potrebe za odvozom. Zato pre ponude radimo besplatnu procenu – pozovite 063 731 4206 ili pošaljite fotografije.",
      },
      {
        q: "Radite li i van velikih gradova?",
        a: "Da, radimo na teritoriji cele Srbije – i u gradovima, i u selima, i na teže dostupnim lokacijama.",
      },
    ],
    keywords: [
      "seča stabala",
      "seča visokih stabala",
      "seča opasnih stabala",
      "uklanjanje stabala",
      "segmentno spuštanje",
      "seča visokorizičnih stabala",
      "orezivanje krošnji",
    ],
    related: ["uklanjanje-rastinja", "sve-vrste-visinskih-radova"],
  },
  {
    slug: "uklanjanje-rastinja",
    name: "Uklanjanje rastinja",
    shortName: "Uklanjanje rastinja",
    icon: "leaf",
    image: "/usluge/uklanjanje-rastinja.jpg",
    imageAlt:
      "Radnici motornim kosama i testerama uklanjaju šiblje i rastinje sa zapuštenog placa",
    seoTitle: "Uklanjanje rastinja, šiblja i čišćenje placeva",
    seoDescription:
      "Krčenje šiblja i rastinja, čišćenje zapuštenih placeva, uklanjanje panjeva i odvoz zelenog otpada. Brzo i temeljno, na teritoriji cele Srbije. Besplatna procena: 063 731 4206.",
    summary:
      "Krčenje šiblja, čišćenje zapuštenih placeva, uklanjanje panjeva i odvoz zelenog otpada.",
    bullets: [
      "Krčenje šiblja i rastinja",
      "Čišćenje placeva",
      "Uklanjanje panjeva",
      "Odvoz zelenog otpada",
    ],
    h1: "Uklanjanje rastinja i čišćenje zapuštenih placeva",
    intro:
      "Zapušten plac pun šiblja, korova, žbunja i mladih samoniklih stabala brzo postaje problem: smanjuje vrednost nekretnine, otežava gradnju i povećava rizik od požara. Mare Secko krči i čisti placeve, voćnjake, ograde, kanale i okućnice, i odnosi sav zeleni otpad.",
    sections: [
      {
        title: "Gde sve čistimo i krčimo rastinje",
        paragraphs: [
          "Radimo na privatnim placevima i okućnicama, zapuštenim parcelama pre gradnje, vikendicama, voćnjacima i vinogradima, uz ograde i dvorišne zidove, uz puteve i kanale, kao i na placevima firmi i objekata.",
        ],
        list: [
          "krčenje šiblja, trnja, korova i divljeg rastinja",
          "uklanjanje samoniklog drveća i žbunja",
          "košenje visoke trave i čišćenje zarasle površine",
          "uklanjanje panjeva i korenja",
          "priprema placa za gradnju, ogradu ili zasad",
          "odvoz zelenog otpada",
        ],
      },
      {
        title: "Zašto je važno redovno održavanje placa",
        paragraphs: [
          "Zapušteno zemljište je nezgodno za prodaju i gradnju, ali i rizično: suva trava i šiblje lako se zapale tokom leta, a gusto rastinje uz zidove i ogradu oštećuje fasade, temelje i žičane ograde. Redovno uklanjanje rastinja dugoročno je jeftinije od potpunog krčenja posle nekoliko godina zapuštenosti.",
        ],
      },
      {
        title: "Odvoz zelenog otpada",
        paragraphs: [
          "Posle krčenja ostaje velika količina grana, trave i drvene mase. Mi je utovaramo i odvozimo, tako da ne morate da brinete o odlaganju. Plac ostavljamo čist i spreman za dalje radove.",
        ],
      },
    ],
    process: [
      {
        title: "Procena placa",
        text: "Pogledamo teren (uživo ili na fotografijama) i procenimo površinu i gustinu rastinja.",
      },
      {
        title: "Ponuda",
        text: "Dobijate jasnu ponudu i okvirni rok, bez skrivenih troškova.",
      },
      {
        title: "Krčenje i čišćenje",
        text: "Ekipa sa motornim kosama, testerama i alatom uklanja rastinje i sređuje teren.",
      },
      {
        title: "Odvoz",
        text: "Odvozimo zeleni otpad i ostavljamo uredan plac.",
      },
    ],
    whenNeeded: [
      "plac je godinama bio zapušten",
      "pripremate teren za gradnju ili ogradu",
      "korov i šiblje prodiru na susedne parcele ili put",
      "prodajete ili nasleđujete zemljište",
      "želite da smanjite rizik od požara suve vegetacije",
    ],
    faq: [
      {
        q: "Da li uklanjate i panjeve?",
        a: "Da, panjevi i korenje mogu da se uklone u okviru krčenja, ili da se po dogovoru ostave – zavisno od svrhe placa.",
      },
      {
        q: "Da li odvozite posečeno rastinje?",
        a: "Da. Odvoz zelenog otpada je deo usluge, tako da plac ostaje potpuno čist.",
      },
      {
        q: "Koliko traje čišćenje placa?",
        a: "Zavisi od površine i gustine rastinja – manji plac može biti gotov za jedan dan, a veće zapuštene parcele traju duže. Tačan rok dajemo posle procene.",
      },
    ],
    keywords: [
      "uklanjanje rastinja",
      "krčenje šiblja",
      "čišćenje placeva",
      "košenje trave",
      "uklanjanje panjeva",
      "odvoz zelenog otpada",
    ],
    related: ["seca-i-uklanjanje-visokih-stabala", "sve-vrste-visinskih-radova"],
  },
  {
    slug: "antikorozivna-zastita-metalnih-povrsina",
    name: "Antikorozivna zaštita metalnih površina",
    shortName: "Antikorozivna zaštita",
    icon: "shield",
    image: "/usluge/antikorozivna-zastita.jpg",
    imageAlt:
      "Radnik u sigurnosnom pojasu nanosi antikorozivni premaz na metalnu konstrukciju na visini",
    seoTitle: "Antikorozivna zaštita metala – uklanjanje rđe i farbanje konstrukcija",
    seoDescription:
      "Antikorozivna zaštita metalnih konstrukcija, ograda, hala i stubova: čišćenje i priprema površine, antikorozivni premaz, zaštita od rđe. Radimo i na visini, cela Srbija.",
    summary:
      "Čišćenje i priprema površina, nanošenje antikorozivnog premaza i zaštita od rđe – duži vek metala.",
    bullets: [
      "Čišćenje i priprema površine",
      "Nanošenje antikorozivnog premaza",
      "Zaštita od rđe i korozije",
      "Produženje veka trajanja",
    ],
    h1: "Antikorozivna zaštita metalnih površina i konstrukcija",
    intro:
      "Rđa ne staje sama od sebe – ona tiho slabi metal dok konstrukcija ne postane nesigurna ili skupa za sanaciju. Antikorozivnom zaštitom zaustavljamo koroziju i produžavamo vek metalnim konstrukcijama, ogradama, stubovima, halama i svim metalnim površinama, uključujući i one na visini.",
    sections: [
      {
        title: "Šta zaštićujemo",
        paragraphs: [
          "Radimo na metalnim površinama svih dimenzija, od dvorišne ograde do čelične konstrukcije na visini kojoj se pristupa užadima ili skelom.",
        ],
        list: [
          "čelične konstrukcije i nosači",
          "metalne ograde, kapije i rešetke",
          "stubovi, rasvetna tela i tornjevi",
          "krovne konstrukcije i hale",
          "oluci, dimnjaci i metalni elementi na fasadi",
          "rezervoari, silosi i industrijski objekti",
        ],
      },
      {
        title: "Kako izgleda kvalitetna zaštita od korozije",
        paragraphs: [
          "Trajnost zaštite zavisi pre svega od pripreme površine. Zato se prvo uklanjaju rđa i stara, ljuspava boja mehaničkim čišćenjem, a tek zatim se nanose temeljni antikorozivni sloj i završna boja. Samo farbanje preko rđe daje kratkotrajan rezultat – rđa nastavlja da radi ispod boje.",
        ],
        list: [
          "mehaničko čišćenje rđe, kamenca i stare boje",
          "odmašćivanje i priprema površine",
          "nanošenje antikorozivnog temeljnog premaza",
          "završni zaštitni sloj u željenoj nijansi",
          "kontrola prekrivenosti spojeva, šavova i ivica",
        ],
      },
      {
        title: "Prednost rada na visini",
        paragraphs: [
          "Pošto smo opremljeni za rad na visini, ne treba vam skela za svaku konstrukciju. Pristup užadima omogućava zaštitu stubova, fasadnih elemenata, krovnih nosača i teško dostupnih delova brzo i bez velikih troškova postavljanja skele.",
        ],
      },
    ],
    process: [
      {
        title: "Pregled konstrukcije",
        text: "Procenjujemo stepen korozije, površinu i način pristupa.",
      },
      {
        title: "Priprema površine",
        text: "Uklanjamo rđu i staru boju do zdrave podloge.",
      },
      {
        title: "Antikorozivni premaz",
        text: "Nanosimo temeljnu zaštitu i završni sloj prema vrsti metala i uslovima.",
      },
      {
        title: "Završna kontrola",
        text: "Proveravamo prekrivenost i uredno završavamo radove.",
      },
    ],
    whenNeeded: [
      "na metalu se pojavila rđa ili se boja ljušti",
      "konstrukcija je izložena kiši, vlazi ili industrijskim uslovima",
      "ograda ili kapija godinama nije farbana",
      "želite da produžite vek čeličnoj konstrukciji",
      "pre prodaje ili adaptacije objekta",
    ],
    faq: [
      {
        q: "Da li je dovoljno samo prefarbati rđu?",
        a: "Ne. Ako se rđa ne ukloni, nastavlja da se širi ispod nove boje i boja brzo pukne. Pravilna zaštita podrazumeva čišćenje i antikorozivni temelj.",
      },
      {
        q: "Možete li da zaštitite metal na velikoj visini?",
        a: "Da, radimo na visini uz penjačku opremu, pa pristup nije problem ni kod stubova, krovnih nosača ili spoljnih elemenata na fasadi.",
      },
      {
        q: "Koliko dugo traje antikorozivna zaštita?",
        a: "Zavisi od kvaliteta pripreme, vrste premaza i uslova (vlaga, industrijsko okruženje). Pravilno urađena zaštita značajno produžava vek metala i smanjuje troškove sanacije.",
      },
    ],
    keywords: [
      "antikorozivna zaštita",
      "uklanjanje rđe",
      "farbanje metalne konstrukcije",
      "farbanje ograde",
      "zaštita metala od korozije",
    ],
    related: ["sve-vrste-visinskih-radova", "radovi-na-krovovima"],
  },
  {
    slug: "radovi-na-krovovima",
    name: "Radovi na krovovima",
    shortName: "Radovi na krovovima",
    icon: "home",
    image: "/usluge/radovi-na-krovu.jpg",
    imageAlt:
      "Majstor u sigurnosnoj opremi izvodi radove na crepu krovne konstrukcije",
    seoTitle: "Radovi na krovovima – popravka krova, zamena crepa, opšivi",
    seoDescription:
      "Popravka krova, zamena crepa, postavljanje opšiva i svi krovopokrivački radovi. Siguran rad na visini, cela Srbija. Besplatna procena – 063 731 4206.",
    summary:
      "Popravke krova, zamena crepa, postavljanje opšiva i svi krovopokrivački radovi.",
    bullets: [
      "Popravke krova",
      "Zamena crepa",
      "Postavljanje opšiva",
      "Svi krovopokrivački radovi",
    ],
    h1: "Radovi na krovovima – popravka, zamena crepa i opšivi",
    intro:
      "Krov je najizloženiji deo kuće, a ono što se ne primeti na vreme najskuplje je. Pokvaren crep, loš opšiv ili zapušen oluk prave vlagu, buđ i curenje na tavanu. Mare Secko obavlja krovopokrivačke radove brzo i bezbedno, uz profesionalnu opremu za rad na visini.",
    sections: [
      {
        title: "Krovopokrivački radovi koje radimo",
        paragraphs: [
          "Od sitnih popravki posle nevremena do zamene dela ili celog pokrivača – obim posla prilagođavamo stanju krova.",
        ],
        list: [
          "popravka krovova i otklanjanje curenja",
          "zamena polomljenog i dotrajalog crepa",
          "postavljanje i zamena opšiva oko dimnjaka, prozora i zidova",
          "pregled krovne konstrukcije i hidroizolacije",
          "čišćenje i popravka oluka",
          "postavljanje snegobrana, ventilacionih kapa i dodataka",
        ],
      },
      {
        title: "Znaci da je vreme za intervenciju na krovu",
        paragraphs: [
          "Mnogi problemi na krovu vidljivi su sa zemlje ili se otkrivaju na tavanu: mrlje od vlage, miris buđi, pomereni ili polomljeni crepovi, mahovina, oštećeni limovi i opšivi. Što se ranije reaguje, intervencija je manja i jeftinija.",
        ],
        list: [
          "vlaga ili curenje na tavanu i plafonu",
          "polomljen, pomeren ili nedostajući crep",
          "oštećeni opšivi oko dimnjaka i prozora",
          "mahovina, lišajevi i nagomilana prljavština",
          "posledice oluje, grada ili jakog vetra",
        ],
      },
      {
        title: "Bezbednost pre svega",
        paragraphs: [
          "Rad na krovu je opasan i za neiskusne i za iskusne. Zato koristimo sigurnosne pojaseve, užad i zaštitnu opremu i radimo po strogim procedurama rada na visini. Time štitimo i radnike i vašu imovinu ispod.",
        ],
      },
    ],
    process: [
      {
        title: "Pregled krova",
        text: "Utvrđujemo uzrok problema, stanje pokrivača i obim potrebnih radova.",
      },
      {
        title: "Ponuda i dogovor",
        text: "Dobijate jasnu ponudu i rok izvođenja.",
      },
      {
        title: "Izvođenje radova",
        text: "Popravka ili zamena izvode se uz opremu za rad na visini.",
      },
      {
        title: "Čišćenje",
        text: "Odnosimo šut i stari crep i ostavljamo uredno dvorište.",
      },
    ],
    whenNeeded: [
      "krov prokišnjava ili se pojavila vlaga na tavanu",
      "crep je polomljen posle oluje ili grada",
      "opšivi oko dimnjaka i prozora propuštaju vodu",
      "želite zamenu dotrajalog pokrivača",
      "pre zime ili kišne sezone, preventivno",
    ],
    faq: [
      {
        q: "Da li radite i sitne popravke krova?",
        a: "Da. Radimo i sitne popravke (zamena nekoliko crepova, popravka opšiva), kao i veće radove i zamenu većih delova krova.",
      },
      {
        q: "Koliko traje zamena crepa?",
        a: "Zavisi od veličine krova i obima radova. Manje intervencije traju nekoliko sati ili jedan dan, a veći radovi više dana – tačan rok dajemo posle pregleda.",
      },
      {
        q: "Da li je potrebna skela?",
        a: "U mnogim slučajevima nije, jer radimo uz opremu za rad na visini. Za veće radove predlažemo najekonomičnije rešenje.",
      },
    ],
    keywords: [
      "popravka krova",
      "zamena crepa",
      "opšivi",
      "krovopokrivački radovi",
      "radovi na krovu",
    ],
    related: ["pranje-crepova", "sve-vrste-visinskih-radova"],
  },
  {
    slug: "pranje-crepova",
    name: "Pranje crepova",
    shortName: "Pranje crepova",
    icon: "drop",
    image: "/usluge/pranje-crepa.jpg",
    imageAlt:
      "Pranje krovnog crepa mlazom vode pod pritiskom koji uklanja mahovinu i prljavštinu",
    seoTitle: "Pranje crepova pod pritiskom – uklanjanje mahovine sa krova",
    seoDescription:
      "Pranje crepova i krovova pod pritiskom: uklanjanje mahovine, lišajeva i prljavštine, dubinsko čišćenje i duži vek krova. Cela Srbija – besplatna procena 063 731 4206.",
    summary:
      "Pranje crepa pod pritiskom, uklanjanje mahovine i dubinsko čišćenje koje produžava vek krova.",
    bullets: [
      "Pranje crepa",
      "Uklanjanje mahovine",
      "Dubinsko čišćenje",
      "Produžava vek krova",
    ],
    h1: "Pranje crepova i čišćenje krova od mahovine",
    intro:
      "Mahovina, lišajevi, alge i crna patina s godinama ne kvare samo izgled krova. One zadržavaju vlagu, ubrzavaju propadanje crepa i mogu da zapuše oluke. Pranje crepa pod pritiskom vraća krovu boju i produžava mu vek, uz mnogo manju cenu nego zamena pokrivača.",
    sections: [
      {
        title: "Zašto je pranje crepa važno",
        paragraphs: [
          "Mahovina upija i zadržava vodu, a zimi se ta voda smrzava i širi, pa crep puca i krune se. Prljavština i alge dodatno ubrzavaju starenje crepa i oluka. Redovno čišćenje usporava propadanje i čuva izgled kuće.",
        ],
        list: [
          "uklanja mahovinu, lišajeve i alge",
          "vraća originalnu boju crepa",
          "smanjuje upijanje vlage i rizik od pucanja",
          "olakšava pregled stanja pokrivača",
          "povećava vrednost i izgled objekta",
        ],
      },
      {
        title: "Kako se pere crep",
        paragraphs: [
          "Krov se pere mlazom vode pod pritiskom, prilagođenim vrsti crepa da ne bi došlo do oštećenja. Mahovina i naslage se uklanjaju, a nakon pranja mogu se naneti zaštitna sredstva protiv ponovnog rasta mahovine.",
        ],
        list: [
          "pregled stanja crepa i oluka pre početka",
          "uklanjanje mahovine i grubih naslaga",
          "pranje pod pritiskom celog krova",
          "čišćenje oluka i odvoda",
          "po želji: zaštitni premaz protiv mahovine",
        ],
      },
      {
        title: "Pranje i popravka u jednom izlasku",
        paragraphs: [
          "Dok je krov čist, najlakše se uočavaju polomljeni crepovi i loši opšivi. Ako želite, odmah rešavamo i sitne popravke, pa ne plaćate dva odvojena izlaska na teren.",
        ],
      },
    ],
    process: [
      {
        title: "Pregled krova",
        text: "Procenjujemo vrstu i stanje crepa, nagib i dostupnost.",
      },
      {
        title: "Priprema",
        text: "Obezbeđujemo radnu zonu i zaštitu okoline.",
      },
      {
        title: "Pranje pod pritiskom",
        text: "Uklanjamo mahovinu, alge i prljavštinu uz oprez prema crepu.",
      },
      {
        title: "Završna obrada",
        text: "Čistimo oluke i po želji nanosimo zaštitu od ponovnog rasta.",
      },
    ],
    whenNeeded: [
      "krov je pozelenio ili pocrneo od mahovine i algi",
      "boja crepa je izbledela i prljava",
      "oluci su zapušeni lišćem i prljavštinom",
      "krov se priprema za prodaju ili farbanje",
      "želite da produžite vek postojećem crepu",
    ],
    faq: [
      {
        q: "Da li pranje pod pritiskom oštećuje crep?",
        a: "Pri pravilnoj tehnici i podešenom pritisku ne. Pritisak prilagođavamo vrsti crepa, a prethodno proveravamo njegovo stanje.",
      },
      {
        q: "Koliko često treba prati krov?",
        a: "Zavisi od vlažnosti i okoline (hladovina, drveće). Kao orijentir – na svakih nekoliko godina ili kada se pojavi vidljiva mahovina.",
      },
      {
        q: "Možete li i da zaštitite crep od ponovnog rasta mahovine?",
        a: "Da, po želji nanosimo zaštitno sredstvo koje usporava ponovni rast mahovine i algi.",
      },
    ],
    keywords: [
      "pranje crepa",
      "pranje krova",
      "uklanjanje mahovine sa krova",
      "čišćenje krova",
      "pranje crepova pod pritiskom",
    ],
    related: ["radovi-na-krovovima", "sve-vrste-visinskih-radova"],
  },
  {
    slug: "sve-vrste-visinskih-radova",
    name: "Sve vrste visinskih radova",
    shortName: "Visinski radovi",
    icon: "rope",
    image: "/usluge/visinski-radovi.jpg",
    imageAlt: "Industrijski penjač na užadima radi na fasadi zgrade na visini",
    seoTitle: "Visinski radovi – industrijsko penjanje i teško dostupna mesta",
    seoDescription:
      "Sve vrste visinskih radova: industrijsko penjanje, radovi na fasadama, tornjevima, dimnjacima i teško dostupnim mestima. Sigurno i profesionalno, cela Srbija.",
    summary:
      "Rad na visini i u teško dostupnim mestima – sigurno i profesionalno, bez skela i dizalica.",
    bullets: [
      "Rad na visini",
      "Pristup i rad u teško dostupnim mestima",
      "Sigurno i profesionalno",
    ],
    h1: "Visinski radovi – industrijsko penjanje i rad na teško dostupnim mestima",
    intro:
      "Kada je do mesta rada teško doći, skele su skupe, a dizalice neprimenjive, rešenje je rad na užadima. Industrijsko penjanje omogućava da se brzo i bezbedno obavi posao na fasadama, stubovima, dimnjacima, tornjevima i svuda gde je visina prepreka.",
    sections: [
      {
        title: "Šta su visinski radovi",
        paragraphs: [
          "Visinski radovi su svi poslovi koji se obavljaju na visini ili na mestima do kojih je teško doći, uz upotrebu opreme za zaštitu od pada. Rad se izvodi uz dvostruko osiguranje, a radnici su obučeni za rad na užadima i konstrukcijama.",
        ],
      },
      {
        title: "Za šta se koriste",
        paragraphs: [
          "Uz penjačku opremu rešavamo širok spektar poslova koji bi inače zahtevali skelu ili autokorpu.",
        ],
        list: [
          "radovi na fasadama – čišćenje, farbanje, popravke",
          "čišćenje i popravka oluka i dimnjaka",
          "zaštita i farbanje metalnih konstrukcija i stubova",
          "uklanjanje stabala i grana pored objekata",
          "montaža i demontaža opreme i oglasa na visini",
          "pregled i otklanjanje oštećenja na visokim objektima",
          "pristup teško dostupnim mestima i krovovima",
        ],
      },
      {
        title: "Prednosti rada na užadima",
        paragraphs: [
          "Rad na užadima je brz, fleksibilan i ekonomičan: nema postavljanja skele ni angažovanja teške mehanizacije, pa je cena niža, a radovi se izvode i na mestima gde mehanizacija ne može da priđe. Pritom se poštuju stroge procedure bezbednosti rada na visini.",
        ],
        list: [
          "bez skele i autokorpe – ušteda vremena i novca",
          "pristup tamo gde mehanizacija ne može",
          "minimalno ometanje okoline i stanara",
          "brza organizacija i izvođenje",
        ],
      },
    ],
    process: [
      {
        title: "Upit",
        text: "Opišite posao i lokaciju – pozovite ili pošaljite fotografije.",
      },
      {
        title: "Procena rizika",
        text: "Procenjujemo način pristupa, tačke vezivanja i potrebnu opremu.",
      },
      {
        title: "Izvođenje",
        text: "Radimo uz dvostruko osiguranje i sigurnosne procedure.",
      },
      {
        title: "Završetak",
        text: "Uklanjamo opremu, čistimo lokaciju i predajemo posao.",
      },
    ],
    whenNeeded: [
      "postavljanje skele je preskupo ili nemoguće",
      "potreban je rad na fasadi, stubu ili tornju",
      "mesto rada je teško dostupno",
      "treba brza intervencija na visini",
      "potrebna je zaštita ili popravka na visokoj konstrukciji",
    ],
    faq: [
      {
        q: "Da li je rad na užadima bezbedan?",
        a: "Da, uz propisanu opremu, dvostruko osiguranje i obučene radnike. Bezbednost nam je prvi prioritet.",
      },
      {
        q: "Šta ako ne znam tačno koji mi je posao potreban?",
        a: "Pozovite nas i opišite problem ili pošaljite fotografije. Besplatno procenjujemo i predlažemo najbolje rešenje.",
      },
      {
        q: "Da li radite i van gradova?",
        a: "Da, radimo na teritoriji cele Srbije.",
      },
    ],
    keywords: [
      "visinski radovi",
      "industrijsko penjanje",
      "alpinistički radovi",
      "radovi na fasadi",
      "rad na visini",
      "radovi na užadima",
    ],
    related: [
      "seca-i-uklanjanje-visokih-stabala",
      "antikorozivna-zastita-metalnih-povrsina",
    ],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
