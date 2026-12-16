import Image from "next/image";
import type { StudioImage } from "@/lib/images";

type FillProps = {
  image: StudioImage;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** CSS object-position, e.g. "50% 30%". */
  position?: string;
};

/** Fills its box with an object-cover image over a dark placeholder. The box sets the shape. */
export function Photo({ image, sizes, className = "", imgClassName = "", priority, position }: FillProps) {
  return (
    <div className={`relative overflow-hidden bg-ink-800 ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        style={position ? { objectPosition: position } : undefined}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}

/** Shows the whole photograph at its natural aspect ratio — nothing cropped. */
export function NaturalPhoto({
  image,
  sizes,
  className = "",
  priority,
}: {
  image: StudioImage;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full bg-ink-800 ${className}`}
    />
  );
}
