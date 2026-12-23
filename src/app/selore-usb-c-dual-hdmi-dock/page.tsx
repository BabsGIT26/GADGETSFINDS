import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Header from "@/components/common/Header";
import { ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AliExpressDealBox from "@/components/common/AliExpressDealBox";
import CommentSection from "@/components/comments/CommentSection";
import { FaqJsonLd } from "@/components/common/GuideFaq";
import { ALIEXPRESS_DISCLOSURE, ali } from "@/lib/aliexpress";

const PATH = "/selore-usb-c-dual-hdmi-dock";
const ASIN = "AE-BASEUS-DUAL-HDMI-10IN1";
const URL = ali(ASIN);

const TITLE = "Baseus Dual HDMI 10-in-1 USB-C Hub: Ports, Displays and Limits";
const DESCRIPTION =
  "Baseus USB-C hub with dual HDMI, gigabit Ethernet, 100W charging, USB and SD slots. What it connects, which computers can drive two screens, and where it falls short. Check today's price on AliExpress.";

const FAQ = [
  {
    q: "Can I run two different screens?",
    a: "Only if your computer supports two external displays. MakeUseOf says the hub can run two 4K monitors as extended displays, but notes that iPads, Samsung DeX and some MacBook Air models are limited to one external screen.",
  },
  {
    q: "Will it charge my laptop?",
    a: "Yes, through the USB-C PD port, which MakeUseOf lists as PD100. The charger and cable aren't necessarily included, so check the listing.",
  },
  {
    q: "Is there Ethernet?",
    a: "Yes. MakeUseOf lists a 1 Gbps RJ45 port.",
  },
  {
    q: "How do I know if my laptop's USB-C port carries video?",
    a: "MakeUseOf says the hub's indicator blinks once if the connected device cannot send video over USB-C, and stays lit if it can.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    kind: "hub",
  });
}

export default function Page() {
  return (
    <>
      <Header />
      <article className="min-h-screen bg-background site-pad-top">
        <div className="container mx-auto px-4 pb-10 max-w-3xl">
          <p className="text-xs md:text-sm text-foreground mb-6">
            Disclosure: {ALIEXPRESS_DISCLOSURE}
          </p>

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Laptops</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-2">
            {TITLE}
          </h1>
          <p className="text-sm text-muted-foreground mb-8">By <a href="/about-us#author" className="underline">Gadgets Finds Editorial Team</a></p>

          <p className="text-muted-foreground mb-4">
            This page used to cover the Selore USB-C dual HDMI dock. I found no Selore listing from a genuine
            brand store on AliExpress, so it now covers a dual HDMI hub that Baseus sells through its own store
            there: the Baseus USB-C hub with dual HDMI, listed as 10-in-1. Check your computer before anything
            else, because whether two monitors show two different desktops depends on the laptop, not only on the hub.
          </p>

          <div className="w-full flex justify-center py-6 mb-10">
            <ProductPhoto
              asin={ASIN}
              fallback={illustrationPath("hub")}
              alt="Illustration of a USB-C hub"
            />
          </div>

          <p className="text-muted-foreground mb-6">
            MakeUseOf reviewed the Baseus Metal Gleam Series II 10-in-1, which has two HDMI ports. The listing
            title says dual HDMI 10-in-1, but I could not confirm it is the same model, so treat the details
            below as a guide and check the listing.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">What's on it</h2>
          <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
            <li>Two HDMI ports: MakeUseOf lists one at up to 4K 120Hz and one at up to 4K 60Hz.</li>
            <li>A USB-C power delivery port listed as PD100.</li>
            <li>One USB-A 3.2 port and one USB-C 3.2 port with 10 Gbps speeds, plus two USB-A 2.0 ports.</li>
            <li>SD and microSD slots, and a 1 Gbps Ethernet port.</li>
          </ul>
          <p className="text-muted-foreground mb-6">
            MakeUseOf notes that the USB-C 3.2 data port does not carry video, so displays use the HDMI ports,
            and that the PD port does not transfer data. The hub weighs 134g and has a metal body with a short
            braided cable.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Two screens: it depends on the computer</h2>
          <p className="text-muted-foreground mb-4">
            MakeUseOf says the hub can output two 4K 60Hz displays as extended screens when the computer supports
            two external displays. It also says all iOS devices are limited to a single external screen, that
            Samsung DeX outputs only one, and that the M1 and 15-inch M2 MacBook Air can use only one external
            display even though the hub has two HDMI ports.
          </p>
          <p className="text-muted-foreground mb-6">
            So look up how many external displays your laptop supports before buying. If it supports one, the
            second HDMI port won't give you a second independent desktop.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Where it falls short</h2>
          <ul className="list-disc pl-6 text-muted-foreground mb-8 space-y-2">
            <li>Some computers can drive only one external display.</li>
            <li>The USB-C data port cannot output video.</li>
            <li>MakeUseOf thinks it is overkill for everyday users who don't attach many accessories.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-3">Questions people ask</h2>
          <FaqJsonLd items={FAQ} />
          <div className="mb-8 space-y-6">
            {FAQ.map((item) => (
              <div key={item.q}>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">My take</h2>
          <p className="text-muted-foreground mb-8">
            I'd look at this hub for a laptop that supports two external displays and needs Ethernet, card slots
            and charging through one cable. If your computer supports only one external screen, a smaller hub is enough.
          </p>

          <AliExpressDealBox productName="Baseus dual HDMI 10-in-1 USB-C hub" href={URL} />

          <CommentSection articleSlug="selore-usb-c-dual-hdmi-dock" />
        </div>
      </article>
      <Footer />
    </>
  );
}
