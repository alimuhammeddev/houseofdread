import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "bronze" | "light" | "outline-light" | "outline-dark" | "dark" | "text";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-mono text-[0.72rem] font-medium tracking-[0.18em] uppercase transition-[color,background-color,border-color,transform] duration-500 ease-lux active:scale-[0.97]";

const variants: Record<Variant, string> = {
  bronze: "bg-bronze-300 px-7 py-4 text-ink-950",
  light: "bg-bone-50 px-7 py-4 text-ink-950",
  dark: "bg-ink-900 px-7 py-4 text-bone-50",
  "outline-light": "border border-bone-100/30 px-7 py-4 text-bone-50 hover:border-bone-50",
  "outline-dark": "border border-ink-900/25 px-7 py-4 text-ink-900 hover:border-ink-900",
  text: "px-0 py-2",
};

/** Colour of the wash that sweeps in on hover, per variant. */
const sweep: Partial<Record<Variant, string>> = {
  bronze: "bg-bone-50",
  light: "bg-bronze-300",
  dark: "bg-clay-500",
  "outline-light": "bg-bone-50",
  "outline-dark": "bg-ink-900",
};

const sweepText: Partial<Record<Variant, string>> = {
  "outline-light": "group-hover:text-ink-950",
  "outline-dark": "group-hover:text-bone-50",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: boolean;
  ariaLabel?: string;
};

/** Link styled as a button, with a wash that sweeps in from the left and a rotating arrow. */
export function ButtonLink({ href, children, variant = "bronze", className = "", external, icon = true, ariaLabel }: Props) {
  const content = (
    <>
      {sweep[variant] && (
        <span
          aria-hidden
          className={`absolute inset-0 translate-x-[-101%] rounded-full transition-transform duration-600 ease-lux group-hover:translate-x-0 ${sweep[variant]}`}
        />
      )}
      <span className={`relative transition-colors duration-500 ${variant === "text" ? "link-line pb-1" : ""} ${sweepText[variant] ?? ""}`}>
        {children}
      </span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          strokeWidth={1.6}
          className={`relative size-4 transition-[transform,color] duration-500 ease-lux group-hover:rotate-45 ${sweepText[variant] ?? ""}`}
        />
      )}
    </>
  );

  const classes = `${base} ${variants[variant]} ${className}`;
  const isExternal = external ?? /^(https?:|tel:|sms:|mailto:)/.test(href);

  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
