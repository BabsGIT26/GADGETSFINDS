import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-graphics-cards-2026";
const SEO_TITLE = "Best Graphics Cards 2026: RTX 5090 Guide";
const TITLE = "Best Graphics Cards for Gaming in 2026: RTX 50 and Arc";
const DESCRIPTION =
  "The best graphics cards for gaming in 2026: RTX 5090, 5080, 5070 Ti, 5070, 5060 Ti and Intel Arc B580, matched to 1080p, 1440p and 4K. Check today's price.";
const IMG = illustrationPath("gpu");

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gpu" })), robots: { index: false, follow: true } };
}


const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

const products: RoundupProduct[] = [
  {
    id: "rtx-5070-ti",
    name: "ASUS TUF Gaming GeForce RTX 5070 Ti 16GB",
    label: "Best overall",
    asin: "B0DS6WTXGP",
    url: ali("B0DS6WTXGP"),
    why: "16GB of memory and enough speed for high-refresh 1440p, without the 5080 markup.",
    specs: [
      ["Memory", "16GB GDDR7"],
      ["Board power (maker rating)", "300W"],
      ["Best for", "1440p high refresh, 4K with DLSS"],
    ],
    body: [
      "My default pick for most gaming PCs. NVIDIA lists 300W and a 750W power supply as the minimum for the reference design, which is easy to live with. Sixteen gigabytes of GDDR7 is the part that matters long term, since the memory is what runs out first as texture packs grow.",
      "Here's the thing that changed my mind in December. TechSpot's December 2026 pricing update found GPUs sitting about 50 percent above MSRP on average, and the 5080's dollar markup was nearly double the 5070 Ti's. Normally I'd say pay the extra for the 5080 if the gap is small. Right now the gap isn't small, and the Ti is the sensible buy.",
      "This listing is ASUS's TUF partner card. Partner cards are bigger than reference designs, so check your case clearance.",
    ],
    skip: "you play at 1080p, where the card is overkill, or you only care about price and could live with a 5060 Ti.",
  },
  {
    id: "rtx-5060-ti",
    name: "ASUS Prime GeForce RTX 5060 Ti 16GB",
    label: "Best value",
    asin: "B0F4RZDFD5",
    url: ali("B0F4RZDFD5"),
    why: "The 16GB version is the one worth buying in this tier.",
    specs: [
      ["Memory", "16GB GDDR7"],
      ["Board power (maker rating)", "180W"],
      ["Best for", "1080p and 1440p"],
    ],
    body: [
      "If I were building a 1080p or entry 1440p system, this is the card. It draws 180W and NVIDIA's minimum power supply figure is 600W, so most existing PCs can take it without a new supply.",
      "Buy the 16GB version over the 8GB one. The two cards are otherwise the same chip, and 8GB is already a constraint in newer games at high settings. TechSpot's December list shows the 16GB model carrying a higher markup than the 8GB one, which is the real trade-off at the moment. If the gap feels silly to you, the Arc B580 below is worth a look.",
    ],
    skip: "you want 4K. Go up to the 5070 Ti or beyond.",
  },
  {
    id: "rtx-5090",
    name: "ASUS TUF Gaming GeForce RTX 5090 32GB",
    label: "Fastest",
    asin: "B0DS2X13PH",
    url: ali("B0DS2X13PH"),
    why: "NVIDIA's flagship, with 32GB and a power supply requirement to match.",
    specs: [
      ["Memory", "32GB GDDR7"],
      ["Board power (maker rating)", "575W"],
      ["Best for", "4K ray tracing, local AI, heavy video"],
    ],
    body: [
      "The numbers are extreme. NVIDIA lists 575W of board power and a 1,000W minimum power supply, with either four 8-pin cables through an adapter or one 600W PCIe Gen 5 cable. Most buyers underestimate this: you're not just paying for the card, you may need a new power supply, a bigger case and better airflow.",
      "Who actually needs it? People rendering video, running large local AI models that need 32GB, or gaming at 4K with ray tracing and wanting headroom. Everybody else will be happier with a 5070 Ti and the money saved.",
      "Partner cards like this TUF sell above NVIDIA's Founders Edition launch price, so confirm the listing is new and sold by a seller you trust.",
    ],
    skip: "you play at 1440p. You'd be buying headroom you'll never touch.",
  },
  {
    id: "rtx-5080",
    name: "PNY GeForce RTX 5080 16GB Triple Fan",
    label: "Best for 4K under the 5090",
    asin: "B0DYRZZJZ1",
    url: ali("B0DYRZZJZ1"),
    why: "Faster than the 5070 Ti, same 16GB, much higher markup at the moment.",
    specs: [
      ["Memory", "16GB GDDR7"],
      ["Board power (maker rating)", "360W"],
      ["Best for", "4K with DLSS, high refresh 1440p"],
    ],
    body: [
      "This is a speed step up from the 5070 Ti, not a memory step. Both have 16GB. NVIDIA lists 360W and an 850W power supply.",
      "I wouldn't pay the current premium unless you're set on 4K and want every extra frame. TechSpot's December figures put its markup well above the Ti's.",
    ],
    skip: "the 5070 Ti is much cheaper on the day you buy, which right now it is.",
  },
  {
    id: "rtx-5070",
    name: "NVIDIA GeForce RTX 5070 12GB",
    label: "Cheapest 1440p RTX 50",
    asin: "B0F7XHBT13",
    url: ali("B0F7XHBT13"),
    why: "A capable 1440p card with only 12GB.",
    skip: "you plan to keep the card for several years at 1440p. The 16GB 5070 Ti has more headroom.",
    specs: [
      ["Memory", "12GB GDDR7"],
      ["Board power (maker rating)", "250W"],
      ["Best for", "1440p"],
    ],
    body: ["Solid at 1440p today. The worry is memory: 12GB is where new releases are starting to feel it. NVIDIA lists 250W and a 650W supply, which is manageable."],
  },
  {
    id: "rtx-5060-ti-8gb",
    name: "ASUS Dual GeForce RTX 5060 Ti 8GB",
    label: "Tightest budget",
    asin: "B0F7W1KVT3",
    url: ali("B0F7W1KVT3"),
    why: "Only when the 16GB version costs far more.",
    skip: "the 16GB version is close in price. 8GB is already tight in new games.",
    specs: [
      ["Memory", "8GB GDDR7"],
      ["Board power (maker rating)", "180W"],
      ["Best for", "1080p esports"],
    ],
    body: ["Same chip as the 16GB card with half the memory. Fine for esports at 1080p. In big new games at high settings it will run into its limit before the chip does."],
  },
  {
    id: "intel-arc-b580",
    photoAsin: "B0DW9GXBGD",
    name: "Intel Arc B580 12GB",
    label: "Budget alternative",
    why: "12GB at a lower tier than NVIDIA offers, with a CPU caveat.",
    skip: "you play older games, own an older CPU, or want DLSS. Buy NVIDIA instead.",
    specs: [
      ["Memory", "12GB GDDR6"],
      ["Board power (maker rating)", "190W"],
      ["Best for", "1080p and light 1440p"],
    ],
    body: [
      "Intel's Battlemage card launched in December 2024 with 12GB, when rival budget cards had 8GB. TechSpot's October 2025 article makes that point strongly.",
      "The caveat is CPU overhead. TechSpot and others found that the B580 lost performance on older processors, and Intel drivers have since improved it. If you have a CPU from a few generations ago, read a recent benchmark with your exact chip before buying.",
      "There's no store button here because I couldn't find a genuine listing of the Intel Limited Edition or the Sparkle B580.",
    ],
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Graphics cards"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most gaming PCs the RTX 5070 Ti 16GB is the one I'd buy: it handles high-refresh 1440p and entry 4K. The RTX 5060 Ti 16GB is the value pick for 1080p and budget 1440p. The RTX 5090 only makes sense for 4K with ray tracing or local AI that needs 32GB."
      intro={[
        "Buy for your monitor, not for the name on the box. 1080p is a 5060 Ti job. 1440p is 5070 or 5070 Ti territory. 4K starts at the 5070 Ti with DLSS.",
        "But 2026 is a strange year to shop. TechSpot's December update says GPUs average about 50 percent above MSRP across ten regions because memory is scarce, and The Verge reported in February that NVIDIA delayed its RTX 50 Super refresh to prioritize AI chips. Prices on this page come from live listings, so I'm not printing any.",
      ]}
      hero={{ src: IMG, alt: "Graphics card buying guide" }}
      tableTitle="Seven cards, compared by memory and power"
      tableColumns={["Memory", "Board power (maker rating)", "Best for"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "Short list",
        why: "My thinking",
        skip: "Don't buy it if",
        verdict: "What I'd do",
        method: "What I relied on",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          Specs and power numbers come from NVIDIA's comparison page. Market comments cite TechSpot and The Verge by
          name. I haven't benchmarked anything myself, and I'm not the person to tell you an exact frame rate. For the
          approach, see{" "}
          <a href="/how-we-research" className={link}>
            how we research
          </a>
          .
        </p>
      }
      extra={[
        {
          id: "monitor-and-prebuilt-picks",
          heading: "If you're also buying a monitor or a prebuilt",
          body: [
            <>
              The{" "}
              <a href="/samsung-odyssey-g93sc" className={link}>Samsung Odyssey G93SC</a>{" "}
              is a 49-inch ultrawide at 5120 by 1440, 240Hz. In pixels that's about 7.4 million, not far under 4K's 8.3 million, so treat it like a 4K screen when you size the card. If you'd rather not build, the{" "}
              <a href="/msi-aegis-r2" className={link}>MSI Aegis R2</a>{" "}
              is a prebuilt desktop with an RTX 5070.
            </>,
          ],
        },
        {
          id: "rtx-5090-ti",
          heading: "The RTX 5090 Ti that doesn't exist",
          body: [
            "I keep seeing readers ask about it. As of December 15, 2026, I couldn't find a NVIDIA announcement or product page for a GeForce RTX 5090 Ti, and NVIDIA's own GeForce comparison page puts the 5090 at the top of the stack. TechRadar has argued the card isn't coming this year.",
            "The rumor survives because Ti has been used for mid-range cards before, and because people want something above the 5090. It isn't a product you can buy. If you need the fastest GeForce card, the 5090 section on this page is the right place. Treat any listing that says 5090 Ti as suspect.",
          ],
        },
      ]}
      buyingGuide={{
        heading: "What to check before you pay",
        points: [
          { title: "Power supply", body: "NVIDIA's minimums for its own designs: 600W for the 5060 Ti, 650W for the 5070, 750W for the 5070 Ti, 850W for the 5080, 1,000W for the 5090. Partner cards can be higher." },
          { title: "Memory", body: "8GB is enough for esports at 1080p, but 12GB to 16GB is the safer buy if you play new releases." },
          { title: "Case size", body: "Triple-fan partner cards are long and thick. Measure before you order." },
          { title: "The listing itself", body: "Check the memory size, check that it's new, and see who is selling it." },
        ],
      }}
      verdict={[
        "5070 Ti for most people. 5060 Ti 16GB if you play at 1080p or want to save money. The 5090 only for work that needs its memory or a real 4K ray-tracing setup.",
        "And honestly, nothing here is urgent unless your current card has died. Prices are unusually high right now.",
      ]}
      faqTitle="Questions I get asked"
      faq={[
        { q: "What's the best card for 1440p?", a: "The RTX 5070 Ti 16GB if you want high refresh rates. The RTX 5070 if you're willing to run settings lower and want to spend less." },
        { q: "Is 8GB enough in 2026?", a: "For esports at 1080p, yes. For new big games at high settings, I wouldn't buy 8GB." },
        { q: "Is there an RTX 5090 Ti?", a: "Not as far as I can tell. I couldn't find an announcement from NVIDIA as of December 15, 2026. The 5090 remains the top card. See the 5090 Ti section above." },
        { q: "What power supply does a 5090 need?", a: "NVIDIA lists 1,000W as the minimum for its reference card, with a 600W PCIe Gen 5 cable or the supplied adapter. Check your specific card's maker, since partner cards can ask for more." },
      ]}
    />
  );
}
