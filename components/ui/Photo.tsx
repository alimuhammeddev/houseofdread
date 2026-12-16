import Image from "next/image";

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  quality?: number;
};

/** Fills its (positioned) parent with an object-cover image on a soft lavender placeholder. */
export function Photo({ src, alt, sizes, className = "", imgClassName = "", priority, quality }: PhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-lavender-100 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
