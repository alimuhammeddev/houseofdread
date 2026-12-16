import { piercingPrices, jewelleryChanges, type PriceGroup } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

function Group({ group, index }: { group: PriceGroup; index: number }) {
  return (
    <Reveal as="section" delay={(index % 2) * 0.08} className="break-inside-avoid rounded-3xl border border-ink-900/12 bg-bone-50 p-7 sm:p-9">
      <header className="flex items-baseline justify-between gap-4 border-b border-ink-900/12 pb-5">
        <h2 className="font-display text-3xl font-semibold text-ink-950">
          {group.title}
          {group.subtitle && <span className="ml-2 font-normal text-clay-500 italic">· {group.subtitle}</span>}
        </h2>
        <span className="font-mono text-[0.64rem] tracking-[0.24em] text-ink-700/50 uppercase">{group.rows.length} items</span>
      </header>
      <dl>
        {group.rows.map((r) => (
          <div key={r.item} className="group flex items-baseline gap-3 border-b border-dashed border-ink-900/10 py-3.5 last:border-0">
            <dt className="text-ink-800 transition-colors group-hover:text-ink-950">
              {r.item}
              {r.note && <sup className="ml-0.5 text-clay-500">{r.note}</sup>}
            </dt>
            <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-ink-900/20" />
            <dd className="font-display text-lg whitespace-nowrap text-ink-950">{r.price}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/** The full piercing price list, transcribed from the studio's original graphic. */
export function PiercingPriceTables() {
  return (
    <div>
      <div className="gap-6 md:columns-2 [&>*]:mb-6">
        {piercingPrices.map((g, i) => (
          <Group key={`${g.title}-${g.subtitle ?? ""}`} group={g} index={i} />
        ))}
      </div>
      <Reveal className="mt-2 flex flex-col gap-4 rounded-3xl bg-ink-950 p-7 text-bone-100 sm:flex-row sm:items-center sm:justify-between sm:p-9">
        <h2 className="font-mono text-[0.68rem] tracking-[0.24em] text-bronze-300 uppercase">Jewellery changes</h2>
        <dl className="flex flex-wrap gap-x-10 gap-y-3">
          {jewelleryChanges.map((r) => (
            <div key={r.item} className="flex items-baseline gap-3">
              <dt className="text-bone-200/80">{r.item}</dt>
              <dd className="font-display text-2xl text-bronze-300">{r.price}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
