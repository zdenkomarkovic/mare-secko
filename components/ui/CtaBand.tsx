import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { Icon } from "./Icon";

export function CtaBand({
  title = "Pozovi odmah – besplatna procena!",
  text = "Opišite posao ili pošaljite fotografije. Odgovaramo brzo i dajemo jasnu ponudu bez obaveze.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-lime text-black"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-4xl font-bold sm:text-5xl">
            {title}
          </h2>
          <p className="mt-3 text-lg font-medium text-black/80">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="btn bg-black !text-lime text-2xl hover:!bg-ink"
          >
            <Icon name="phone" className="h-6 w-6" />
            {BUSINESS.phoneDisplay}
          </a>
          <Link
            href="/kontakt"
            className="btn btn-ghost !text-black !shadow-[inset_0_0_0_2px_#000] hover:!bg-black hover:!text-lime"
          >
            Pošalji upit
          </Link>
        </div>
      </div>
    </section>
  );
}
