import { Reveal } from "./Reveal";

type Props = {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
};

/** Label + editorial heading + optional lead paragraph. `tone` refers to the section background. */
export function SectionIntro({ label, title, children, align = "left", tone = "dark", as = "h2", className = "" }: Props) {
  const Heading = as;
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`label ${tone === "dark" ? "text-bronze-300" : "text-bronze-600"} ${center ? "justify-center" : ""}`}>{label}</p>
      <Heading className={`display-lg mt-6 ${tone === "dark" ? "text-bone-50" : "text-ink-950"}`}>{title}</Heading>
      {children && (
        <div className={`mt-6 text-lg leading-relaxed ${tone === "dark" ? "text-bone-200/75" : "text-ink-700/80"} ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          {children}
        </div>
      )}
    </Reveal>
  );
}
