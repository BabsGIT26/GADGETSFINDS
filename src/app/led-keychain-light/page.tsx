import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import Header from "@/components/common/Header";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import Link from "next/link";

const PATH = "/led-keychain-light";
const AMAZON = "https://www.amazon.com/dp/B0B74V4861?tag=gadgetsfindswebsmediavid-20";
const IMAGE = "/assets/illustrations/flashlight.svg";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({
    path: PATH,
    title: "RovyVon Aurora A8 Keychain Light",
    description: "A rechargeable RovyVon Aurora A8 keychain flashlight rated at 650 lumens, with USB-C charging. Check today's price.",
    kind: "flashlight",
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

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">EDC</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">RovyVon Aurora A8 Keychain Light</h1>
          <p className="text-muted-foreground mb-6">
            A small USB-C rechargeable keychain flashlight from RovyVon. The 4th-generation Aurora A8 listing is rated at 650 lumens.
          </p>

          <LivePrice url={AMAZON} className="mb-3" />

          <div className="mb-6">
            <a href={AMAZON} rel="nofollow sponsored noopener noreferrer" className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md">
              VIEW ON AMAZON
            </a>
          </div>

          <div className="mb-10 flex justify-center">
            <ProductPhoto url={AMAZON} fallback={IMAGE} alt="RovyVon Aurora A8 keychain flashlight" />
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">What it is</h2>
          <p className="text-muted-foreground mb-4">
            The Aurora A8 is a pocket-sized EDC light meant to live on a key ring. This 4th-generation listing is USB-C rechargeable and rates the main beam at 650 lumens. The product title also mentions a red light mode. Those figures come from the manufacturer listing, not a lab test of our own.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">How people use it</h2>
          <p className="text-muted-foreground mb-4">
            Clip it to keys or a bag so you have a light without pulling out a phone. It is useful for a lock, a bag, a path to a car, or a quick look under furniture. High output on a keychain light is usually a short burst, so treat 650 lumens as a peak rating, not an all-night floodlight.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Strengths and limitations</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
            <li>Known EDC brand, sized for a keychain</li>
            <li>USB-C rechargeable</li>
            <li>650-lumen rating is brighter than many keyhole lights</li>
          </ul>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-10">
            <li>Peak brightness will not last as long as a lower mode</li>
            <li>A 650-lumen light is still a small backup, not a work flashlight</li>
          </ul>

          <AmazonDealBox productName="RovyVon Aurora A8 Keychain Light" href={AMAZON} />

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
