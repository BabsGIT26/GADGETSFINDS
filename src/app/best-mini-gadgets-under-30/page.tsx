import type { Metadata } from "next";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-mini-gadgets-under-30";
const SEO_TITLE = "Best Tech Gadgets Under $30 in 2026";
const TITLE = "Best Tech Gadgets Under $30 in 2026: Small Gadgets Worth Buying";
const DESCRIPTION =
  "The best tech gadgets under $30 in 2026: an Anker 45W charger, a 5-in-1 USB-C hub, 100W cables and the Galaxy SmartTag2, all useful every week. Check prices.";
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gadget" });
}

const products: RoundupProduct[] = [
  {
    id: "anker-nano-45w",
    name: "Anker Nano Charger 45W with 6 ft USB-C cable",
    label: "Best overall",
    url: amz("B0DPKRC84P"),
    why: "A proper 45W charger, with the cable already in the box.",
    specs: [
      ["What it does", "Charges a phone, tablet or thin laptop"],
      ["Key spec", "45W USB-C with PPS, folding US plug"],
      ["Watch out", "One port; US prongs"],
    ],
    body: [
      "Everyone has a drawer of old 5W blocks. This is the one to replace them with. It's Anker's A2692: up to 45W from a single USB-C port, PPS support for phones that negotiate their own voltage, and a folding plug. Anker lists the charger at 2.11 ounces and the 6-foot cable at 2.05 ounces, and the input range is wide enough to work abroad with a plug adapter.",
      "A detail from Anker's own listing is worth knowing if you own a Samsung. The Galaxy S22 through S24 models need a 5A cable for Super Fast Charging, while the S25 and S25 Ultra take either 3A or 5A. So look at what's printed on the cable if that speed matters to you. Warranty is 18 months, per Anker.",
    ],
    skip: "you want to charge two things at once. There's one port, full stop.",
    image: illustrationPath("charger"),
  },
  {
    id: "anker-5-in-1-hub",
    name: "Anker 5-in-1 USB-C Hub (4K HDMI)",
    label: "Best for laptops",
    url: amz("B0CH9JN4R4"),
    why: "Gives a thin laptop an HDMI port and three USB ports.",
    specs: [
      ["What it does", "HDMI and USB ports for a laptop"],
      ["Key spec", "4K HDMI (30Hz on Anker's 332 spec), 3 x 5Gbps data, 85W pass-through"],
      ["Watch out", "Not for a 60Hz 4K monitor; no charger included"],
    ],
    body: [
      "A thin laptop with two USB-C ports runs out of room the moment you add a monitor and a mouse. This hub adds HDMI, one USB-C data port and two USB-A ports, all at 5Gbps, and passes up to 85W of charging through from your own charger.",
      "Here's the catch I'd flag before you click. The spec for Anker's 332 5-in-1 hub, which is what this listing matches, is HDMI 1.4 with 4K capped at 30Hz. That's fine for a TV, a projector or slides. For a daily 4K monitor it'll feel choppy when you move the mouse, so a 1080p or 1440p screen is a better match. Compare the model on the listing to be sure.",
    ],
    skip: "you want 4K at 60Hz, Ethernet or an SD reader. That's a bigger and more expensive dock.",
    image: illustrationPath("hub"),
  },
  {
    id: "anker-100w-cable-2-pack",
    name: "Anker 333 USB-C to USB-C Cable, 100W, 6 ft (2-pack)",
    label: "Best spare cable",
    url: amz("B09LCJPZ1P"),
    why: "Two braided 100W cables, the sort you'll actually use.",
    specs: [
      ["What it does", "Charges and syncs USB-C devices"],
      ["Key spec", "100W, 6 ft, nylon braid, lifetime warranty (Anker)"],
      ["Watch out", "No video output; USB 2.0 data speed"],
    ],
    body: [
      "The cable that came with your phone will fray first. Two 6-foot nylon-braided cables rated at 100W won't be the bottleneck for a phone or a laptop charger, and Anker backs them with a lifetime warranty. They're also long enough to reach a bed or a couch.",
      "I'd call them cables for power, not for everything. Data moves at USB 2.0 speed and there's no video, so they're wrong for external SSDs or monitors.",
    ],
    skip: "you want a cable for a monitor or a fast drive. Look for one that lists DisplayPort Alt Mode or a USB 3 or 4 speed.",
    image: illustrationPath("cable"),
  },
  {
    id: "galaxy-smarttag2",
    name: "Samsung Galaxy SmartTag2 (1 pack)",
    label: "Best for Galaxy phones",
    url: amz("B0CCBXRYRC"),
    why: "Finds keys or a bag, but only with a Samsung phone.",
    specs: [
      ["What it does", "Finds keys and bags via SmartThings Find"],
      ["Key spec", "Bluetooth + UWB, IP67, up to 500 days of battery (Samsung)"],
      ["Watch out", "Galaxy only; not GPS; CR2032 not included"],
    ],
    body: [
      "On a compatible Galaxy phone, ultra-wideband can point you right at the tag when it's in the room. Further away, other Galaxy phones nearby update its location on a map, the same idea as Apple's Find My. Android Police reported Samsung's figures at up to 500 days of battery in normal mode and up to 700 in Power Saving Mode. IP67 means rain and a damp bag are fine.",
      "There's no GPS inside, so the map only updates when someone with a Galaxy phone walks past. That matters in a rural area. And it doesn't include the CR2032 coin cell, so add one to your order.",
    ],
    skip: "you carry an iPhone. Buy an AirTag, and avoid third-party tags that put Find My in the title.",
    image: illustrationPath("tracker"),
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Gadgets under $30"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="The best tech gadgets under $30 are the boring ones you use every week. My top pick is the Anker Nano 45W charger with a cable in the box. Add the 5-in-1 USB-C hub if your laptop is short of ports, a two-pack of 100W cables as spares, and the Galaxy SmartTag2 if you carry a Samsung phone and keep losing your keys."
      intro={[
        "Four small things, all from brands that will answer an email if something breaks, all aimed at a budget under $30. Prices at this level move by a few dollars, so check the pack size and the live price. I left out unbranded power banks with impossible capacity claims, and trackers that imitate AirTags.",
      ]}
      hero={{ src: illustrationPath("gadget"), alt: "Tech gadgets under $30" }}
      tableTitle="Tech gadgets under $30 compared"
      tableColumns={["What it does", "Key spec", "Watch out"]}
      products={products}
      labels={{
        quick: "In short",
        why: "Why it made the cut",
        skip: "Why I'd pass",
        verdict: "If you only buy one",
        method: "Where the facts come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          Anker's spec pages, Samsung's published figures as reported by Android Police, and third-party spec listings for the hub. That's the whole evidence base. For the longer explanation, see{" "}
          <a href="/how-we-research" className={link}>how we research</a>.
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
        heading: "What makes a $30 gadget worth buying",
        points: [
          { title: "It solves a weekly problem", body: "Charging, plugging in a monitor, finding your keys. If a gadget's only job is looking clever, it'll be in a drawer within a month." },
          { title: "The numbers are on the page", body: "Wattage, ports, phone compatibility. When a listing dodges numbers, I'd dodge the listing." },
          { title: "The brand will still exist next year", body: "A lifetime warranty means little if the seller disappears. Stick to known names sold by Amazon or the maker." },
          { title: "Pack size", body: "A four-pack of trackers isn't a $30 gadget even if each tag is cheap. Check the quantity." },
        ],
      }}
      verdict={[
        "Buy the Anker Nano 45W charger. Everything else is situational.",
        "Add the cable two-pack when yours starts to fray, the hub if a monitor port is what you're missing (and you can live with 30Hz at 4K), and the SmartTag2 only with a Galaxy phone. Put a CR2032 in the same order.",
      ]}
      faqTitle="Cheap gadget questions"
      faq={[
        { q: "What's a good tech gift under $30?", a: "A fast charger, a spare braided cable or a USB-C hub. Nearly everyone uses them. Skip trackers unless you know which phone the person has." },
        { q: "Is a cheap Bluetooth tracker as good as an AirTag?", a: "No. Third-party tags with Find My in the title aren't AirTags, and the SmartTag2 here only works with Samsung phones and has no GPS." },
        { q: "Will a 100W USB-C cable connect a monitor?", a: "Not these. They charge, and they move data at USB 2.0 speed, but carry no video." },
        { q: "Is the 45W charger enough for a laptop?", a: "For a thin USB-C laptop, yes, though it'll charge slowly under load. A gaming laptop or a 16-inch MacBook Pro needs far more." },
      ]}
      dealBox={{ productName: "Mini Gadgets and Phone Accessories", href: `https://www.amazon.com/s?k=usb+c+charger+hub+cable&tag=${TAG}` }}
    />
  );
}
