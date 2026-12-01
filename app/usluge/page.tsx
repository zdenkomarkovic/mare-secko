import { buildMetadata } from "@/lib/metadata";
import { SERVICES } from "@/lib/data/services";
import { SITE_URL } from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = buildMetadata({
  title: "Usluge – seča stabala, visinski radovi, krovovi, pranje crepa",
  description:
    "Sve usluge Mare Secko: seča visokih stabala, uklanjanje rastinja, antikorozivna zaštita metala, radovi na krovovima, pranje crepova i visinski radovi. Cela Srbija.",
  path: "/usluge",
});

export default function ServicesPage() {
  return (
    <main>
      <section className="grain border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <Breadcrumbs items={[{ name: "Usluge", href: "/usluge" }]} />
          <h1 className="mt-6 max-w-4xl text-5xl font-bold sm:text-7xl">
            Naše <span className="text-lime">usluge</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute">
            Seča visokorizičnih stabala, uklanjanje rastinja, antikorozivna
            zaštita metalnih površina, radovi na krovovima, pranje crepova i sve
            vrste visinskih radova – profesionalno, bezbedno i na teritoriji
            cele Srbije.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} service={s} priority={i < 3} />
          ))}
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: `${SITE_URL}/usluge/${s.slug}`,
          })),
        }}
      />
    </main>
  );
}
