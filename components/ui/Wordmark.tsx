/** Temporary text wordmark until the clinic supplies a logo. */
export function Wordmark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const main = tone === "light" ? "text-ivory" : "text-plum-900";
  const sub = tone === "light" ? "text-lavender-200" : "text-lavender-600";
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`font-serif text-[1.45rem] tracking-[0.28em] ${main}`}>BROADWAY</span>
      <span className={`mt-1.5 flex items-center gap-2 text-[0.52rem] font-semibold tracking-[0.5em] ${sub}`}>
        <span aria-hidden className="h-px w-3 bg-current opacity-60" />
        BEAUTY CLINIC
        <span aria-hidden className="h-px w-3 bg-current opacity-60" />
      </span>
    </span>
  );
}
