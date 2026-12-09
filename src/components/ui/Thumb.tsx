import Image from "next/image";
import type { Photo } from "@/lib/types";

/**
 * Fills its (relatively positioned, sized) parent. Falls back to a grey box when there is no photo.
 * Small fixed boxes pass `box` ([width, height] in CSS pixels): with `fill`, next/image would put
 * the largest source (w=3840) in `src`; with a fixed size it only asks for 1x and 2x of the box.
 * Everything else passes `sizes`.
 */
export function Thumb({
  photo,
  sizes,
  box,
  priority = false,
}: {
  photo?: Photo;
  sizes?: string;
  box?: [width: number, height: number];
  priority?: boolean;
}) {
  if (!photo) return null;
  if (box) {
    return <Image src={photo.src} alt={photo.alt} width={box[0]} height={box[1]} className="size-full object-cover" />;
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      className="object-cover"
    />
  );
}
