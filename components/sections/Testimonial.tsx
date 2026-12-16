import { testimonial } from "@/lib/content";
import { byId } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

/** The studio's published client review, presented on its own — no invented ratings. */
export function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-bronze-200 py-24 text-ink-950 sm:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal className="relative mx-auto w-56 sm:w-64 lg:mx-0 lg:w-full lg:max-w-xs">
          <Photo image={byId("piercing-18")} sizes="(min-width: 1024px) 22vw, 60vw" className="aspect-[3/4] rounded-[999px_999px_1rem_1rem]" />
          <p className="mt-4 text-center font-mono text-[0.62rem] tracking-[0.22em] text-ink-700/70 uppercase lg:text-left">
            Microdermal piercings by House of Needles
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label text-clay-700">Client Words</p>
          <figure className="mt-8">
            <span aria-hidden className="block font-display text-8xl leading-[0.5] text-clay-500">&ldquo;</span>
            <blockquote className="mt-2 font-display text-[clamp(1.7rem,3.2vw,2.75rem)] leading-[1.15] font-medium text-ink-950">
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-ink-950/40" aria-hidden />
              <span className="font-mono text-[0.72rem] tracking-[0.24em] uppercase">
                {testimonial.name}, <span className="text-ink-700/70">{testimonial.place}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
