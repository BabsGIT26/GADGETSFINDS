import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-mini-gadgets-under-30";
const SEO_TITLE = "Best Mini Gadgets in 2026: Chargers, Hubs, Cables and Trackers";
const TITLE = "Best Mini Gadgets in 2026";
const DESCRIPTION =
  "Small tech gadgets worth buying in 2026: a Baseus 45W GaN charger, the UGREEN Uno 6-in-1 hub, a UGREEN 100W USB-C cable and a UGREEN tracker card. Check today's price.";
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gadget" });
}

const products: RoundupProduct[] = [
  {
    id: "baseus-45w-gan",
    name: "Baseus 45W GaN Charger",
    label: "Best overall",
    asin: "AE-BASEUS-45W-GAN",
    url: ali("AE-BASEUS-45W-GAN"),
    why: "A small 45W USB-C charger for phones, tablets and thin laptops.",
    specs: [
      ["What it does", "Charges a phone, tablet or thin laptop"],
      ["Key spec", "45W USB-C, GaN"],
      ["Watch out", "Check the plug type on the listing"],
    ],
    body: [
      "A 45W USB-C charger is the gadget most people actually use every day. The listing for this Baseus charger is in Baseus's own store and has more than 20,000 sales.",
      "I could not confirm from the listing title which Baseus 45W model it is, so I am not quoting model-specific specs here. Gizmochina reviewed the Baseus PicoGo 45W and found it stayed barely warm and supported PD 3.0, QC 3.0 and PPS, but that may be a different model, so treat it as background only.",
    ],
    skip: "you want to charge two devices at once from one charger. Check the number of ports on the listing.",
    image: illustrationPath("charger"),
  },
  {
    id: "ugreen-uno-6-in-1-hub",
    name: "UGREEN Uno 6-in-1 USB-C Hub",
    label: "Best hub",
    asin: "AE-UGREEN-UNO-6IN1-HUB",
    url: ali("AE-UGREEN-UNO-6IN1-HUB"),
    why: "Adds HDMI, fast USB ports and pass-through charging to a laptop with one USB-C port.",
    specs: [
      ["What it does", "Adds HDMI, USB-A and USB-C ports"],
      ["Key spec", "4K HDMI, 10 Gbps USB ports, PD pass-through"],
      ["Watch out", "Robot-style LED face is a matter of taste"],
    ],
    body: [
      "9to5Toys lists the ports: one 4K-ready HDMI 2.0 port, two 10 Gbps USB-C ports, two 10 Gbps USB-A ports and a USB-C PD port. It says pass-through charging supports up to 85W, with 15W kept for the hub itself.",
      "Absolute Geeks measured about 800 MB/s from a Samsung T7 on a USB-A port and says 4K at 60Hz over HDMI was stable on a MacBook Pro. The hub is part of UGREEN's Uno series, which is styled like small robots with an LED face.",
    ],
    skip: "you need more than one display output or an Ethernet port.",
    image: illustrationPath("hub"),
  },
  {
    id: "ugreen-100w-cable",
    name: "UGREEN 100W USB-C to USB-C Cable",
    label: "Best cable",
    asin: "AE-UGREEN-100W-CABLE",
    url: ali("AE-UGREEN-100W-CABLE"),
    why: "A 100W charging cable that also carries fast data.",
    specs: [
      ["What it does", "Charges and moves data"],
      ["Key spec", "100W power delivery"],
      ["Watch out", "Check the length on the listing"],
    ],
    body: [
      "Can Buy or Not reviewed a UGREEN 100W USB-C cable and lists 100W power delivery, 4K video output support and transfer speeds up to 10 Gbps. It moved a 5.25GB file to an SSD in about 6 seconds.",
      "The listing title says PD 100W, but I could not confirm the data speed of this exact cable, so check the listing details if you need video or fast transfers.",
    ],
    skip: "you only charge a phone and any cheap cable will do.",
    image: illustrationPath("cable"),
  },
  {
    id: "ugreen-finder-card",
    name: "UGREEN Smart Finder Tracker Card",
    label: "Best tracker",
    asin: "AE-UGREEN-FINDER-CARD",
    url: ali("AE-UGREEN-FINDER-CARD"),
    why: "A card-shaped tracker that slips into a wallet.",
    specs: [
      ["What it does", "Helps find a wallet or bag"],
      ["Key spec", "Card shape, listed as dual system"],
      ["Watch out", "Check which phones it works with"],
    ],
    body: [
      "This is a card-shaped tracker, so it fits in a wallet where a round tag is awkward. The listing title says dual system, which suggests it works with more than one finding network, but I could not confirm that.",
      "Cult of Mac and iGeeksBlog reviewed UGREEN's square Smart Finder and say it works only with Apple Find My, uses a replaceable CR2032 battery rated for about two years, and has no ultra-wideband for directional finding. The card may differ, so check the listing for phone compatibility before buying.",
    ],
    skip: "you cannot confirm from the listing that it works with your phone.",
    image: illustrationPath("tracker"),
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Gadgets"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the Baseus 45W GaN charger is the mini gadget to buy first. Add the UGREEN Uno 6-in-1 hub if your laptop is short of ports, the UGREEN 100W cable when yours wears out, and the UGREEN tracker card if you lose your wallet."
      intro={[
        "This guide used to cover Anker chargers, hubs and cables and the Samsung SmartTag2. I found no genuine brand-store listing for those on AliExpress, so it now covers Baseus and UGREEN products sold by their own stores there. The web address still says under $30, but I no longer promise a price.",
        "I haven't used these products. Details come from the reviews named in each section, and I say where a detail could not be confirmed.",
      ]}
      hero={{ src: illustrationPath("gadget"), alt: "Mini gadgets buying guide" }}
      tableTitle="Four small gadgets compared"
      tableColumns={["What it does", "Key spec"]}
      products={products}
      labels={{
        quick: "The short answer",
        why: "My read",
        skip: "Not for you if",
        verdict: "If I had to choose",
        method: "Where the details come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I kept only products sold by Baseus's and UGREEN's own AliExpress stores. Details come from the reviews named in each section. All of it is desk research. See{" "}
          <a href="/how-we-research" className={link}>how we research</a> for more.
        </p>
      }
      extra={[
        {
          id: "bigger-gadgets",
          heading: "If you have a bigger budget",
          body: [
            <>
              Two pricier gadgets I've written up are the{" "}
              <a href="/flashforge-creator-5" className={link}>Flashforge Creator 5</a>, a four-toolhead 3D printer for multi-color prints, and the{" "}
              <a href="/sensibo-sky" className={link}>Sensibo Sky</a>, which gives an air conditioner with a remote Wi-Fi and voice control.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "What makes a small gadget worth buying",
        points: [
          { title: "It solves a weekly problem", body: "Charging, plugging in a monitor, finding your keys. If a gadget's only job is looking clever, it'll be in a drawer within a month." },
          { title: "The numbers are on the page", body: "Wattage, ports, phone compatibility. When a listing dodges numbers, I'd dodge the listing." },
          { title: "Buy from the brand's store", body: "Every product here is sold by the brand's own AliExpress store, which lowers the risk of getting a copy." },
        ],
      }}
      verdict={[
        "Buy the Baseus 45W charger first. Everything else is situational.",
        "Add the hub if a monitor port is what you're missing, the cable when yours frays, and the tracker card if you lose your wallet.",
      ]}
      faqTitle="Small gadget questions"
      faq={[
        { q: "What's a good tech gift?", a: "A fast charger, a spare cable or a USB-C hub. Nearly everyone uses them." },
        { q: "Does the UGREEN tracker card work with Android?", a: "I could not confirm that. Check the listing for supported phones before buying." },
        { q: "Is a 45W charger enough for a laptop?", a: "For a thin USB-C laptop, usually yes, though it can charge slowly under load. Larger laptops need more." },
      ]}
      topics={["deals", "mobile"]}
    />
  );
}
