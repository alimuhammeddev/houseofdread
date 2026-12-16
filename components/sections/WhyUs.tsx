import { Gem, HandHeart, Languages, Timer } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [HandHeart, Gem, Timer, Languages];

export async function WhyUs() {
  const { dict } = await getDictionary();
  const t = dict.whyUs;

  return (
    <section aria-labelledby="why-title" className="grain relative overflow-hidden bg-lavender-50 py-24 lg:py-36">
      <div className="container-lux relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} id="why-title" />
            {/* Decorative monogram */}
            <Reveal delay={0.2} className="mt-14 hidden lg:block" aria-hidden>
              <div className="relative size-44">
                <div className="absolute inset-0 rounded-full border border-lavender-300" />
                <div className="absolute inset-4 rounded-full border border-dashed border-lavender-300/80 animate-spin-slow" />
                <span className="absolute inset-0 flex items-center justify-center font-serif text-6xl text-lavender-500 italic">
                  B
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-[2rem] border border-plum-900/10 bg-plum-900/10 sm:grid-cols-2 lg:col-span-7">
          {t.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.08}
                className="group relative flex flex-col bg-porcelain p-8 transition-colors duration-700 hover:bg-ivory sm:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="relative flex size-16 items-center justify-center rounded-full border border-lavender-300 text-lavender-600 transition-all duration-700 ease-lux group-hover:border-lavender-500 group-hover:bg-lavender-500 group-hover:text-ivory">
                    <Icon className="size-6" strokeWidth={1.3} aria-hidden />
                  </span>
                  <span className="font-serif text-lg text-plum-500 italic">0{i + 1}</span>
                </div>
                <h3 className="mt-10 text-[1.9rem] leading-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-plum-600">{item.text}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-lavender-400 transition-transform duration-700 ease-lux group-hover:scale-x-100 sm:inset-x-10"
                />
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
