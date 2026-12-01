import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import Header from "@/components/common/Header";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import Link from "next/link";

const PATH = "/mini-ssd-enclosure";
const AMAZON = "https://www.amazon.com/dp/B0DRX4X7VD?tag=gadgetsfindswebsmediavid-20";
const IMAGE = "/assets/illustrations/ssd.svg";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({
    path: PATH,
    title: "ACASIS Magnetic NVMe SSD Enclosure",
    description: "A magnetic 10Gbps M.2 NVMe enclosure and hub from ACASIS, with 100W USB-C PD, made to snap onto recent USB-C iPhones. The SSD is not included. Check today's price.",
    kind: "ssd",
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

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Storage</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">ACASIS Magnetic NVMe SSD Enclosure</h1>
          <p className="text-muted-foreground mb-6">
            A compact magnetic M.2 NVMe enclosure that can snap to a MagSafe iPhone and also connect to a computer over USB-C. The drive is sold separately.
          </p>

          <LivePrice url={AMAZON} className="mb-3" />

          <div className="mb-6">
            <a href={AMAZON} rel="nofollow sponsored noopener noreferrer" className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md">
              VIEW ON AMAZON
            </a>
          </div>

          <div className="mb-10 flex justify-center">
            <ProductPhoto url={AMAZON} fallback={IMAGE} alt="ACASIS magnetic NVMe SSD enclosure" />
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">What it is</h2>
          <p className="text-muted-foreground mb-4">
            This ACASIS listing is a 10Gbps USB-C M.2 NVMe enclosure with a magnetic snap and 100W PD pass-through, aimed at recent USB-C iPhones (the title lists iPhone 15 through 18 Pro and Pro Max). It is also described as an enclosure and hub. You still need to buy and install a compatible NVMe SSD; check the listing for the sizes and keys it supports.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">How people use it</h2>
          <p className="text-muted-foreground mb-4">
            Snap it to a MagSafe iPhone to record or store files off the phone, or plug it into a laptop as a small external drive. It is useful when phone storage fills up during video. Heat and power draw are the usual limits on magnetic SSD enclosures, and not every drive or phone will run at the full 10Gbps rating.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Strengths and limitations</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
            <li>Magnetic design matches a MagSafe iPhone</li>
            <li>10Gbps USB-C NVMe enclosure with 100W PD on the listing</li>
            <li>Also usable as a compact drive on a computer</li>
          </ul>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-10">
            <li>The SSD is not included</li>
            <li>Performance and heat depend on the drive and the phone or computer</li>
          </ul>

          <AmazonDealBox productName="ACASIS Magnetic NVMe SSD Enclosure" href={AMAZON} />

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
