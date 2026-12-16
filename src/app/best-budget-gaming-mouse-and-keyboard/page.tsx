import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-budget-gaming-mouse-and-keyboard";
const SEO_TITLE = "Best Budget Mouse and Keyboard in 2026: Keychron M6, B1 Pro and V6 Max";
const TITLE = "Best Budget Gaming Mouse and Keyboard in 2026";
const DESCRIPTION =
  "Budget mice and keyboards in 2026: the Keychron M6 wireless mouse, the slim Keychron B1 Pro and the full-size Keychron V6 Max, compared by sensor, switches and connection. Check today's price.";
const IMG = illustrationPath("gadget");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gadget" });
}

const products: RoundupProduct[] = [
  {
    id: "keychron-m6",
    name: "Keychron M6 Wireless",
    label: "Best mouse",
    asin: "AE-KEYCHRON-M6",
    url: ali("AE-KEYCHRON-M6"),
    why: "A light right-handed mouse with a 26,000 DPI PixArt sensor and three ways to connect.",
    specs: [
      ["Sensor", "PixArt 3395, up to 26,000 DPI"],
      ["Connection", "2.4GHz, Bluetooth 5.1, wired"],
      ["Weight", "78g (2.75 oz)"],
      ["Polling rate", "Up to 1,000Hz"],
    ],
    body: [
      "PCWorld says it is hard to think of a better value gaming mouse, praising the smooth, accurate 26K optical sensor, the light chassis and tri-mode connectivity. It weighs 78g, which PCWorld calls remarkably light for a mouse with a thumb rest.",
      "The box includes both a USB-A and a USB-C 2.4GHz receiver, which PCWorld found handy with a laptop. A button behind the wheel switches between standard and free-spinning infinite scroll.",
      "The limit is polling rate. PCWorld notes the M6 tops out at 1,000Hz, while some competitive players now want 4K or 8K. For most games that is not a problem. The buttons use Huano switches rated for up to 80 million clicks.",
    ],
    cons: [
      "1,000Hz polling rate, not 4K or 8K",
      "Right-handed shape",
    ],
    skip: "you are left-handed, or you play competitive shooters and want a higher polling rate.",
  },
  {
    id: "keychron-b1-pro",
    name: "Keychron B1 Pro",
    label: "Best slim keyboard",
    asin: "AE-KEYCHRON-B1-PRO",
    url: ali("AE-KEYCHRON-B1-PRO"),
    why: "A compact, low-profile keyboard with scissor switches and a battery rated at 1,200 hours.",
    specs: [
      ["Switches", "Scissor"],
      ["Connection", "2.4GHz, Bluetooth 5.2, USB-C wired"],
      ["Battery (Keychron rating)", "1,200 hours"],
      ["Backlight", "None"],
    ],
    body: [
      "Tom's Guide calls the B1 Pro a cheap and low-key device with bouncy scissor-switch keys and satisfying tactile feedback. PCWorld and WIRED both highlight the battery: Keychron claims up to 1,200 hours.",
      "It connects over 2.4GHz, Bluetooth or USB-C. Tom's Guide lists a 1,000Hz polling rate over 2.4GHz and wired, and 90Hz over Bluetooth.",
      "The drawbacks are the lack of a backlight, which WIRED says can cause eye strain in the dark, and looks that Tom's Guide calls cheap, including the cable and the 2.4GHz dongle. It is also heavier than you might expect for an ultra-slim keyboard, at about 15 ounces.",
    ],
    cons: [
      "No backlight",
      "Cheap-looking cable and dongle, per Tom's Guide",
    ],
    skip: "you type in the dark, or you want the feel of mechanical switches.",
  },
  {
    id: "keychron-v6-max",
    name: "Keychron V6 Max",
    label: "Best mechanical keyboard",
    asin: "AE-KEYCHRON-V6-MAX",
    url: ali("AE-KEYCHRON-V6-MAX"),
    why: "A full-size mechanical keyboard with hot-swappable switches and plenty of customisation.",
    specs: [
      ["Switches", "Gateron Jupiter Red, Brown or Yellow, hot-swappable"],
      ["Connection", "2.4GHz, Bluetooth, wired"],
      ["Layout", "Full size"],
      ["Build", "Hardened ABS plastic"],
    ],
    body: [
      "TechRadar praises the V6 Max for general typing, even at speed, and for how far it can be customised, from swapping keycaps to remapping keys in the app. It comes with a keycap and switch puller, a screwdriver and spare keys.",
      "The body is hardened ABS plastic rather than aluminium, and TechRadar calls it heavy and not suited to portability. It is a full-size board, so it needs desk space.",
      "Keychron claims a 1,000Hz polling rate. TechRadar says it should handle competitive gaming but is not strictly designed for it.",
    ],
    cons: [
      "Heavy and large",
      "Plastic body",
    ],
    skip: "you want a small keyboard or one you can carry around.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Gaming"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the Keychron M6 is the mouse to buy: light, accurate and able to connect three ways. Pair it with the Keychron B1 Pro if you want a slim, quiet keyboard, or the Keychron V6 Max if you want mechanical switches and a full-size layout."
      intro={[
        "This guide used to cover the Logitech G305, Logitech G203 and Corsair K55 Core TKL. I found no genuine brand-store listing for those on AliExpress, so it now covers Keychron products sold by Keychron's own store there.",
        "I haven't used these. Details come from PCWorld, Tom's Guide, WIRED and TechRadar, and I name the source where it matters.",
      ]}
      hero={{ src: IMG, alt: "Budget mouse and keyboard buying guide" }}
      tableTitle="Keychron M6, B1 Pro and V6 Max compared"
      tableColumns={["Connection"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "The short answer",
        why: "My read",
        skip: "Not for you if",
        verdict: "If I had to choose",
        method: "Where the details come from",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          I kept only products sold by Keychron's own AliExpress store. Details come from the reviews named in each section. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      buyingGuide={{
        heading: "What to decide first",
        points: [
          { title: "Mechanical or slim?", body: "The V6 Max has mechanical switches and a heavier feel. The B1 Pro uses scissor switches and is quieter and thinner." },
          { title: "Desk space", body: "The V6 Max is full size. The B1 Pro is compact." },
          { title: "Connection", body: "All three offer 2.4GHz, Bluetooth and a cable, so they work with a desktop, a laptop or a tablet." },
        ],
      }}
      verdict={[
        "Get the Keychron M6 as the mouse.",
        "Add the B1 Pro for quiet typing, or the V6 Max if you want mechanical keys.",
      ]}
      faqTitle="Questions people ask before buying"
      faq={[
        { q: "Is the Keychron M6 good for gaming?", a: "PCWorld thinks it is a great value gaming mouse. It polls at up to 1,000Hz, which is fine for most players." },
        { q: "Does the B1 Pro have a backlight?", a: "No. WIRED notes the lack of a backlight." },
        { q: "Can I swap the switches on the V6 Max?", a: "Yes. TechRadar describes it as customisable, and it ships with a switch puller." },
      ]}
      topics={["gaming", "deals"]}
    />
  );
}
