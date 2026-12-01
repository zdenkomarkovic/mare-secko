import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { CITIES, cityPath } from "@/lib/data/cities";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: "Područje rada – seča stabala i visinski radovi u celoj Srbiji",
  description:
    "Mare Secko radi na teritoriji cele Srbije: Beograd, Novi Sad, Niš, Kragujevac, Subotica, Čačak i mnogi drugi gradovi i sela. Pozovite za besplatnu procenu.",
  path: "/podrucje-rada",
});

export default function AreasPage() {
  return (
    <main>
      <section className="grain border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <Breadcrumbs items={[{ name: "Područje rada", href: "/podrucje-rada" }]} />
          <h1 className="mt-6 max-w-4xl text-5xl font-bold sm:text-7xl">
            Radimo na teritoriji <span className="text-lime">cele Srbije</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute">
            Bez obzira na to gde se nalazite – u velikom gradu, prigradskom
            naselju ili selu – dolazimo na vašu adresu sa kompletnom opremom za
            seču stabala i rad na visini. Izaberite svoj grad.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CITIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={cityPath(c.slug)}
                className="group flex h-full flex-col justify-between border border-line bg-panel p-5 transition-colors hover:border-lime"
              >
                <div>
                  <Icon name="pin" className="h-6 w-6 text-lime" />
                  <h2 className="mt-3 text-2xl group-hover:text-lime">{c.name}</h2>
                  <p className="mt-1 text-sm text-mute">{c.region}</p>
                </div>
                <p className="mt-4 flex items-center gap-2 font-display uppercase text-lime">
                  Pogledaj
                  <Icon name="arrow" className="h-4 w-4" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-3xl leading-relaxed text-mute">
          Vašeg mesta nema na spisku? Nema veze – radimo u celoj Srbiji. Pozovite
          nas i dogovorićemo izlazak na vašu lokaciju.
        </p>
      </section>
      <CtaBand />
    </main>
  );
}
