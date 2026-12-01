import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/data/services";
import { Icon } from "./Icon";

export function ServiceCard({
  service,
  priority = false,
}: {
  service: Service;
  priority?: boolean;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden border border-line bg-panel transition-colors hover:border-lime">
      <Link
        href={`/usluge/${service.slug}`}
        className="relative block aspect-[4/5] overflow-hidden sm:aspect-[4/4.2]"
        aria-label={service.name}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority={priority}
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <span className="absolute left-4 top-4 grid h-14 w-14 place-items-center rounded-full bg-lime text-black shadow-lg">
          <Icon name={service.icon} className="h-7 w-7" />
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl text-bone">
          <Link
            href={`/usluge/${service.slug}`}
            className="transition-colors group-hover:text-lime"
          >
            {service.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          {service.summary}
        </p>
        <ul className="mt-4 grid gap-1.5 text-sm text-bone/90">
          {service.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              {b}
            </li>
          ))}
        </ul>
        <Link
          href={`/usluge/${service.slug}`}
          className="mt-6 inline-flex items-center gap-2 pt-1 font-display text-lg uppercase tracking-wide text-lime"
        >
          Saznaj više
          <Icon
            name="arrow"
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
