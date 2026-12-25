import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-ps5-accessories-2026";
const SEO_TITLE = "Best PS5 Accessories 2026: Cooling & SSD";
const TITLE = "Best PS5 Accessories Worth Buying in 2026";
const DESCRIPTION =
  "The best PS5 accessories in 2026: cooling stand with a fan dock, WD_BLACK SN850P SSD, DualSense Edge and a charger, ranked by what to buy first. Shop now.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "controller" })), robots: { index: false, follow: true } };
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

const products: RoundupProduct[] = [
  {
    id: "wd-black-sn850p",
    name: "WD_BLACK SN850P 2TB NVMe SSD with heatsink (PS5 licensed)",
    label: "Best upgrade",
    asin: "B0C47ZX1WB",
    url: ali("B0C47ZX1WB"),
    why: "The first thing I'd buy if you keep deleting games to make room.",
    specs: [
      ["Priority", "High (original PS5 and Slim)"],
      ["What it adds", "2TB for PS5 games, 7,300 MB/s read"],
      ["Fits", "PS5, PS5 Slim, PS5 Pro"],
    ],
    body: [
      "The original PS5 leaves roughly 667GB for games, and modern releases routinely take 100GB or more each. That's a handful of titles before you're deleting something. PS5 games won't run from a USB drive, so an M.2 SSD in the expansion slot is the real fix.",
      "Sony's rules for those drives are strict. It asks for PCIe Gen4 x4, recommends 5,500 MB/s or faster reads, and caps the size with cooler at 25mm wide and 11.25mm tall. Western Digital's data for this model lists a 9.89mm heatsink, up to 7,300 MB/s, 1,200TBW and a five-year warranty, so it clears every line with room to spare. It's also PlayStation-licensed, which means you don't have to read compatibility forums to feel safe.",
      "The slot is under a cover plate on the console. You remove the cover, seat the drive, screw it in and format it on first boot.",
    ],
    skip: "you own a PS5 Pro and haven't filled its 2TB drive. That's the one person who can wait.",
    image: illustrationPath("ssd"),
  },
  {
    id: "dualsense-edge",
    name: "Sony DualSense Edge wireless controller",
    label: "Best controller",
    asin: "B0BSYFB99D",
    url: ali("B0BSYFB99D"),
    why: "Back buttons, trigger stops and replaceable sticks, with a battery you'll feel.",
    specs: [
      ["Priority", "Medium"],
      ["What it adds", "2 back buttons, trigger stops, swappable stick modules"],
      ["Fits", "PS5 and PS5 Pro; PC over USB or Bluetooth"],
    ],
    body: [
      "Sony's own page highlights remappable buttons, adjustable stick sensitivity and dead zones, trigger dead zones, and quick profile swaps through the Fn button. Reviewers add the physical details: replaceable stick modules, two back paddles, and a case.",
      "The downside is not subtle. Wirecutter tested the battery and found the Edge dropped about two-thirds of its charge in three and a half hours. It also weighs more, roughly 320 to 335g in different reviews against 280g for a standard DualSense. Plan on charging it every day or two, and it doesn't make much sense without a charging dock.",
      "The stick modules are the strongest argument. Drift is the most common complaint about controllers in general, and a swap beats buying another pad. The linked listing is the white controller sold new.",
    ],
    skip: "a normal DualSense already feels fine. The extra weight and shorter battery are real costs.",
    image: illustrationPath("controller"),
  },
  {
    id: "pulse-elite",
    name: "Sony PULSE Elite wireless headset",
    label: "Best headset",
    asin: "B0CMDH9M5W",
    url: ali("B0CMDH9M5W"),
    why: "Planar magnetic drivers, PlayStation Link, and no noise cancelling.",
    specs: [
      ["Priority", "High (if you play with headphones)"],
      ["What it adds", "Planar drivers, retractable mic, about 30 hours (Sony)"],
      ["Fits", "PS5, PlayStation Portal, PC and Mac via PlayStation Link"],
    ],
    body: [
      "Sony says the Elite uses planar magnetic drivers and a lossless wireless link. WIRED lists 30-plus hours of battery and likes the included charging hanger. SoundGuys lists Bluetooth 5.3, a 2.4GHz dongle and a 3.5mm wired option too.",
      "What it doesn't have is ANC. Rtings found it's bad at blocking noise and can't reduce low rumble at all. That's fine for a quiet room, but an odd thing to pay for if you wanted something to wear on a commute.",
      "Check the listing says PULSE Elite and not the Pulse 3D, which is an older headset with a shorter battery.",
    ],
    skip: "you want noise cancelling, or you've already got a comfortable headset you like.",
    image: illustrationPath("headphones"),
  },
  {
    id: "dualsense-charging-station",
    name: "Sony DualSense Charging Station (CFI-ZDS1)",
    label: "Best value",
    asin: "B08HHFKMXB",
    url: ali("B08HHFKMXB"),
    why: "Two controllers on a dock instead of two cables.",
    specs: [
      ["Priority", "Medium"],
      ["What it adds", "Charges 2 controllers in about 3 hours"],
      ["Fits", "DualSense and DualSense Edge"],
    ],
    body: [
      "Dull and effective. Sony lists it for DualSense and DualSense Edge controllers, two at a time, with click-in contacts. Android Central put charge time at about three hours. It runs from its own adapter, so your console's USB ports don't get used up.",
    ],
    skip: "you only use one controller and already leave a cable by the couch.",
    image: illustrationPath("controller"),
  },
  {
    id: "ps5-vertical-stand",
    name: "PlayStation Vertical Stand (CFI-ZVS1)",
    label: "Best for upright setups",
    asin: "B0CL5GJDVY",
    url: ali("B0CL5GJDVY"),
    why: "A small, cheap stand that stops an upright console from tipping.",
    specs: [
      ["Priority", "Low to medium"],
      ["What it adds", "A screwed-in base for vertical placement"],
      ["Fits", "Original PS5, PS5 Slim, PS5 Pro"],
    ],
    body: [
      "Digital Foundry noted that the Pro ships without a stand, and Sony sells this one for PS5 and PS5 Pro consoles. The point is stability: a console standing up on a narrow shelf is easy to knock over, and a cat can do it.",
      "If your console lies flat, you don't need it. Many people don't.",
    ],
    skip: "your console sits horizontally, or you already have the stand that came with it.",
    image: illustrationPath("console"),
  },
  {
    id: "cooling-station",
    name: "PS5 cooling station with controller charger",
    label: "Best all-in-one base",
    asin: "B0CXSWDHM6",
    url: ali("B0CXSWDHM6"),
    why: "A stand, a fan and two controller docks on one base.",
    specs: [
      ["Priority", "Optional"],
      ["What it adds", "3-speed fan, 2 DualSense docks, 3 USB ports"],
      ["Fits", "Original, Slim and Pro, disc or digital (per listing)"],
    ],
    body: [
      "A third-party base that bundles a stand, a fan and two docks for standard DualSense controllers. It's a convenience product. I wouldn't buy it to cure overheating, because clearing space around the vents helps more than a small fan, and Sony designed the console's own cooling.",
      "The practical hole is the Edge: according to the listing it charges standard DualSense controllers only, so Edge owners should look at Sony's dock instead.",
    ],
    skip: "you own a DualSense Edge, or you're expecting a fan to fix heat problems.",
    image: illustrationPath("console"),
  },
  {
    id: "racing-wheel",
    name: "Logitech G29 Driving Force racing wheel and pedals",
    label: "Best starter racing wheel",
    asin: "B00Z0UWWYC",
    url: ali("B00Z0UWWYC"),
    why: "The old reliable entry wheel, with the limits of its price class.",
    specs: [
      ["Priority", "Optional (racing games)"],
      ["What it adds", "Force feedback, 900° rotation, 3 pedals"],
      ["Fits", "PS5, PS4 and PC"],
    ],
    body: [
      "Logitech lists dual-motor force feedback, 900 degrees of lock-to-lock rotation, stainless steel paddle shifters, a leather-wrapped wheel and three pedals. The gearing is helical, which Logitech calls quiet, but it's still gears, so it feels coarser than a direct-drive wheel.",
      "It's one of the most common first wheels for a reason. Whether a specific game supports it on PS5 is something to check on that game's page before you buy, since not every PS5 title does.",
      "The G920 is the Xbox version, so don't buy that one for this console.",
    ],
    skip: "you know you'll want direct drive eventually. Buy once, not twice.",
    image: illustrationPath("wheel"),
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="PS5"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="Storage first. If your PS5 is full, the WD_BLACK SN850P 2TB is what I'd buy before anything else. After that, the PULSE Elite if you play with headphones, the DualSense Edge if you want back buttons and replaceable sticks, and Sony's charging dock if you have two controllers."
      intro={[
        "Most PS5 accessories are things you could live without. A few change how the console feels every day. I've tried to separate those two groups, and the table below is sorted by priority, not by price.",
        <>
          The console you own matters. The original PS5 leaves about 667GB for games, the Slim ships with 1TB, and the Pro with 2TB. If you haven't picked a console yet, start with the{" "}
          <Link href="/best-gaming-consoles-2026" className={link}>
            console guide
          </Link>
          .
        </>,
      ]}
      hero={{ src: illustrationPath("controller"), alt: "PS5 accessories" }}
      tableTitle="Buy in this order"
      tableColumns={["Priority", "What it adds", "Fits"]}
      products={products}
      labels={{
        quick: "Short list",
        why: "Why I'd buy it",
        buy: "Who it's for",
        skip: "Pass on it if",
        verdict: "My order of operations",
        method: "Where this comes from",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          I haven't used any of these. Storage rules come from Sony, drive numbers from Western Digital's data, and the
          opinions on the controller and headset lean on Wirecutter, WIRED and Rtings, which I name when I quote them.
          Details on the method are on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "dualsense",
          heading: "A second standard DualSense",
          body: [
            "If the PS5 is your family console, a second standard DualSense is the most useful extra. I don't have a buy button for it here because the listing I'd used is gone. Buy one from PlayStation's official store or an authorized seller, and check the title says DualSense, as lookalike controllers show up in search results. The Edge above is the upgrade pick.",
          ],
        },
        {
          id: "skip",
          heading: "Things I'd leave off the shopping list",
          body: [
            "RGB light strips and shell plates change the look, and some cover vents. Clip-on cooling fans mostly add noise. Cheap third-party controllers are a gamble on drift.",
            "USB drives can store PS4 games but can't run PS5 games. And don't stack a second heatsink on an SSD that already has one: Sony's limit is 11.25mm in height and 25mm in width, and that includes the cooler.",
          ],
        },
      ]}
      buyingGuide={{
        heading: "How I'd order the shopping",
        points: [
          { title: "Storage if you're full", body: "Check what's left on the console. If you're deleting games to install new ones, go M.2. If not, skip it." },
          { title: "Audio if you use headphones", body: "A good wireless headset changes every session. If you never wear one, don't buy one." },
          { title: "Controllers by habit", body: "The Edge is for people who'd use back buttons and trigger stops. Everyone else is fine with a regular pad." },
        ],
      }}
      verdict={[
        "SSD if you're full. Headset if you wear headphones. Charging dock if you own two controllers. Everything else, stand, wheel and cooling base, is optional and depends on your room and your games.",
        "The DualSense Edge is the one I'd think hardest about. It's a good controller with a poor battery.",
      ]}
      faqTitle="Quick answers"
      faq={[
        { q: "Can a USB drive run PS5 games?", a: "No. A USB drive can hold PS4 games and parked installs. PS5 games need the internal SSD or an M.2 drive in the expansion slot." },
        { q: "What M.2 SSD works in a PS5?", a: "Sony asks for PCIe Gen4 x4, recommends 5,500 MB/s reads or better, and requires cooling. With the heatsink, the drive can't exceed 25mm in width or 11.25mm in height." },
        { q: "Is the DualSense Edge worth it?", a: "Only if you'll use the back buttons and trigger stops. Wirecutter found it drains faster than a standard controller, and it's heavier." },
        { q: "Does a fan stand fix an overheating PS5?", a: "Probably not. Give the vents room first. A stand with a fan is a tidy-desk accessory more than a cooling fix." },
        { q: "Will a G29 work with my PS5 games?", a: "Logitech lists it for PS5, but support depends on the game. Check the game's page before you buy." },
      ]}
    />
  );
}
