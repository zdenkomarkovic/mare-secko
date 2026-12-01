import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { BUSINESS, SITE_NAME, SITE_URL } from "@/lib/constants";
import { POSTS, getPost } from "@/lib/data/posts";
import { getService } from "@/lib/data/services";
import { formatDate } from "@/lib/utils";
import { BUSINESS_ID } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return buildMetadata({
    title: p.title,
    description: p.description,
    path: `/blog/${p.slug}`,
    image: `${SITE_URL}${p.image}`,
    type: "article",
    publishedTime: p.date,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const service = getService(p.serviceSlug);
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <main>
      <section className="grain border-b border-line">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
          <Breadcrumbs
            items={[
              { name: "Saveti", href: "/blog" },
              { name: p.title, href: `/blog/${p.slug}` },
            ]}
          />
          <h1 className="mt-6 text-4xl font-bold sm:text-6xl">{p.title}</h1>
          <p className="mt-4 text-sm uppercase tracking-widest text-mute">
            <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readMinutes} min čitanja
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="relative aspect-[16/9] overflow-hidden border border-line">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            priority
            sizes="(min-width:1024px) 900px, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="prose-mare mt-10">
          <p className="!mt-0 text-xl !leading-relaxed !text-bone">{p.intro}</p>
          {p.sections.map((s) => (
            <section key={s.title} className="mt-12">
              <h2 className="text-3xl font-bold text-bone sm:text-4xl">{s.title}</h2>
              {s.paragraphs.map((t) => (
                <p key={t.slice(0, 40)}>{t}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {service && (
          <aside className="mt-14 border-2 border-lime bg-panel p-6 sm:p-8">
            <p className="font-display text-2xl uppercase">
              Treba vam stručna pomoć?
            </p>
            <p className="mt-2 text-mute">
              Pogledajte uslugu{" "}
              <Link href={`/usluge/${service.slug}`} className="text-lime underline">
                {service.name}
              </Link>{" "}
              ili pozovite za besplatnu procenu.
            </p>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="btn btn-lime mt-5 text-2xl"
            >
              <Icon name="phone" className="h-6 w-6" />
              {BUSINESS.phoneDisplay}
            </a>
          </aside>
        )}
      </article>

      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold">Pročitajte još</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/blog/${o.slug}`}
                  className="block h-full border border-line bg-panel p-5 transition-colors hover:border-lime"
                >
                  <h3 className="text-xl">{o.title}</h3>
                  <p className="mt-2 text-sm text-mute">{o.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.description,
          image: `${SITE_URL}${p.image}`,
          datePublished: p.date,
          dateModified: p.date,
          inLanguage: "sr-Latn-RS",
          mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@id": BUSINESS_ID },
        }}
      />
    </main>
  );
}
