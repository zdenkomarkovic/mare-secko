import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/constants";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon, type IconName } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: "O nama – profesionalna ekipa za visinske radove",
  description:
    "Upoznajte Mare Secko: specijalizovana ekipa za seču visokorizičnih stabala i sve vrste visinskih radova u celoj Srbiji. Bezbedno, pouzdano, kvalitetno.",
  path: "/o-nama",
});

const VALUES: { icon: IconName; t: string; d: string }[] = [
  { icon: "shield", t: "Bezbednost", d: "Rad na visini radimo uz profesionalnu opremu, dvostruko osiguranje i jasne procedure." },
  { icon: "check", t: "Pouzdanost", d: "Dogovor je dogovor – dolazimo na vreme i radimo ono što smo obećali." },
  { icon: "thumb", t: "Kvalitet", d: "Radimo brzo, čisto i temeljno, bez prečica." },
  { icon: "leaf", t: "Čistoća", d: "Odvozimo otpad i ostavljamo prostor uredan, kao da nas nije ni bilo." },
  { icon: "wallet", t: "Fer cena", d: "Jasna ponuda unapred i povoljna cena za vrhunski kvalitet usluge." },
];

export default function AboutPage() {
  return (
    <main>
      <section className="grain border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <Breadcrumbs items={[{ name: "O nama", href: "/o-nama" }]} />
          <h1 className="mt-6 max-w-4xl text-5xl font-bold sm:text-7xl">
            Mi smo <span className="text-lime">Mare Secko</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute">
            Specijalizovana ekipa iz Beograda za seču visokorizičnih stabala i sve
            vrste visinskih radova, koja radi na teritoriji cele Srbije. Sečemo, čistimo, uređujemo – više od očekivanog.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="prose-mare">
          <h2 className="text-4xl font-bold sm:text-5xl">Radimo tamo gde drugi staju</h2>
          <p>
            Naš posao počinje tamo gde klasična seča ne dolazi u obzir: stabla
            iznad kuća, u uskim dvorištima, pored dalekovoda i na terenima do
            kojih mehanizacija ne može da priđe. Penjemo se, osiguravamo i
            kontrolisano spuštamo svaki deo – bez slobodnog pada i bez rizika
            po okolinu.
          </p>
          <p>
            Osim seče stabala, radimo uklanjanje rastinja i čišćenje placeva,
            antikorozivnu zaštitu metalnih površina, radove na krovovima,
            pranje crepova i sve vrste visinskih radova. Sve to na jednom
            mestu, jednim pozivom, na teritoriji cele Srbije.
          </p>
          <p>
            Naš moto je jasan: profesionalno, sigurno, na visini – više od
            ostalih.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-lime text-xl">
              <Icon name="phone" />
              {BUSINESS.phoneDisplay}
            </a>
            <Link href="/usluge" className="btn btn-ghost">
              Naše usluge
            </Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border-2 border-lime lg:max-w-none">
          <Image
            src="/usluge/visinski-radovi.jpg"
            alt="Industrijski penjač na užadima radi na fasadi zgrade"
            fill
            sizes="(min-width:1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="border-y border-line bg-coal">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-4xl font-bold sm:text-5xl">Naše vrednosti</h2>
          <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v) => (
              <li key={v.t} className="bg-coal p-6">
                <Icon name={v.icon} className="h-9 w-9 text-lime" />
                <h3 className="mt-4 text-2xl">{v.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
