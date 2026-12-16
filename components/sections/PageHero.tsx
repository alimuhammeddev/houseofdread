import { Reveal } from "@/components/ui/Reveal";

/** Editorial header used at the top of inner pages. */
export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="grain relative overflow-hidden pt-36 pb-16 lg:pt-48 lg:pb-24">
      <div className="container-lux">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.02em]">{title}</h1>
          {text && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-plum-600 sm:text-xl">{text}</p>}
        </Reveal>
        <div aria-hidden className="mt-14 h-px w-full origin-left bg-linear-to-r from-plum-900/20 via-lavender-300 to-transparent" />
      </div>
    </section>
  );
}
