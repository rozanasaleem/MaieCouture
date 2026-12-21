import Image from "next/image";
import { catalogPhotoUrl } from "@/lib/catalog-photo";

type CatalogImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className: string;
  eager?: boolean;
};

export function CatalogImage({ src, alt, sizes, className, eager }: CatalogImageProps) {
  const imageUrl = catalogPhotoUrl(src);
  if (!imageUrl) return null;
  const canOptimize =
    (imageUrl.startsWith("/") && !imageUrl.startsWith("//")) ||
    imageUrl.startsWith("https://static.wixstatic.com/media/");

  return (
    <Image
      src={imageUrl}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      unoptimized={!canOptimize}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
