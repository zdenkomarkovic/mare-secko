import Link from "next/link";
import { BUSINESS, NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { SERVICES } from "@/lib/data/services";
import { CITIES, cityPath } from "@/lib/data/cities";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-coal pb-20 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-bold uppercase leading-none">
            <span className="text-lime">Mare</span> Secko
          </p>
          <p className="mt-4 text-sm leading-relaxed text-mute">
            Seča visokorizičnih stabala i svi visinski radovi na jednom mestu.
            Profesionalno, sigurno, na visini – na teritoriji cele Srbije.
          </p>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="mt-6 inline-flex items-center gap-3 font-display text-3xl font-bold text-lime"
          >
            <Icon name="phone" className="h-7 w-7" />
            {BUSINESS.phoneDisplay}
          </a>
          <p className="mt-2 flex items-center gap-2 text-sm text-mute">
            <Icon name="pin" className="h-4 w-4 text-lime" />
            Radimo na teritoriji cele Srbije
          </p>
        </div>

        <nav aria-label="Usluge u podnožju">
          <h2 className="text-xl text-bone">Usluge</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/usluge/${s.slug}`}
                  className="text-mute transition-colors hover:text-lime"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Područje rada u podnožju">
          <h2 className="text-xl text-bone">Područje rada</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {CITIES.slice(0, 12).map((c) => (
              <li key={c.slug}>
                <Link
                  href={cityPath(c.slug)}
                  className="text-mute transition-colors hover:text-lime"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Navigacija u podnožju">
          <h2 className="text-xl text-bone">Stranice</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-mute transition-colors hover:text-lime"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-mute sm:px-6 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Sva prava zadržana.
          </p>
          <p>
            Izrada sajta{" "}
            <a
              href="https://manikamwebsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lime hover:underline"
            >
              Manikam Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
