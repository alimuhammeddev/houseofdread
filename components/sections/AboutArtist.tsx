import Image from "next/image";
import { studio } from "@/lib/images";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

const expertise = ["Body piercing", "Small tattoos", "Dreadlock creation & maintenance"];

/** "Meet the artist" — uses the original "Dorota w studio" photograph. */
export function AboutArtist({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="grain relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div className="shell grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative">
          <ImageReveal>
            <Photo
              image={studio.dorota}
              sizes="(min-width: 1024px) 42vw, 92vw"
              className="aspect-[4/5] rounded-[999px_999px_1.5rem_1.5rem]"
              position="50% 30%"
            />
          </ImageReveal>
          <Reveal delay={0.3} className="absolute -right-2 -bottom-8 sm:-right-8">
            <Image
              src={studio.emblem.src}
              alt={studio.emblem.alt}
              width={144}
              height={144}
              unoptimized
              className="size-28 rounded-full border-4 border-ink-900 sm:size-36"
            />
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="label text-bronze-300">About the Practitioner</p>
            <h2 className="display-lg mt-6 text-bone-50">
              Meet the Artist <span className="font-normal text-bronze-300 italic">Behind the Work.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="mt-10 border-l border-bronze-300/50 pl-6 font-display text-2xl leading-snug text-bone-100 italic sm:text-[1.7rem]">
              &ldquo;I am an experienced piercer, tattoo artist and dreadlock loctician, committed to providing high-quality
              services and an unforgettable experience. I take pride in my work and strive to create a welcoming and inclusive
              environment for every client.&rdquo;
            </blockquote>
            <p className="mt-5 pl-6 font-mono text-[0.68rem] tracking-[0.24em] text-ash-300 uppercase">Dorota — Founder</p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {expertise.map((e, i) => (
                <li key={e} className="rounded-2xl border border-bone-100/10 p-5">
                  <span className="font-mono text-[0.62rem] tracking-[0.24em] text-bronze-300">0{i + 1}</span>
                  <p className="mt-3 font-display text-lg leading-snug text-bone-50">{e}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          {showLink && (
            <Reveal delay={0.2} className="mt-10">
              <ButtonLink href="/about" variant="outline-light">
                About the Studio
              </ButtonLink>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
