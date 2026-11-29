import { NextResponse } from "next/server";

// Previous text-only OG route. Current share image is the red product photo.
export function GET() {
  return NextResponse.redirect(new URL("https://www.gadgets-finds.com/og-cyber-monday-red.jpg"), 308);
}
