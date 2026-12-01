import { Icon } from "./Icon";

export interface FaqItem {
  q: string;
  a: string;
}

/** FAQ bez JS-a (details/summary) – tekst je uvek u HTML-u, dobro za SEO */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex items-center justify-between gap-6 py-5 text-left">
            <h3 className="!font-sans !normal-case !text-lg !font-semibold !leading-snug text-bone group-hover:text-lime">
              {item.q}
            </h3>
            <Icon
              name="plus"
              className="faq-plus h-6 w-6 shrink-0 text-lime transition-transform"
            />
          </summary>
          <p className="pb-6 pr-10 leading-relaxed text-mute">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
