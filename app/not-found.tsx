import { ButtonLink } from "@/components/ui/Button";
import { Needle } from "@/components/ui/Wordmark";

export default function NotFound() {
  return (
    <section className="grain flex min-h-[85svh] items-center bg-ink-950 pt-28 pb-20">
      <div className="shell text-center">
        <p className="text-outline font-display text-[clamp(7rem,22vw,16rem)] leading-none font-semibold text-bronze-300">404</p>
        <Needle className="mx-auto mt-6 h-3 w-24" />
        <h1 className="display-md mt-8 text-bone-50">This page has wandered off.</h1>
        <p className="mx-auto mt-4 max-w-md text-bone-200/70">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/gallery" variant="outline-light">
            View the Gallery
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
