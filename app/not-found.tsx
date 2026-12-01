import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Stranica nije pronađena",
  noIndex: true,
});

export default function NotFoundPage() {
  return (
    <main className="grain mx-auto grid min-h-[60vh] max-w-3xl place-content-center px-4 py-24 text-center">
      <p className="font-display text-9xl font-bold text-lime">404</p>
      <h1 className="mt-2 text-4xl font-bold">Ova grana je odsečena</h1>
      <p className="mt-4 text-mute">
        Stranica koju tražite ne postoji ili je premeštena.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-lime">Na početnu</Link>
        <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-ghost">{BUSINESS.phoneDisplay}</a>
      </div>
    </main>
  );
}
