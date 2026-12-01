import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { BUSINESS, SITE_DESCRIPTION } from "@/lib/constants";
import { SERVICES } from "@/lib/data/services";
import { CITIES, cityPath } from "@/lib/data/cities";
import { HOME_FAQ } from "@/lib/data/faq";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = buildMetadata({
  title: "Seča visokih stabala i visinski radovi – cela Srbija",
  description: SITE_DESCRIPTION,
  path: "/",
});

const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Bezbedno", text: "Profesionalna oprema i iskusni radnici" },
  { icon: "check", title: "Pouzdano", text: "Dogovor je dogovor, uvek na vreme" },
  { icon: "thumb", title: "Kvalitetno", text: "Radimo brzo, čisto i temeljno" },
  { icon: "leaf", title: "Čisto", text: "Odvoz otpada i potpuno čišćenje" },
  { icon: "wallet", title: "Povoljno", text: "Fer cena za vrhunski kvalitet usluge" },
];

const STEPS = [
  { t: "Pozovite ili pošaljite fotografije", d: "Opišite posao na telefon ili pošaljite slike na Viber/WhatsApp." },
  { t: "Besplatna procena i ponuda", d: "Procenjujemo posao, rizik i opremu i dajemo jasnu cenu unapred." },
  { t: "Sigurno izvođenje radova", d: "Ekipa dolazi na dogovoreni termin sa kompletnom opremom za rad na visini." },
  { t: "Odvoz i čišćenje", d: "Odnosimo otpad i ostavljamo uredan prostor – bez posla za vas." },
];

