import { Needle } from "@/components/ui/Wordmark";

const words = [
  "Body Piercing",
  "Microdermal Implants",
  "Titanium Jewellery",
  "Small Tattoos",
  "Natural Dreadlocks",
  "Synthetic Dreadlocks",
  "Extensions",
  "Restyling",
];

/** Slow scrolling ribbon of services. Duplicated once so the loop is seamless. */
export function Marquee({ tone = "bronze" }: { tone?: "bronze" | "dark" }) {
  const bronze = tone === "bronze";
  return (
    <div
      className={`overflow-hidden border-y py-5 ${bronze ? "border-bronze-400 bg-bronze-300 text-ink-950" : "border-bone-100/10 bg-ink-950 text-bone-100"}`}
      aria-hidden
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {words.map((w) => (
              <li key={w} className="flex items-center gap-8 pr-8 font-display text-2xl font-medium whitespace-nowrap italic sm:text-3xl">
                {w}
                <Needle className={`h-2 w-10 ${bronze ? "text-ink-950/60" : "text-bronze-300"}`} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
