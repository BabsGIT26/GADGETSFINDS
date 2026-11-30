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
      <a href={href} rel="nofollow sponsored noopener noreferrer" className={CTA}>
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
      updated="November 29, 2026"
      showSourceNote
      topics={["computing", "gaming"]}
      answer="Buy the Samsung 9100 PRO if your motherboard has a PCIe 5.0 x4 M.2 slot and you want the higher rated speed. Buy the Samsung 990 PRO if your slot is PCIe 4.0, you are upgrading a PS5, or you want the same work at a lower cost. On a Gen4 slot the 9100 PRO cannot deliver its 14,700 MB/s rating."
      image={{
        src: illustrationPath("ssd"),
        alt: "Samsung 990 PRO and 9100 PRO NVMe SSDs",
        tight: true,
        photos: [
          { asin: PRO990_ASIN, alt: "Samsung 990 PRO 2TB SSD" },
          { asin: PRO9100_ASIN, alt: "Samsung 9100 PRO 2TB SSD" },
        ],
      }}
      bestFor="People choosing between Samsung's PCIe 4.0 990 PRO and PCIe 5.0 9100 PRO"
      glance={[
        ["990 PRO interface", "PCIe 4.0 x4, NVMe"],
        ["9100 PRO interface", "PCIe 5.0 x4, NVMe"],
        ["990 PRO peak read (Samsung)", "Up to 7,450 MB/s"],
        ["9100 PRO peak read (Samsung)", "Up to 14,700 MB/s"],
        ["990 PRO peak write (Samsung)", "Up to 6,900 MB/s"],
        ["9100 PRO form (this listing)", "M.2 2280, no heatsink, 2.38mm"],
        ["PS5", "Both can work; the slot is PCIe 4.0 and a heatsink is required"],
      ]}
      why={[
        "Samsung sells these as two different generations, not as two versions of the same drive. The 990 PRO is the current high-end PCIe 4.0 model. The 9100 PRO is the PCIe 5.0 model, with a much higher rated sequential speed and more need for a motherboard heatsink.",
        "This page compares the families using Samsung's published ratings and the Amazon listings we link. We did not benchmark either drive. DRAM size and TBW vary by capacity, so confirm those on the exact SKU. Prices are live from Amazon and can change.",
      ]}
      skip={[
        "Your computer only has SATA or a non-M.2 slot. Neither of these drives will fit.",
        "You want a drive with a heatsink already attached. The 2TB 9100 PRO listing we track is a bare stick; some 990 PRO listings are sold the same way.",
      ]}
      sections={[
        {
          heading: "The decision in one sentence",
          body: [
            "If the M.2 slot is PCIe 5.0 x4 and you will actually fill that bandwidth (large game libraries, 4K or 8K media, or frequent big file moves), the 9100 PRO is the one that can use the slot. If the slot is PCIe 4.0, or you are installing the drive in a PS5, the 990 PRO is usually the sensible buy, because the 9100 PRO will be capped at Gen4 speed and typically costs more.",
          ],
        },
        {
          heading: "What the rated speeds actually mean",
          body: [
            "Samsung rates the 990 PRO at up to 7,450 MB/s sequential read and 6,900 MB/s sequential write. It rates the 9100 PRO at up to 14,700 MB/s sequential read. Those are peak numbers on a matching slot, not a promise of twice-as-fast everyday apps.",
            "Most games, office work, and photo libraries will not feel a 14,700 MB/s number. The gap shows up more in large sequential transfers and in work that already saturates a fast Gen4 drive. If your board is Gen4, treat the two as roughly the same speed class and compare price, capacity, and warranty on the listing.",
          ],
        },
        {
          heading: "Heat, heatsinks, and motherboards",
          body: [
            "PCIe 5.0 drives run warmer than Gen4 drives at full speed. Our 9100 PRO 2TB guide notes a bare MZ-VAP2T0B/AM stick (about 2.38mm thick) and that you should plan on a motherboard heatsink, with about 8W while the drive is reading. The 990 PRO also benefits from a cover, but it is the less demanding of the two in a typical PC.",
            "Confirm that the slot is the one you think it is. Many mid-range boards still have a mix of PCIe 4.0 and 5.0 M.2 slots. The 9100 PRO will work in a Gen4 slot, but you pay for a speed rating you cannot use.",
          ],
        },
        {
          heading: "PlayStation 5",
          body: [
            "A PS5 expansion bay is a PCIe 4.0 slot. Sony's published minimum is 5,500 MB/s, which both families clear on paper. You still need a heatsink, and the finished height (drive plus heatsink) has to stay within 11.25mm.",
            <>
              The 9100 PRO will not run at 14,700 MB/s in a PS5. For a console-only purchase, a 990 PRO or another Gen4 drive sold with a PS5-fit heatsink is the simpler path. See our{" "}
              <a href="/best-ps5-accessories-2026" className={link}>
                PS5 accessories guide
              </a>{" "}
              and the{" "}
              <a href="/samsung-990-pro-4tb-article" className={link}>
                990 PRO 4TB guide
              </a>{" "}
              if you need one large drive.
            </>,
          ],
        },
        {
          heading: "Capacity and the listings we track",
          body: [
            "Both lines are sold in more than one capacity. DRAM and TBW (the warranty write rating) scale with capacity, so read those on the exact SKU, not from a different size. After formatting, a '2TB' drive has about 1.86TB of usable space, because Samsung counts 1,000 gigabytes per terabyte and Windows counts 1,024.",
            <>
              The 2TB 9100 PRO we track is model MZ-VAP2T0B/AM (also labelled MZ-VAP2T0BW), sold without a heatsink. A closer look at that SKU is in our{" "}
              <a href="/samsung-9100-pro-2tb-article" className={link}>
                Samsung 9100 PRO 2TB guide
              </a>
              . The 2TB 990 PRO listing below is the same capacity, so the live prices are easier to compare.
            </>,
          ],
        },
        {
          heading: "Check today's prices",
          body: [
            "The prices below come from Amazon's data, with the time we fetched them. If a price is hidden, that data is more than 24 hours old or Amazon did not return one. The button still opens the listing.",
            <PriceAndLink key="990" href={PRO990_URL} asin={PRO990_ASIN} label="Check the Samsung 990 PRO 2TB on Amazon" />,
            <PriceAndLink key="9100" href={PRO9100_URL} asin={PRO9100_ASIN} label="Check the Samsung 9100 PRO 2TB on Amazon" />,
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the model number, capacity, and whether a heatsink is included. Names on Amazon listings are often messy.",
            "Match the drive to a PCIe 5.0 x4 slot if you are paying for the 9100 PRO's rated speed.",
            "For a PS5, budget for a heatsink and the 11.25mm height limit.",
            "Prefer a listing sold new, not renewed, unless you are deliberately buying renewed.",
          ],
        },
      ]}
      faqTitle="990 PRO vs 9100 PRO questions"
      faq={[
        {
          q: "Is the Samsung 9100 PRO always faster than the 990 PRO?",
          a: "Only on a PCIe 5.0 x4 slot, and mainly in large sequential transfers. On a PCIe 4.0 board or in a PS5, the 9100 PRO cannot use its 14,700 MB/s rating and lands in the same speed class as the 990 PRO.",
        },
        {
          q: "Can I put a 9100 PRO in a PCIe 4.0 motherboard?",
          a: "Yes, it should run at Gen4 speed. You will not see the headline PCIe 5.0 rate, so compare the price with a 990 PRO before you pay extra.",
        },
        {
          q: "Which is better for a gaming PC?",
          a: "If the board has a free PCIe 5.0 x4 slot under a heatsink, the 9100 PRO can use it. If the slot is Gen4, or you would rather spend the difference on a larger drive, the 990 PRO is enough for games.",
        },
        {
          q: "Do these drives include a heatsink?",
          a: "The 2TB 9100 PRO listing we track does not. 990 PRO listings vary. Read the model number and the photos, and plan a motherboard cover or a separately sold heatsink if the stick is bare.",
        },
      ]}
      products={["Samsung 990 PRO 2TB NVMe SSD", "Samsung 9100 PRO 2TB NVMe SSD"]}
    />
  );
}
