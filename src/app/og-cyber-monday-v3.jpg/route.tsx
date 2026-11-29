import { NextResponse } from "next/server";
import { JPEG_BASE64 } from "./image";

export const dynamic = "force-static";

export function GET() {
  const body = Buffer.from(JPEG_BASE64, "base64");
  return new NextResponse(body, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
