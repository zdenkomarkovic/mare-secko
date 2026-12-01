import { BUSINESS } from "@/lib/constants";
import { Icon } from "./Icon";

/** Fiksno dugme za poziv na mobilnim uređajima */
export function StickyCall() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-px border-t border-lime/40 bg-ink lg:hidden">
      <a
        href={`tel:${BUSINESS.phoneTel}`}
        className="flex items-center justify-center gap-2 bg-lime py-3.5 font-display text-xl font-bold uppercase tracking-wide text-black"
      >
        <Icon name="phone" className="h-5 w-5" />
        Pozovi odmah · {BUSINESS.phoneDisplay}
      </a>
      <a
        href={`https://wa.me/${BUSINESS.phoneWa}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pošalji poruku na WhatsApp"
        className="grid w-16 place-items-center bg-coal text-lime"
      >
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
    </div>
  );
}
