import { bookHref, site } from "@/lib/site";
import type { StudioImage } from "@/lib/images";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

/** Closing call to action with a photograph, used at the foot of interior pages. */
export function CtaBand({
  title = (
    <>
      Ready when <span className="font-normal italic">you are.</span>
    </>
  ),
  text = "Tell us what you have in mind and we’ll find the best day and time for your appointment.",
  image,
}: {
  title?: React.ReactNode;
  text?: string;
  image: StudioImage;
}) {
  return (
    <section className="bg-bone-200 py-20 sm:py-28">
      <div className="shell">
        <Reveal className="grid overflow-hidden rounded-3xl bg-bronze-300 text-ink-950 md:grid-cols-[1.4fr_1fr]">
          <div className="p-8 sm:p-14">
            <p className="label text-clay-700">Book an Appointment</p>
            <h2 className="display-lg mt-6 text-ink-950">{title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-800/80">{text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={bookHref} variant="dark">
                Book an Appointment
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outline-dark" icon={false}>
                Call {site.phoneDisplay}
              </ButtonLink>
            </div>
          </div>
          <Photo image={image} sizes="(min-width: 768px) 38vw, 100vw" className="min-h-72 md:min-h-full" />
        </Reveal>
      </div>
    </section>
  );
}
