import { CARDS as A } from "@/lib/og-cards/cards-1";
import { CARDS as B } from "@/lib/og-cards/cards-2";
import { CARDS as C } from "@/lib/og-cards/cards-3";

// Share cards for X and other social sites, made from the maker's own product photos.
// Amazon product images are never used here.
const CARDS: Record<string, string> = { ...A, ...B, ...C };

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CARDS).map((slug) => ({ slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = CARDS[slug];
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(data, "base64"), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=31536000" },
  });
}
