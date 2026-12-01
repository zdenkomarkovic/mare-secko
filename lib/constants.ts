// Globalne konstante sajta

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const SITE_NAME = "Mare Secko";

export const SITE_TAGLINE = "Seča visokorizičnih stabala i visinski radovi";

export const SITE_DESCRIPTION =
  "Mare Secko iz Beograda – profesionalna seča visokorizičnih stabala, uklanjanje rastinja, antikorozivna zaštita metala, radovi na krovovima, pranje crepa i svi visinski radovi u Beogradu i na teritoriji cele Srbije. Besplatna procena: 063 731 4206.";

export const BUSINESS = {
  name: "Mare Secko",
  phoneDisplay: "063 731 4206",
  phoneTel: "+381637314206",
  phoneWa: "381637314206",
  area: "Beograd i cela Srbija",
  baseCity: "Beograd",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Početna" },
  { href: "/usluge", label: "Usluge" },
  { href: "/podrucje-rada", label: "Područje rada" },
  { href: "/o-nama", label: "O nama" },
  { href: "/blog", label: "Saveti" },
  { href: "/kontakt", label: "Kontakt" },
] as const;
