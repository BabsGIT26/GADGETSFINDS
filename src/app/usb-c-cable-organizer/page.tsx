import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import Header from "@/components/common/Header";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import Link from "next/link";

const PATH = "/usb-c-cable-organizer";
const AMAZON = "https://www.amazon.com/dp/B0GGQM4V1G?tag=gadgetsfindswebsmediavid-20";
const IMAGE = "/assets/illustrations/cable.svg";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({
    path: PATH,
    title: "UGREEN Magnetic Cable Clips",
    description: "UGREEN magnetic, adhesive cable clips with 360° rotation, for keeping USB-C and other charging cables on a desk or nightstand. Check today's price.",
    kind: "cable",
  });
  return { ...metadata, robots: { index: false, follow: true } };
}

export default function Page() {
  return (
    <>
      <Header />
      <article className="min-h-screen bg-background site-pad-top">
        <div className="container mx-auto px-4 pb-10 max-w-3xl">
          <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
            <span className="text-red-600 font-semibold">Disclosure:</span> Gadgets Finds is an Amazon Associate. We may earn from qualifying purchases.
          </p>

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Desk</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">UGREEN Magnetic Cable Clips</h1>
          <p className="text-muted-foreground mb-6">
            Small adhesive magnetic clips that hold a charging cable on the edge of a desk or nightstand so it does not slide away.
          </p>

          <LivePrice url={AMAZON} className="mb-3" />

          <div className="mb-6">
            <a href={AMAZON} rel="nofollow sponsored noopener noreferrer" className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md">
              VIEW ON AMAZON
            </a>
          </div>

          <div className="mb-10 flex justify-center">
            <ProductPhoto url={AMAZON} fallback={IMAGE} alt="UGREEN magnetic cable management clips" />
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">What it is</h2>
          <p className="text-muted-foreground mb-4">
            This UGREEN listing is a set of magnetic cable-management clips with 360° rotation and adhesive backs, made for a desk, nightstand, or similar surface. They are meant to hold charging cables, including USB-C, so the connector stays within reach. Check the listing for how many clips are in the pack and for the cable thickness they are rated to hold.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">How people use it</h2>
          <p className="text-muted-foreground mb-4">
            Stick a clip at a charging spot, drop the cable in, and snap it back after you unplug. That keeps the cable from falling behind a nightstand. Clean the surface before you apply the adhesive, and do not expect a small magnet to hold a very thick, stiff cable as securely as a thin one.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Strengths and limitations</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
            <li>Known accessories brand</li>
            <li>Magnetic hold with 360° rotation on the listing</li>
            <li>Adhesive mount for a desk or nightstand</li>
          </ul>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-10">
            <li>Thick or stiff cables may not sit as securely</li>
            <li>Adhesive can leave residue or fail on a dusty or textured surface</li>
          </ul>

          <AmazonDealBox productName="UGREEN Magnetic Cable Clips" href={AMAZON} />

          <div className="flex justify-end mt-8 mb-2">
            <Link
              href="/mini-gadgets"
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-medium text-xs rounded transition-colors"
            >
              ← Back to Mini Gadgets
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
