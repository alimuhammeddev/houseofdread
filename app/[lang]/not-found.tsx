import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { ButtonLink } from "@/components/ui/Button";

export default async function NotFound() {
  const { locale, dict } = await getDictionary();
  const t = dict.notFound;
  return (
    <section className="grain relative flex min-h-[80dvh] items-center overflow-hidden pt-32 pb-24">
      <div className="container-lux text-center">
        <p className="font-serif text-[9rem] leading-none text-lavender-300 italic sm:text-[12rem]">404</p>
        <h1 className="mt-2 text-4xl sm:text-6xl">{t.title}</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-plum-600">{t.text}</p>
        <ButtonLink href={href(locale)} className="mt-10">
          {t.cta}
        </ButtonLink>
      </div>
    </section>
  );
}
