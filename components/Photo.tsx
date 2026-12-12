import { picSrc, picSrcSet, type Pic } from "@/lib/pic";

export function Photo({
  pic,
  sizes = "100vw",
  priority = false,
  className,
  style,
}: {
  pic: Pic;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <img
      src={picSrc(pic, 1280)}
      srcSet={picSrcSet(pic)}
      sizes={sizes}
      width={pic.w}
      height={pic.h}
      alt={pic.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={{ backgroundColor: pic.c, ...style }}
    />
  );
}
