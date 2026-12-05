import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import Header from "@/components/common/Header";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import Link from "next/link";

import { illustrationAlt } from "@/lib/illustrations";
const PATH = "/phone-cooler-ice-card";
const AMAZON = "https://www.amazon.com/dp/B0F4D7M75J?tag=gadgetsfindswebsmediavid-20";
const IMAGE = "/assets/illustrations/gadget.svg";
const SHARE_IMAGE = "https://www.gadgets-finds.com/og/gadget";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({
    path: PATH,
    title: "Phone Cooler Ice Card Review",
    description: "Magnetic phone cooler that attaches to the back of your phone to reduce heat during gaming or charging.",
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

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Cooling</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Phone Cooler Ice Card</h1>
          <p className="text-muted-foreground mb-6">
            A small magnetic cooler that attaches to the back of your phone to help dissipate heat during heavy use.
          </p>

          <LivePrice url={AMAZON} className="mb-3" />

          <div className="mb-6">
            <a href={AMAZON} rel="nofollow sponsored noopener noreferrer" className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md">
              VIEW ON AMAZON
            </a>
          </div>

          <div className="mb-10 flex justify-center">
            <ProductPhoto url={AMAZON} fallback={IMAGE} alt="Black Shark FunCooler 5 magnetic phone cooler" />
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">What it is</h2>
          <p className="text-muted-foreground mb-4">
            Magnetic phone coolers (sometimes called Ice Card style) use a small fan or thermoelectric element and strong magnets to stick to the back of a phone. They pull heat away from the device during gaming, video recording, or fast charging.
          </p>

          <p className="text-muted-foreground mb-4">
            The listing linked on this page is the Black Shark FunCooler 5, a magnetic cooler with a thermoelectric cooling plate and an RGB fan ring, chosen because it is in stock on Amazon.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">How people use it</h2>
          <p className="text-muted-foreground mb-4">
            Snap it on before a long gaming session or when recording video outdoors. It can help reduce thermal throttling so the phone maintains performance longer.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Strengths and limitations</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
            <li>Helps reduce overheating</li>
            <li>Magnetic and easy to attach</li>
            <li>Portable</li>
          </ul>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-10">
            <li>Adds some bulk</li>
            <li>Needs power (battery or USB)</li>
            <li>Results vary by phone and workload</li>
          </ul>

          <AmazonDealBox productName="Phone Cooler Ice Card" href={AMAZON} />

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
