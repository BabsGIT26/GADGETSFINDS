import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import Header from "@/components/common/Header";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import Link from "next/link";

const PATH = "/magnetic-phone-stand-wallet";
const AMAZON = "https://www.amazon.com/dp/B0DJNFRXVH?tag=gadgetsfindswebsmediavid-20";
const IMAGE = "/assets/illustrations/phone-stand.svg";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({
    path: PATH,
    title: "ESR MagSafe Wallet Stand",
    description: "ESR's MagSafe wallet holds five cards, blocks RFID, and folds out as an adjustable phone stand. A magnetic ring is included. Check today's price.",
    kind: "phone-stand",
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

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Phone</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">ESR MagSafe Wallet Stand</h1>
          <p className="text-muted-foreground mb-6">
            A magnetic card wallet that snaps to a MagSafe iPhone or case and folds out as an adjustable stand.
          </p>

          <LivePrice url={AMAZON} className="mb-3" />

          <div className="mb-6">
            <a href={AMAZON} rel="nofollow sponsored noopener noreferrer" className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md">
              VIEW ON AMAZON
            </a>
          </div>

          <div className="mb-10 flex justify-center">
            <ProductPhoto url={AMAZON} fallback={IMAGE} alt="ESR MagSafe wallet with adjustable stand" />
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">What it is</h2>
          <p className="text-muted-foreground mb-4">
            This ESR wallet is a 5-card holder with RFID blocking and an adjustable kickstand. It attaches magnetically to a MagSafe iPhone or a MagSafe case. The listing includes a MagSafe ring so you can add magnets to a phone or case that does not already have them.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">How people use it</h2>
          <p className="text-muted-foreground mb-4">
            Keep a few cards on the back of the phone, then fold the stand out for a video, a call, or a recipe on a counter. Take the wallet off before wireless charging, because a card holder on the back usually blocks the charger. If you load it with a full set of cards, the magnet has more weight to hold, especially if the phone is dropped.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Strengths and limitations</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
            <li>Wallet and stand in one MagSafe accessory</li>
            <li>Holds five cards, with RFID blocking on the listing</li>
            <li>Includes a magnetic ring for phones or cases without MagSafe</li>
          </ul>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-10">
            <li>Usually has to come off for wireless charging</li>
            <li>A full wallet can be easier to knock off than a slim two-card holder</li>
          </ul>

          <AmazonDealBox productName="ESR MagSafe Wallet Stand" href={AMAZON} />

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
