import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/constants";
import { CITIES, cityPath, getCity } from "@/lib/data/cities";
import { SERVICES, getService } from "@/lib/data/services";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ grad: string }> };

export function generateStaticParams() {
  return CITIES.map((c) => ({ grad: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { grad } = await params;
  const c = getCity(grad);
  if (!c) return {};
  return buildMetadata({
    title: c.seoTitle,
    description: c.seoDescription,
    path: cityPath(c.slug),
  });
}

export default async function CityPage({ params }: Props) {
  const { grad } = await params;
  const c = getCity(grad);
  if (!c) notFound();

  const featured = getService(c.featured.serviceSlug);
  const others = CITIES.filter((x) => x.slug !== c.slug);

  return (
    <main>
      <section className="grain border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <Breadcrumbs
            items={[
              { name: "Područje rada", href: "/podrucje-rada" },
              { name: c.name, href: cityPath(c.slug) },
            ]}
          />
          <h1 className="mt-6 max-w-5xl text-4xl font-bold sm:text-6xl">{c.h1}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute">{c.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-lime text-2xl">
              <Icon name="phone" className="h-6 w-6" />
              {BUSINESS.phoneDisplay}
            </a>
            <Link href="/kontakt" className="btn btn-ghost">
              Besplatna procena
            </Link>
          </div>
        </div>
      </section>

      {/* LOKALNI SADRŽAJ */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_340px]">
        <div className="prose-mare">
          {c.sections.map((s) => (
            <section key={s.title} className="mb-10">
              <h2 className="text-3xl font-bold text-bone sm:text-4xl">{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}

          <section className="mb-10">
            <h2 className="text-3xl font-bold text-bone sm:text-4xl">
              Šta najčešće radimo u {c.locative}
            </h2>
            <ul>
              {c.problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-bone sm:text-4xl">
              Okolna mesta u kojima radimo
            </h2>
            <p>
              Pored samog grada ({c.region}), dolazimo i u okolna mesta:{" "}
              {c.nearby.join(", ")}.
            </p>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="border-2 border-lime bg-panel p-6">
            <p className="font-display text-2xl uppercase leading-tight">
              {c.name}: <span className="text-lime">besplatna procena</span>
            </p>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-4 flex items-center gap-3 font-display text-4xl font-bold text-lime"
            >
              <Icon name="phone" className="h-8 w-8" />
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-3 text-sm text-mute">
              Pošaljite fotografije stabla na Viber ili WhatsApp i javljamo okvirnu procenu.
            </p>
          </div>
        </aside>
      </section>

      {/* ISTAKNUTA USLUGA */}
      {featured && (
        <section className="border-y border-line bg-coal">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[320px_1fr]">
            <div className="relative aspect-[4/5] overflow-hidden border border-line">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-display uppercase tracking-widest text-lime">
                U fokusu – {c.name}
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{c.featured.title}</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-mute">{c.featured.text}</p>
              <Link
                href={`/usluge/${featured.slug}`}
                className="mt-6 inline-flex font-display text-lg uppercase tracking-wide text-lime"
              >
                Detalji usluge: {featured.name} →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* SVE USLUGE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold sm:text-5xl">Sve naše usluge u {c.locative}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/usluge/${s.slug}`}
              className="group flex gap-4 border border-line bg-panel p-4 transition-colors hover:border-lime"
            >
              <div className="relative h-28 w-24 shrink-0 overflow-hidden">
                <Image src={s.image} alt={s.imageAlt} fill sizes="100px" className="object-cover" />
              </div>
              <div>
                <h3 className="text-xl group-hover:text-lime">{s.shortName}</h3>
                <p className="mt-2 text-sm text-mute">{s.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <h2 className="mb-8 text-3xl font-bold sm:text-4xl">Česta pitanja – {c.name}</h2>
        <Faq items={c.faq} />
      </section>

      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="text-2xl font-bold">Radimo i u drugim gradovima</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((x) => (
              <li key={x.slug}>
                <Link
                  href={cityPath(x.slug)}
                  className="inline-block border border-line px-3 py-1.5 text-sm text-mute transition-colors hover:border-lime hover:text-lime"
                >
                  Seča stabala {x.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={`Potrebna ekipa u ${c.locative}?`}
        text="Pozovite i dogovorite besplatnu procenu. Dolazimo brzo i radimo sigurno."
      />
      <JsonLd
        data={serviceSchema({
          name: `Seča stabala i visinski radovi – ${c.name}`,
          description: c.seoDescription,
          path: cityPath(c.slug),
          areaName: c.name,
        })}
      />
      <JsonLd data={faqSchema(c.faq)} />
    </main>
  );
}
