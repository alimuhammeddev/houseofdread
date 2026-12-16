import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline" | "light" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full shadow-none text-[0.8rem] font-semibold tracking-[0.14em] uppercase transition-[color,background-color,border-color,transform] duration-500 ease-lux active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-plum-900 px-7 py-4 text-ivory",
  outline:
    "border border-plum-900/25 px-7 py-4 text-plum-900 hover:border-plum-900 hover:bg-plum-900 hover:text-ivory",
  light: "bg-ivory px-7 py-4 text-plum-900 hover:bg-lavender-100",
  ghost: "px-0 py-2 text-plum-900",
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

/** Link styled as a button. Primary variant has a lavender wash that sweeps in on hover. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  icon = true,
  ariaLabel,
}: Props) {
  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-lavender-600 transition-transform duration-700 ease-lux group-hover:translate-x-0"
        />
      )}
      <span className={`relative ${variant === "ghost" ? "link-underline pb-1" : ""}`}>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="relative size-4 transition-transform duration-500 ease-lux group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
          strokeWidth={1.6}
        />
      )}
    </>
  );

  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={ariaLabel}>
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
