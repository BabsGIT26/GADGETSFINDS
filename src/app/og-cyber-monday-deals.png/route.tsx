import { NextResponse } from "next/server";

// Old text-only OG route. The current share image is the product photo.
export function GET() {
  return NextResponse.redirect(new URL("https://www.gadgets-finds.com/og-cyber-monday-products.jpg"), 308);
}
