import { buildMetadata } from "@/lib/metadata";
import { BUSINESS, SITE_NAME, SITE_URL } from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/sections/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { BUSINESS_ID } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Kontakt Beograd – besplatna procena, pozovite 063 731 4206",
  description:
    "Kontaktirajte Mare Secko za besplatnu procenu seče stabala i visinskih radova. Pozovite 063 731 4206 ili pošaljite upit. Sedište u Beogradu, radimo u celoj Srbiji.",
  path: "/kontakt",
});

export default function ContactPage() {
  return (
    <main>
      <section className="grain border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <Breadcrumbs items={[{ name: "Kontakt", href: "/kontakt" }]} />
          <h1 className="mt-6 max-w-4xl text-5xl font-bold sm:text-7xl">
            Pozovi odmah – <span className="text-lime">besplatna procena</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute">
            Pozovite nas ili pošaljite upit. Opišite posao i, ako možete,
            priložite fotografije preko Vibera ili WhatsApp-a – brzo vam
            javljamo procenu i ponudu.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="group block border-2 border-lime bg-panel p-6 transition-colors hover:bg-lime hover:text-black"
          >
            <p className="flex items-center gap-2 text-sm uppercase tracking-widest text-lime group-hover:text-black">
              <Icon name="phone" className="h-4 w-4" />
              Pozovite nas
            </p>
            <p className="mt-2 font-display text-5xl font-bold">{BUSINESS.phoneDisplay}</p>
          </a>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={`viber://chat?number=%2B${BUSINESS.phoneWa}`}
              className="btn btn-ghost"
            >
              <Icon name="viber" className="h-5 w-5" />
              Viber
            </a>
            <a
              href={`https://wa.me/${BUSINESS.phoneWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              WhatsApp
            </a>
          </div>

          <ul className="grid gap-4 border border-line bg-panel p-6 text-sm">
            <li className="flex gap-3">
              <Icon name="pin" className="h-5 w-5 shrink-0 text-lime" />
              <span>
                <strong className="block text-bone">Područje rada</strong>
                <span className="text-mute">Sedište u Beogradu, radimo u celoj Srbiji – dolazimo na vašu adresu</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="check" className="h-5 w-5 shrink-0 text-lime" />
              <span>
                <strong className="block text-bone">Besplatna procena</strong>
                <span className="text-mute">Uživo ili na osnovu fotografija, bez obaveze</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="shield" className="h-5 w-5 shrink-0 text-lime" />
              <span>
                <strong className="block text-bone">Bezbedno i profesionalno</strong>
                <span className="text-mute">Profesionalna oprema i iskusni radnici</span>
              </span>
            </li>
          </ul>
        </div>

        <div className="border border-line bg-panel p-6 sm:p-8">
          <h2 className="mb-6 text-3xl font-bold">Pošaljite upit</h2>
          <ContactForm />
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Kontakt – ${SITE_NAME}`,
          url: `${SITE_URL}/kontakt`,
          about: { "@id": BUSINESS_ID },
        }}
      />
    </main>
  );
}
