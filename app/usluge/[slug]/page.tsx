import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { BUSINESS, SITE_URL } from "@/lib/constants";
import { SERVICES, getService } from "@/lib/data/services";
import { CITIES, cityPath } from "@/lib/data/cities";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    ...buildMetadata({
      title: s.seoTitle,
      description: s.seoDescription,
      path: `/usluge/${s.slug}`,
      image: `${SITE_URL}${s.image}`,
    }),
    keywords: s.keywords,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = s.related
    .map((r) => getService(r))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <Image
          src={s.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Usluge", href: "/usluge" },
                { name: s.shortName, href: `/usluge/${s.slug}` },
              ]}
            />
            <h1 className="mt-6 text-4xl font-bold sm:text-6xl">{s.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/85">
              {s.intro}
            </p>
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
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden border-2 border-lime shadow-[8px_8px_0_0_#7ed32133] lg:max-w-none">
            <Image
              src={s.image}
              alt={s.imageAlt}
              fill
              sizes="(min-width:1024px) 35vw, 80vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SADRŽAJ */}
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_340px]">
        <article className="prose-mare min-w-0">
          {s.sections.map((sec) => (
            <section key={sec.title} className="mb-12">
              <h2 className="text-3xl font-bold text-bone sm:text-4xl">{sec.title}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {sec.list && (
                <ul>
                  {sec.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mb-12" aria-labelledby="kada-h">
            <h2 id="kada-h" className="text-3xl font-bold text-bone sm:text-4xl">
              Kada vam je ova usluga potrebna
            </h2>
            <ul>
              {s.whenNeeded.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </section>

          <section className="mb-12" aria-labelledby="proces-h">
            <h2 id="proces-h" className="text-3xl font-bold text-bone sm:text-4xl">
              Kako izgleda saradnja
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {s.process.map((p, i) => (
                <li
                  key={p.title}
                  className="!pl-5 border border-line bg-panel p-5 before:hidden"
                >
                  <span className="font-display text-4xl font-bold text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-xl text-bone">{p.title}</h3>
                  <p className="!mt-2 text-sm">{p.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="faq-h" className="mb-12">
            <h2 id="faq-h" className="mb-6 text-3xl font-bold text-bone sm:text-4xl">
              Česta pitanja
            </h2>
            <Faq items={s.faq} />
          </section>
        </article>

        {/* SIDEBAR */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="border-2 border-lime bg-panel p-6">
            <p className="font-display text-2xl uppercase leading-tight">
              Pozovi odmah – <span className="text-lime">besplatna procena</span>
            </p>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-4 flex items-center gap-3 font-display text-4xl font-bold text-lime"
            >
              <Icon name="phone" className="h-8 w-8" />
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-3 text-sm text-mute">
              Radimo na teritoriji cele Srbije. Fotografije možete poslati na
              Viber ili WhatsApp.
            </p>
            <Link href="/kontakt" className="btn btn-lime mt-5 w-full">
              Pošalji upit
            </Link>
          </div>

          <div className="border border-line bg-panel p-6">
            <h2 className="text-xl">Šta je uključeno</h2>
            <ul className="mt-4 grid gap-2 text-sm">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-line bg-panel p-6">
            <h2 className="text-xl">Ostale usluge</h2>
            <ul className="mt-4 grid gap-2 text-sm">
              {SERVICES.filter((x) => x.slug !== s.slug).map((x) => (
                <li key={x.slug}>
                  <Link
                    href={`/usluge/${x.slug}`}
                    className="text-mute transition-colors hover:text-lime"
                  >
                    {x.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* POVEZANE + GRADOVI */}
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          {related.length > 0 && (
            <>
              <h2 className="text-3xl font-bold sm:text-4xl">Povezane usluge</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/usluge/${r.slug}`}
                    className="group flex gap-4 border border-line bg-panel p-4 transition-colors hover:border-lime"
                  >
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden">
                      <Image
                        src={r.image}
                        alt={r.imageAlt}
                        fill
                        sizes="100px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl group-hover:text-lime">{r.name}</h3>
                      <p className="mt-2 text-sm text-mute">{r.summary}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}

          <h2 className="mt-16 text-2xl font-bold sm:text-3xl">
            {s.shortName} – gde sve radimo
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={cityPath(c.slug)}
                  className="inline-block border border-line px-3 py-1.5 text-sm text-mute transition-colors hover:border-lime hover:text-lime"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={serviceSchema({
          name: s.name,
          description: s.seoDescription,
          path: `/usluge/${s.slug}`,
          image: s.image,
        })}
      />
      <JsonLd data={faqSchema(s.faq)} />
    </main>
  );
}
