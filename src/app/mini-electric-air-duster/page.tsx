import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import Header from "@/components/common/Header";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import Link from "next/link";

const PATH = "/mini-electric-air-duster";
const AMAZON = "https://www.amazon.com/dp/B0FH6PT5GC?tag=gadgetsfindswebsmediavid-20";
const IMAGE = "/assets/illustrations/gadget.svg";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({
    path: PATH,
    title: "Fanttik B10 Pro Max Electric Air Duster",
    description: "A cordless Fanttik B10 Pro Max electric air duster with a 130,000 RPM brushless motor, six speeds, and a USB-C power-bank function. Check today's price.",
    kind: "gadget",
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
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Fanttik B10 Pro Max Electric Air Duster</h1>
          <p className="text-muted-foreground mb-6">
            A rechargeable electric air duster meant to replace canned compressed air for keyboards, PCs, and desk cleanup.
          </p>

          <LivePrice url={AMAZON} className="mb-3" />

          <div className="mb-6">
            <a href={AMAZON} rel="nofollow sponsored noopener noreferrer" className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md">
              VIEW ON AMAZON
            </a>
          </div>

          <div className="mb-10 flex justify-center">
            <ProductPhoto url={AMAZON} fallback={IMAGE} alt="Fanttik B10 Pro Max electric air duster" />
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">What it is</h2>
          <p className="text-muted-foreground mb-4">
            The B10 Pro Max is Fanttik&apos;s cordless duster with a brushless motor rated at 130,000 RPM, six speed levels, and a one-tap booster on the listing. It charges over USB-C and can also act as a small power bank. The figures above come from the manufacturer listing, not a lab test of our own.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">How people use it</h2>
          <p className="text-muted-foreground mb-4">
            Keep it in a desk drawer for keyboards, PC vents, and camera gear, or take it to a car for vents and crumbs. It is reusable, so you are not buying cans of compressed air. These tools are loud at high speed, and they blow dust around, so work near a bin or outdoors when you can.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Strengths and limitations</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
            <li>Rechargeable alternative to canned air</li>
            <li>Six speeds plus a booster on the listing</li>
            <li>USB-C charging and a power-bank function</li>
          </ul>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-10">
            <li>High-speed modes are noisy</li>
            <li>The battery is built in, so you wait on a charge when it is empty</li>
          </ul>

          <AmazonDealBox productName="Fanttik B10 Pro Max Electric Air Duster" href={AMAZON} />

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
