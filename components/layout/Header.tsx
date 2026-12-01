"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BUSINESS, NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20">
        <Link
          href="/"
          className="flex items-baseline gap-2 font-display text-2xl font-bold uppercase leading-none tracking-wide"
          aria-label={`${SITE_NAME} – početna`}
        >
          <span className="text-lime">Mare</span>
          <span className="text-bone">Secko</span>
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    "px-3 py-2 font-display text-lg uppercase tracking-wide transition-colors hover:text-lime",
                    isActive(l.href) ? "text-lime" : "text-bone",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="btn btn-lime hidden !py-2.5 sm:inline-flex"
          >
            <Icon name="phone" />
            {BUSINESS.phoneDisplay}
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-line text-bone lg:hidden"
            aria-label={open ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-ink lg:hidden"
        >
          <nav aria-label="Mobilna navigacija" className="px-4 py-6">
            <ul className="grid gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={cn(
                      "block border-b border-line py-4 font-display text-3xl uppercase",
                      isActive(l.href) ? "text-lime" : "text-bone",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="btn btn-lime mt-8 w-full text-2xl"
            >
              <Icon name="phone" className="h-6 w-6" />
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-4 text-center text-sm text-mute">
              Besplatna procena · Radimo na teritoriji cele Srbije
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