export default function HomePage() {
  return (
    <main>
      {/* ───────── HERO ───────── */}
      <section className="grain relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-16">
          <div>
            <p className="inline-flex items-center gap-2 border border-lime/40 bg-lime/10 px-3 py-1.5 font-display text-sm uppercase tracking-widest text-lime">
              <Icon name="pin" className="h-4 w-4" />
              Radimo na teritoriji cele Srbije
            </p>
            <h1 className="mt-6 text-[3.4rem] font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
              <span className="text-lime">Mare</span>
              <br />
              Secko
            </h1>
            <p className="mt-4 font-display text-xl uppercase tracking-wide text-bone sm:text-2xl">
              Seča visokorizičnih stabala <span className="text-ember">&amp;</span>{" "}
              visinski radovi
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
              Sečemo, čistimo, uređujemo – više od očekivanog. Bezbedno uklanjamo
              visoka i opasna stabla segmentnim spuštanjem, čistimo placeve, štitimo
              metal i radimo sve vrste radova na visini.
            </p>
            <p className="mt-5 font-display text-xl uppercase leading-tight">
              Profesionalno. <span className="text-lime">Sigurno.</span> Na visini.{" "}
              <span className="text-ember">Više od ostalih.</span>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-lime text-2xl">
                <Icon name="phone" className="h-6 w-6" />
                {BUSINESS.phoneDisplay}
              </a>
              <Link href="/usluge" className="btn btn-ghost">
                Pogledaj usluge
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-mute">
              <Icon name="check" className="h-4 w-4 text-lime" />
              Pozovi odmah – besplatna procena
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden border-2 border-lime shadow-[10px_10px_0_0_#7ed32133]">
              <Image
                src="/usluge/seca-drveca.jpg"
                alt="Penjač u zaštitnoj opremi seče visoko stablo motornom testerom, piljevina leti u vazduhu"
                fill
                priority
                sizes="(min-width:1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-2xl uppercase leading-tight">
                Visoko? <span className="text-lime">Nema predaje.</span>
              </p>
            </div>
            <div className="absolute -bottom-6 -right-2 hidden w-36 overflow-hidden border-2 border-ink sm:block lg:-right-6 lg:w-40">
              <Image
                src="/usluge/radovi-na-krovu.jpg"
                alt="Radovi na krovu uz sigurnosnu opremu"
                width={400}
                height={533}
                sizes="180px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TRUST ───────── */}
      <section aria-label="Zašto Mare Secko" className="border-b border-line bg-coal">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-5">
          {TRUST.map((t) => (
            <li key={t.title} className="flex gap-3 bg-coal p-5">
              <Icon name={t.icon} className="mt-1 h-8 w-8 shrink-0 text-lime" />
              <div>
                <p className="font-display text-xl uppercase leading-none">{t.title}</p>
                <p className="mt-1.5 text-sm leading-snug text-mute">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── USLUGE ───────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="usluge-h">
        <div className="max-w-3xl">
          <p className="font-display uppercase tracking-widest text-lime">Naše usluge</p>
          <h2 id="usluge-h" className="mt-2 text-4xl font-bold sm:text-6xl">
            Sve vrste visinskih radova <span className="brush">na jednom mestu</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-mute">
            Od seče visokorizičnih stabala do pranja crepova i antikorozivne zaštite
            metala – jedna ekipa, jedan poziv, kompletno rešenje. Izaberite uslugu
            za više detalja.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} service={s} priority={i < 3} />
          ))}
        </div>
      </section>

      {/* ───────── O NAMA / SEO TEKST ───────── */}
      <section className="border-y border-line bg-coal" aria-labelledby="zasto-h">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div className="relative aspect-[4/5] max-w-md overflow-hidden border border-line lg:max-w-none">
            <Image
              src="/usluge/seca-visokih-stabala.jpg"
              alt="Penjač uklanja visoko stablo uz kontrolisano spuštanje delova debla"
              fill
              sizes="(min-width:1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="prose-mare">
            <p className="not-prose font-display uppercase tracking-widest text-lime">
              Zašto Mare Secko
            </p>
            <h2 id="zasto-h" className="mt-2 text-4xl font-bold sm:text-5xl">
              Visoko ne mora da znači rizično
            </h2>
            <p>
              Kada je stablo previsoko, preblizu kuće ili dalekovoda, a plac nema
              dovoljno prostora za klasično obaranje, rešenje je penjanje i
              segmentno spuštanje. Mare Secko je specijalizovan za bezbednu seču
              visokorizičnih stabala i sve radove koji se obavljaju na visini.
            </p>
            <p>
              Radimo sa profesionalnom opremom i iskusnim ljudima, jasno
              dogovaramo cenu i rok, a posle posla ostavljamo čist prostor.
              Pokrivamo celu Srbiju, od velikih gradova do sela i teže dostupnih
              lokacija.
            </p>
            <ul>
              <li>seča visokih, nagnutih, suvih i opasnih stabala</li>
              <li>rad uz užad – bez skele i autokorpe tamo gde nisu potrebne</li>
              <li>odvoz drveta, granja i zelenog otpada</li>
              <li>besplatna procena i jasna ponuda unapred</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/o-nama" className="btn btn-ghost">
                Više o nama
              </Link>
              <Link href="/kontakt" className="btn btn-lime">
                Zatraži ponudu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── KAKO RADIMO ───────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="kako-h">
        <p className="font-display uppercase tracking-widest text-lime">Kako radimo</p>
        <h2 id="kako-h" className="mt-2 max-w-3xl text-4xl font-bold sm:text-5xl">
          Od poziva do čistog placa u <span className="brush">4 koraka</span>
        </h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative border border-line bg-panel p-6">
              <span className="font-display text-6xl font-bold leading-none text-lime/90">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── PODRUČJE RADA ───────── */}
      <section className="border-y border-line bg-coal" aria-labelledby="podrucje-h">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-display uppercase tracking-widest text-lime">Područje rada</p>
              <h2 id="podrucje-h" className="mt-2 text-4xl font-bold sm:text-5xl">
                Radimo na teritoriji cele Srbije
              </h2>
              <p className="mt-5 leading-relaxed text-mute">
                Dolazimo na vašu adresu – bez obzira da li ste u Beogradu, Novom
                Sadu, Nišu ili u najudaljenijem selu. Pogledajte gradove u kojima
                najčešće radimo.
              </p>
            </div>
            <Link href="/podrucje-rada" className="btn btn-ghost self-start">
              Sva područja
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-3">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={cityPath(c.slug)}
                  className="inline-block border border-line bg-panel px-4 py-2 font-display text-lg uppercase tracking-wide transition-colors hover:border-lime hover:text-lime"
                >
                  Seča stabala {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6" aria-labelledby="faq-h">
        <p className="font-display uppercase tracking-widest text-lime">Česta pitanja</p>
        <h2 id="faq-h" className="mt-2 text-4xl font-bold sm:text-5xl">
          Odgovori na ono što nas najčešće pitate
        </h2>
        <div className="mt-10">
          <Faq items={HOME_FAQ} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqSchema(HOME_FAQ)} />
    </main>
  );
}
