import Image from "next/image";
import type { Photo as PhotoData } from "@/data/images";
import { cn } from "@/lib/cn";

/**
 * A rounded, cropped photo that fills its frame. The frame's aspect ratio is set
 * by the caller (e.g. "aspect-[3/2]"); a blurred preview shows while it loads.
 */
export function Photo({
  photo,
  className,
  sizes,
  priority = false,
  imgClassName,
}: {
  photo: PhotoData;
  className?: string;
  sizes: string;
  priority?: boolean;
  imgClassName?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-surface-muted", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        priority={priority}
        className={cn("object-cover", imgClassName)}
      />
    </div>
  );
}
