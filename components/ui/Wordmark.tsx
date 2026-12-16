/**
 * Brand wordmark: "House of" in mono, with NEEDLES and DREADS joined by a needle stroke.
 * The needle line is the visual link between the two identities.
 */
export function Wordmark({ className = "", size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-mono tracking-[0.42em] uppercase opacity-70 ${big ? "text-[0.72rem]" : "text-[0.55rem]"}`}>
        House of
      </span>
      <span className={`mt-1.5 flex items-center gap-2 font-display font-semibold tracking-[-0.01em] ${big ? "text-4xl" : "text-[1.3rem]"}`}>
        <span>Needles</span>
        <Needle className={big ? "h-3 w-12" : "h-2 w-7"} />
        <span className="italic font-normal">Dreads</span>
      </span>
    </span>
  );
}

/** A thin needle with an eye: used as divider and ornament throughout the site. */
export function Needle({ className = "h-2 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 8" className={`text-bronze-300 ${className}`} fill="none" aria-hidden preserveAspectRatio="none">
      <path d="M1 4h38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M39 4 47 4" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" />
      <ellipse cx="6" cy="4" rx="3" ry="1.4" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

/** Square monogram used for the favicon and small marks. */
export function Monogram({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M8 32 32 8" stroke="currentColor" strokeWidth="1" />
      <text x="13.5" y="21" fontFamily="Georgia, serif" fontSize="11" fill="currentColor" textAnchor="middle">N</text>
      <text x="26.5" y="30" fontFamily="Georgia, serif" fontSize="11" fontStyle="italic" fill="currentColor" textAnchor="middle">D</text>
    </svg>
  );
}
