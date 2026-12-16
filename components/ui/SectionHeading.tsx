import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  id,
  className = "",
}: Props) {
  const centered = align === "center";
  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <p className={`eyebrow ${tone === "light" ? "text-lavender-200" : ""} ${centered ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <Tag
        id={id}
        className={`mt-5 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.25rem] ${
          tone === "light" ? "text-ivory" : ""
        }`}
      >
        {title}
      </Tag>
      {text && (
        <p
          className={`mt-6 text-base leading-relaxed sm:text-lg ${
            tone === "light" ? "text-lavender-100/80" : "text-plum-600"
          } ${centered ? "mx-auto max-w-xl" : "max-w-xl"}`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
