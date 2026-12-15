import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { LivePrice } from "@/components/common/AmazonMedia";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { CTA } from "@/lib/layout";

const PATH = "/samsung-990-pro-vs-9100-pro";
const SEO_TITLE = "Samsung 990 PRO vs 9100 PRO in 2026";
const TITLE = "Samsung 990 PRO vs 9100 PRO: Which SSD Should You Buy?";
const DESCRIPTION =
  "Samsung 990 PRO versus 9100 PRO: PCIe 4.0 vs 5.0 speeds, motherboard slots, PS5 use, and who should buy which drive. Check today's live price on Amazon.";

const PRO990_ASIN = "B0BHJJ9Y77";
const PRO9100_ASIN = "B0DX2DPJZ5";
const PRO990_URL = "https://www.amazon.com/dp/B0BHJJ9Y77?tag=gadgetsfindswebsite-20";
const PRO9100_URL = "https://link.amazon/B0gbSX8yj";

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "ssd",
});
}

function PriceAndLink({ href, asin, label }: { href: string; asin: string; label: string }) {
  return (
    <div className="my-4">
      <LivePrice url={href} asin={asin} className="mb-3" />
      <a href={href} rel="sponsored nofollow noopener" className={CTA}>
        {label}
      </a>
    </div>
  );
}

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Storage"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote
      topCta={false}
      labels={{ bestFor: "Read this if", why: "The short version", skip: "Neither drive is for you if" }}
      topics={["computing", "gaming"]}
      answer="It comes down to your M.2 slot. If your board has a PCIe 5.0 x4 slot, the 9100 PRO is the one that can use it. If it doesn't, or you're upgrading a PS5, buy the 990 PRO and pocket the difference, because Samsung's own rated numbers say the faster drive will be capped to Gen4 speeds anyway."
      image={{
        src: illustrationPath("ssd"),
        alt: "Samsung 990 PRO and 9100 PRO NVMe SSDs",
        tight: true,
        photos: [
          { asin: PRO990_ASIN, alt: "Samsung 990 PRO 2TB SSD" },
          { asin: PRO9100_ASIN, alt: "Samsung 9100 PRO 2TB SSD" },
        ],
      }}
      bestFor="You're deciding between Samsung's PCIe 4.0 990 PRO and its PCIe 5.0 9100 PRO"
      glance={[
        ["Interface", "990 PRO PCIe 4.0 x4; 9100 PRO PCIe 5.0 x4, both NVMe"],
        ["Rated reads (2TB)", "990 PRO up to 7,450 MB/s; 9100 PRO up to 14,800 MB/s"],
        ["Rated writes (2TB)", "990 PRO up to 6,900 MB/s; 9100 PRO up to 13,400 MB/s"],
        ["Endurance and warranty", "Both 2TB drives: 1,200 TBW or 5 years, per Samsung"],
        ["Cache", "Both have 2GB of LPDDR DRAM on the 2TB model"],
        ["The listing I track", "9100 PRO 2TB bare M.2 2280 stick, max 2.38 mm thick"],
      ]}
      why={[
        "These aren't two versions of one drive. They're two generations. Samsung says the 9100 PRO is about twice as fast as the 990 PRO on paper, and it is, but only in a slot that can carry that traffic.",
        "I haven't benchmarked either. Everything below is Samsung's spec sheets, Sony's PS5 requirements, and published reviews, with my own read of what that means for a normal buyer.",
      ]}
      skip={[
        "Your machine only has SATA or a non-M.2 slot. Neither will fit.",
        "You need a drive with a heatsink already attached. The 2TB 9100 PRO listing I track is a bare stick.",
      ]}
      sections={[
        {
          heading: "Start with your slot",
          body: [
            "Open the motherboard manual. Plenty of boards have one Gen5 M.2 slot and two or three Gen4 ones, and it's usually the Gen4 slot that's free. If yours is Gen4, the 9100 PRO will still run, but you'd be paying extra for headroom you can't reach.",
            "If the slot is Gen5 and you move large files often (video projects, big game libraries, scratch disks), then the 9100 PRO has an actual reason to exist. Most people don't do that every day.",
          ],
        },
        {
          heading: "Rated speed versus what you'll feel",
          body: [
            "Samsung lists the 990 PRO 2TB at up to 7,450 MB/s read and 6,900 MB/s write, and the 9100 PRO 2TB at up to 14,800 and 13,400. Those are sequential peaks. Loading a game, opening Lightroom or booting Windows rarely rides on sequential speed alone, so the day-to-day difference between them is much smaller than the numbers suggest.",
            "My advice is to buy for the work that's slow on your machine today. If nothing is, a 990 PRO is more than enough, and the savings could go into capacity.",
          ],
        },
        {
          heading: "Heat is the 9100 PRO's real cost",
          body: [
            "Gen5 drives have a reputation for running hot. Tom's Hardware's review of the 9100 PRO is more reassuring than I expected: it peaked at 67°C in their testing and mostly stayed under 60°C, which they put 15 to 25°C below the first throttling point. They still wouldn't want it in many laptops, and neither would I.",
            "The listing I track is a bare 2TB stick, so plan on the heatsink that came with your motherboard or buy one. Samsung also sells heatsink versions of the 9100 PRO, which are worth a look if your board has no cover.",
          ],
        },
        {
          heading: "PS5 owners",
          body: [
            "The PS5's expansion slot is PCIe Gen4 x4, and Sony recommends a drive that reads at 5,500 MB/s or faster. The slot itself is Gen4, so a Gen5 drive's extra rating goes unused, and Sony warns that not every game will behave exactly like it does on the internal SSD, whatever the drive's speed. The 9100 PRO has nothing extra to give you here.",
            <>
              Sony's limit for the drive plus heatsink is 11.25 mm thick (8.0 mm above the board, 2.45 mm below), and you need a cooling structure either way. So for a console, get a 990 PRO or another Gen4 drive sold with a PS5-fit heatsink. Our{" "}
              <a href="/best-ps5-accessories-2026" className={link}>PS5 accessories guide</a>{" "}
              has the rest of the shopping list.
            </>,
          ],
        },
        {
          heading: "Capacity, model numbers and listings",
          body: [
            "The 2TB 9100 PRO I track is model MZ-VAP2T0BW (the Amazon listing may show MZ-VAP2T0B/AM). Samsung's page for it lists a maximum 80.15 x 22.15 x 2.38 mm size and 9.0 g weight. Confirm the model number matches before you pay, because Amazon titles for SSDs are messy.",
            "A '2TB' drive formats to roughly 1.86TB in Windows. That's a difference in how terabytes are counted, not a defect.",
          ],
        },
        {
          heading: "Live prices",
          body: [
            "Prices come from Amazon's data with a timestamp. If one is missing, the data is stale or wasn't returned, but the button still opens the listing.",
            <PriceAndLink key="990" href={PRO990_URL} asin={PRO990_ASIN} label="Check the Samsung 990 PRO 2TB on Amazon" />,
            <PriceAndLink key="9100" href={PRO9100_URL} asin={PRO9100_ASIN} label="Check the Samsung 9100 PRO 2TB on Amazon" />,
          ],
        },
        {
          heading: "Quick checklist",
          bullets: [
            "Model number and capacity match what you want.",
            "Heatsink or no heatsink, and whether your board has one.",
            "PS5: total height 11.25 mm or less.",
            "New, not renewed.",
          ],
        },
      ]}
      faqTitle="Common questions"
      faq={[
        { q: "Is the 9100 PRO always faster?", a: "Only in a PCIe 5.0 x4 slot, and mostly for large sequential transfers. In a Gen4 slot or a PS5 it can't reach its rating." },
        { q: "Will it work in an older motherboard?", a: "It should, at Gen4 speed. Compare the price to the 990 PRO before paying for speed you won't get." },
        { q: "Which for a gaming PC?", a: "If you have a free Gen5 slot and a cover, the 9100 PRO is a fine choice. Otherwise the 990 PRO plays games the same, and I'd take the extra capacity." },
        { q: "Do they come with a heatsink?", a: "The 2TB 9100 PRO listing I track doesn't. Samsung sells separate heatsink versions, so read the model number and photos." },
      ]}
      products={["Samsung 990 PRO 2TB NVMe SSD", "Samsung 9100 PRO 2TB NVMe SSD"]}
    />
  );
}
