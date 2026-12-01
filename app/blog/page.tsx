import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { POSTS } from "@/lib/data/posts";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = buildMetadata({
  title: "Saveti – seča stabala, krovovi, antikorozivna zaštita",
  description:
    "Saveti stručnjaka za seču opasnih stabala, pranje crepa, antikorozivnu zaštitu metala i visinske radove. Saznajte kada i kako da reagujete.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main>
      <section className="grain border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <Breadcrumbs items={[{ name: "Saveti", href: "/blog" }]} />
          <h1 className="mt-6 max-w-4xl text-5xl font-bold sm:text-7xl">
            Saveti i <span className="text-lime">vodiči</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute">
            Praktični saveti o seči stabala, održavanju krova, zaštiti metala i
            radu na visini – od ljudi koji se time bave svaki dan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {POSTS.map((p) => (
            <article
              key={p.slug}
              className="group flex flex-col overflow-hidden border border-line bg-panel transition-colors hover:border-lime"
            >
              <Link href={`/blog/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs uppercase tracking-widest text-mute">
                  <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readMinutes} min čitanja
                </p>
                <h2 className="mt-3 text-2xl">
                  <Link href={`/blog/${p.slug}`} className="group-hover:text-lime">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mute">{p.description}</p>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-5 font-display text-lg uppercase tracking-wide text-lime"
                >
                  Pročitaj →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
