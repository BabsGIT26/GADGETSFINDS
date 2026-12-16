import Image from "next/image";
import { CardImage, HeroImage, ProductImage } from "@/components/common/Media";
import { getAmazonItem, type AmazonItem } from "@/lib/amazon/catalog";

/**
 * Product photos: saved URLs hotlinked as they were (not downloaded or re-hosted), shown unaltered:
 * object-contain on white. The illustration is the fallback.
 */

type Variant = "product" | "card" | "hero" | "thumb" | "deal";

const FRAME: Record<Variant, string> = {
  product: "aspect-[4/3] w-full max-w-sm rounded-xl mb-5",
  card: "aspect-[4/3] w-full",
  deal: "aspect-square w-full sm:aspect-[4/3]",
  hero: "aspect-[16/9] w-full rounded-2xl my-6",
  thumb: "aspect-square w-20 sm:w-24 shrink-0 rounded-lg",
};
const SIZES: Record<Variant, string> = {
  product: "(min-width: 640px) 384px, 100vw",
  card: "(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw",
  deal: "(min-width: 640px) 45vw, 50vw",
  hero: "(min-width: 896px) 864px, 100vw",
  thumb: "96px",
};
const PAD: Record<Variant, string> = { product: "p-4", card: "p-4", deal: "p-2 sm:p-4", hero: "p-6", thumb: "p-1.5" };

/** Pick the saved photo entry for a catalog ID. */
export async function amazonItemFor(source: { asin?: string | null }): Promise<AmazonItem | null> {
  return getAmazonItem(source.asin);
}

export function AmazonPhotoFrame({
  src,
  alt,
  variant,
  priority = false,
  tight = false,
  className = "",
}: {
  src: string;
  alt: string;
  variant: Variant;
  priority?: boolean;
  /** Homepage-card size, full photo, no crop and no scale. One article only. */
  tight?: boolean;
  className?: string;
}) {
  if (tight) {
    return (
      <div className={`relative mx-auto my-6 aspect-[4/3] w-full max-w-[300px] overflow-hidden rounded-xl border border-zinc-200 bg-white ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="300px"
          priority={priority}
          loading={priority ? undefined : "lazy"}
          unoptimized
          className="object-contain p-3"
        />
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden bg-white border border-zinc-200 ${FRAME[variant]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={SIZES[variant]}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        unoptimized
        className={`object-contain ${PAD[variant]}`}
      />
    </div>
  );
}

/** Saved product photo when available, otherwise the page's illustration in the same size. */
export async function ProductPhoto({
  asin,
  fallback,
  alt,
  variant = "product",
  priority = false,
  tight = false,
  className = "",
}: {
  asin?: string | null;
  fallback?: string | null;
  alt: string;
  variant?: Variant;
  priority?: boolean;
  tight?: boolean;
  className?: string;
}) {
  const item = await amazonItemFor({ asin });
  if (item?.image) {
    return <AmazonPhotoFrame src={item.image.url} alt={alt} variant={variant} priority={priority} tight={tight} className={className} />;
  }
  if (!fallback) return null;
  if (tight) {
    return <AmazonPhotoFrame src={fallback} alt={alt} variant={variant} priority={priority} tight className={className} />;
  }
  if (variant === "hero") return <HeroImage src={fallback} alt={alt} priority={priority} className={className} />;
  if (variant === "card") return <CardImage src={fallback} alt={alt} priority={priority} className={className} />;
  if (variant === "thumb") {
    return (
      <div className={`relative overflow-hidden bg-muted ${FRAME.thumb} ${className}`}>
        <Image src={fallback} alt={alt} fill sizes="96px" unoptimized className="object-contain p-1" />
      </div>
    );
  }
  return <ProductImage src={fallback} alt={alt} priority={priority} className={className} />;
}
