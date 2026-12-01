"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/data/services";
import { Icon } from "@/components/ui/Icon";

type Status = "idle" | "sending" | "ok" | "error";

const field =
  "w-full border border-line bg-coal px-4 py-3 text-bone placeholder:text-mute/60 focus:border-lime focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (json.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
        setError(json.error ?? "Došlo je do greške.");
      }
    } catch {
      setStatus("error");
      setError("Nema veze sa serverom. Pozovite 063 731 4206.");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="border-2 border-lime bg-panel p-8 text-center">
        <Icon name="check" className="mx-auto h-12 w-12 text-lime" />
        <p className="mt-4 font-display text-3xl uppercase">Upit je poslat!</p>
        <p className="mt-2 text-mute">
          Javljamo vam se u najkraćem roku. Za hitne slučajeve pozovite 063 731 4206.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Ime i prezime *
          <input name="name" required minLength={2} autoComplete="name" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Telefon *
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="06x xxx xxxx"
            className={field}
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Email (opciono)
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Mesto / grad
          <input name="city" autoComplete="address-level2" className={field} />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Usluga
        <select name="service" className={field} defaultValue="">
          <option value="">Izaberite uslugu</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Drugo">Drugo</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Opis posla *
        <textarea
          name="message"
          required
          minLength={5}
          rows={5}
          placeholder="Npr. visoka bor pored kuće, potrebna seča i odvoz…"
          className={field}
        />
      </label>
      {/* honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="border border-ember bg-ember/10 p-3 text-sm text-ember">
          {error}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn btn-lime text-xl disabled:opacity-60">
        {status === "sending" ? "Šaljem…" : "Pošalji upit"}
      </button>
      <p className="text-xs text-mute">
        Slanjem upita pristajete da vas kontaktiramo u vezi sa poslom. Podatke ne delimo sa trećim licima.
      </p>
    </form>
  );
}
