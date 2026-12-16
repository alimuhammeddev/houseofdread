import { UserRound } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Placeholder team grid. No names, roles or credentials are shown until the clinic
 * confirms them — replace the placeholder cards with real profiles later.
 */
export async function TeamPlaceholder() {
  const { dict } = await getDictionary();
  const t = dict.about.team;

  return (
    <section aria-labelledby="team-title" className="bg-lavender-50 py-24 lg:py-32">
      <div className="container-lux">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} align="center" id="team-title" />
        <ul className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal as="li" key={i} delay={i * 0.1} className={i === 1 ? "sm:mt-12" : ""}>
              <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-t-full border border-dashed border-lavender-300 bg-linear-to-b from-ivory to-lavender-100">
                <UserRound className="size-16 text-lavender-300" strokeWidth={0.8} aria-hidden />
              </div>
              <p className="mt-5 text-center font-serif text-2xl text-plum-900">{t.placeholder}</p>
              <p className="text-center text-xs tracking-[0.2em] text-plum-500 uppercase">{t.placeholderNote}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
