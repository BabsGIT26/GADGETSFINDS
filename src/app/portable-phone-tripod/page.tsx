import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import Header from "@/components/common/Header";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import Link from "next/link";

const PATH = "/portable-phone-tripod";
const AMAZON = "https://www.amazon.com/dp/B01MRUMUVZ?tag=gadgetsfindswebsmediavid-20";
const IMAGE = "/assets/illustrations/tripod.svg";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({
    path: PATH,
    title: "JOBY GripTight ONE Micro Stand",
    description: "A compact, foldable JOBY phone tripod with a spring-loaded clamp and a small ball head. Fits most smartphones with or without a case. Check today's price.",
    kind: "tripod",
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

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Photo</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">JOBY GripTight ONE Micro Stand</h1>
          <p className="text-muted-foreground mb-6">
            A pocket-sized folding phone tripod with a spring-loaded clamp, made to sit on a desk or table for photos, video, and calls.
          </p>

          <LivePrice url={AMAZON} className="mb-3" />

          <div className="mb-6">
            <a href={AMAZON} rel="nofollow sponsored noopener noreferrer" className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md">
              VIEW ON AMAZON
            </a>
          </div>

          <div className="mb-10 flex justify-center">
            <ProductPhoto url={AMAZON} fallback={IMAGE} alt="JOBY GripTight ONE Micro Stand" />
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">What it is</h2>
          <p className="text-muted-foreground mb-4">
            The GripTight ONE Micro Stand is JOBY&apos;s compact, foldable smartphone tripod. The listing describes a universal spring-loaded phone holder, a metal folding base with gripping feet, and a positioning ball head. It is designed to fit most phones with or without a case. Confirm the clamp width on the listing if your phone is unusually wide or in a bulky case.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">How people use it</h2>
          <p className="text-muted-foreground mb-4">
            Fold it out on a table for a video call, a self-timer photo, or a recipe while you cook. It is a mini tabletop stand, not a tall camera tripod, so it works best on a flat, stable surface. The ball head lets you tilt the phone for portrait or landscape.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Strengths and limitations</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
            <li>From a known camera-accessory brand</li>
            <li>Folds small and includes a phone clamp</li>
            <li>Ball head for portrait or landscape</li>
          </ul>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-10">
            <li>Tabletop height only — it will not replace a full-size tripod</li>
            <li>Very large phones in thick cases may need a width check</li>
          </ul>

          <AmazonDealBox productName="JOBY GripTight ONE Micro Stand" href={AMAZON} />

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
