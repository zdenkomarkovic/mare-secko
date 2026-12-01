import { NextResponse } from "next/server";
import { z } from "zod";

// POST /api/kontakt – šalje upit na mejl preko Mailjet-a.
// Potrebne env varijable: MAILJET_API_KEY, MAILJET_SECRET_KEY,
// SITE_MAIL_SENDER, SITE_MAIL_RECEIVER

export const runtime = "nodejs";

const schema = z.object({
  name: z.string({ required_error: "Unesite ime" }).trim().min(2, "Unesite ime").max(100),
  phone: z
    .string({ required_error: "Unesite broj telefona" })
    .trim()
    .regex(/^[+]?[\d\s\-().\/]{6,20}$/, "Unesite ispravan broj telefona"),
  email: z.string().trim().email().max(150).optional().or(z.literal("")),
  service: z.string().trim().max(120).optional(),
  city: z.string().trim().max(100).optional(),
  message: z
    .string({ required_error: "Opišite posao" })
    .trim()
    .min(5, "Opišite posao")
    .max(2000),
  // honeypot – botovi popunjavaju
  website: z.string().max(200).optional(),
});

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Neispravan zahtev." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Neispravni podaci." },
      { status: 400 },
    );
  }
  const d = parsed.data;

  // Bot – tiho prihvatimo da ne daje signal
  if (d.website) return NextResponse.json({ ok: true });

  const apiKey = process.env.MAILJET_API_KEY;
  const secret = process.env.MAILJET_SECRET_KEY;
  const sender = process.env.SITE_MAIL_SENDER?.trim();
  const receiver = process.env.SITE_MAIL_RECEIVER?.trim();

  const emailOk = (v?: string) => !!v && z.string().email().safeParse(v).success;
  if (!apiKey || !secret || !emailOk(sender) || !emailOk(receiver)) {
    console.error("[kontakt] Mail nije podešen (proveri env promenljive).");
    return NextResponse.json(
      { ok: false, error: "Slanje trenutno nije dostupno. Pozovite 063 731 4206." },
      { status: 500 },
    );
  }

  const rows: [string, string | undefined][] = [
    ["Ime", d.name],
    ["Telefon", d.phone],
    ["Email", d.email || undefined],
    ["Usluga", d.service],
    ["Mesto", d.city],
    ["Poruka", d.message],
  ];
  const html = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v!).replace(/\n/g, "<br>")}</p>`)
    .join("");
  const text = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  try {
    const res = await fetch("https://api.mailjet.com/v3.1/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + Buffer.from(`${apiKey}:${secret}`).toString("base64"),
      },
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: sender, Name: "Mare Secko sajt" },
            To: [{ Email: receiver }],
            ...(d.email ? { ReplyTo: { Email: d.email, Name: d.name } } : {}),
            Subject: `Novi upit sa sajta – ${d.name}`,
            TextPart: text,
            HTMLPart: html,
          },
        ],
      }),
    });
    if (!res.ok) {
      console.error("[kontakt] Mailjet greška:", res.status);
      return NextResponse.json(
        { ok: false, error: "Slanje nije uspelo. Pozovite 063 731 4206." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[kontakt] Mailjet izuzetak:", e);
    return NextResponse.json(
      { ok: false, error: "Slanje nije uspelo. Pozovite 063 731 4206." },
      { status: 502 },
    );
  }
}
