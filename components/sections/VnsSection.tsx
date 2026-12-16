import { Info } from "lucide-react";
import { studio } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { ProposalNote } from "@/components/ui/ProposalNote";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The daith "VNS session" from the original site, presented neutrally. The original site's
 * medical claims (migraines, anxiety, PTSD, etc.) are deliberately NOT reproduced.
 */
export function VnsSection() {
  return (
    <section id="daith-vns" className="bg-ink-950 py-24 sm:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <Photo image={studio.patents} sizes="(min-width: 1024px) 34vw, 92vw" className="aspect-[4/3] rounded-3xl" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label text-bronze-300">Ear · Daith</p>
          <h2 className="display-md mt-6 text-bone-50">Daith Piercing — VNS Session</h2>
          <p className="mt-6 text-lg leading-relaxed text-bone-200/75">
            The studio currently lists a one-hour daith piercing appointment, which includes a consultation, elements of
            acupuncture, the piercing itself and aftercare.
          </p>
          <div className="mt-8 flex items-baseline gap-4 border-y border-bone-100/10 py-5">
            <span className="font-display text-5xl text-bronze-300">£75</span>
            <span className="text-sm text-ash-300">1-hour session, as listed on the current price list</span>
          </div>

          <div className="mt-8 flex gap-3 rounded-2xl bg-ink-850 p-5 text-sm leading-relaxed text-bone-200/80">
            <Info className="mt-0.5 size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden />
            <p>
              A daith piercing is a cosmetic body piercing. We don&rsquo;t claim that it treats, cures or prevents any medical
              condition. If you are living with a health condition, please speak to your GP or a qualified healthcare
              professional about treatment options.
            </p>
          </div>

          <ProposalNote className="mt-5">
            Please confirm this session is still offered and review its description before launch. The original site&rsquo;s
            health claims have intentionally not been reproduced, as they aren&rsquo;t established medical benefits of piercing.
          </ProposalNote>
        </Reveal>
      </div>
    </section>
  );
}
