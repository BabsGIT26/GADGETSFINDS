import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-laptops-under-500";
const SEO_TITLE = "Best Laptops Under $500 in 2026";
const TITLE = "Best Laptops Under $500 in 2026";
const DESCRIPTION =
  "The best laptops under $500 in 2026: Lenovo IdeaPad Slim 3i for everyday Windows work, the IdeaPad Slim 3 with Ryzen 5 and 256GB storage, and the HP Chromebook 14 if ChromeOS is enough. Check today's price.";
const IMG = illustrationPath("laptop");
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "laptop" })), robots: { index: false, follow: true } };
}

const products: RoundupProduct[] = [
  {
    id: "ideapad-slim-3i",
    name: "Lenovo IdeaPad Slim 3i 15.6\"",
    label: "Best overall",
    asin: "B0GV5CHGD6",
    url: ali("B0GV5CHGD6"),
    why: "A big-screen Windows 11 laptop that stays under the cap, with real storage limits.",
    specs: [
      ["Operating system", "Windows 11"],
      ["Processor", "Intel N150"],
      ["Memory / storage", "8GB RAM, 128GB SSD"],
      ["Display", "15.6-inch FHD"],
    ],
    body: [
      "This is the one I'd point most people at, with a caveat I'll get to. It's a 15.6-inch full-HD Windows 11 laptop built around Intel's N150, which Intel lists as four cores, four threads, a 3.6GHz turbo and a 6W base power. That's a low-power chip. Fine for tabs, Word, Zoom and Netflix. Slow the moment you ask it for photo batches or a pile of browser windows plus a video call.",
      "The caveat is storage. 128GB sounds like a number but Windows and updates take a big bite out of it, and I'd assume you'll lean on OneDrive or a USB drive from day one. The listing title also mentions Microsoft 365. Check what that actually means on the product page, since the terms come from the seller and not from me.",
    ],
    buy: "Students and home users who need real Windows for office apps and video calls, and who can keep files in the cloud.",
    pros: [
      "Full-size 15.6-inch FHD screen",
      "Usually the lowest live price of the Windows picks here",
    ],
    cons: [
      "128GB fills up quickly",
      "8GB of RAM is a ceiling, not a comfort. Intel's own spec page caps the chip at 16GB anyway",
      "Stock and price drift above the cap now and then, so check before you buy",
    ],
    skip: "you want more local storage, or you only use web apps. In that case look at the Ryzen IdeaPad or the Chromebook below.",
    image: IMG,
  },
  {
    id: "ideapad-slim-3-ryzen",
    name: "Lenovo IdeaPad Slim 3 (Ryzen 5)",
    label: "Best Windows storage",
    asin: "B0H8BQYWCM",
    url: ali("B0H8BQYWCM"),
    why: "256GB of storage and a Ryzen 5, if the price is still under the cap.",
    specs: [
      ["Operating system", "Windows 11"],
      ["Processor", "AMD Ryzen 5"],
      ["Memory / storage", "8GB DDR5 RAM, 256GB SSD"],
      ["Display", "15.6-inch FHD"],
    ],
    body: [
      "If you can stretch toward the $500 line, this is the better Windows machine of the two IdeaPads. Doubling storage to 256GB is the real upgrade, and a Ryzen 5 should give you more headroom than the N150 when several things are open. I can't tell you the exact Ryzen model from the listing, because the title stays generic. Look at the product details before you pay.",
      "Same 8GB ceiling as the other one, though, so don't read this as a coding laptop or a gaming laptop. It isn't. It's a roomier version of the same everyday idea.",
      "And a plain warning: if the live price has crept past $500, drop it from your list. Don't talk yourself into it.",
    ],
    buy: "Windows users who keep files locally and want a little more processor.",
    skip: "you only do light work and the N150 model is cheaper, or the live price has gone over the cap.",
    image: IMG,
  },
  {
    id: "hp-chromebook-14",
    name: "HP Chromebook 14",
    label: "Best Chromebook",
    asin: "B0HD8B5P2Y",
    url: ali("B0HD8B5P2Y"),
    why: "8GB and 128GB UFS for school and web apps, as long as you don't need Windows.",
    specs: [
      ["Operating system", "ChromeOS"],
      ["Processor", "MediaTek Kompanio 540"],
      ["Memory / storage", "8GB RAM, 128GB UFS"],
      ["Display", "14-inch HD"],
    ],
    body: [
      "Honestly, a lot of people reading this page would be happier on a Chromebook. If your life is Google Docs, Gmail, Classroom and streaming, ChromeOS gets out of the way, and 8GB of RAM is a better starting point than the 4GB models still sold at this price.",
      "MediaTek says the Kompanio 540 is an octa-core Arm chip, two Cortex-A78 cores at 2.6GHz plus six A55s, on a 6nm process with UFS 3.1 storage support. Good enough for ChromeOS and Android apps. It does mean no .exe files, so Photoshop, desktop Office and anything niche from your school are out. The HD screen is the other price you pay. Text won't look as crisp as on the 15.6-inch full-HD IdeaPads.",
    ],
    buy: "Households already in Google apps who don't need to run Windows programs.",
    cons: [
      "HD display, not full HD",
      "No Windows software",
    ],
    skip: "you need Windows applications, a sharper screen or a full-size keyboard. Buy an IdeaPad.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Laptops"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the best laptop under $500 is the Lenovo IdeaPad Slim 3i: a 15.6-inch Windows 11 laptop with an Intel N150 and 8GB of RAM. Pick the IdeaPad Slim 3 with Ryzen 5 if you want 256GB of storage, or the HP Chromebook 14 if ChromeOS and web apps cover your day. Confirm the live price is still under $500 before you buy."
      intro={[
        "Be realistic about what a sub-$500 laptop is. It's for writing, browsing and video calls. It isn't a gaming rig, and it isn't a 16GB developer machine. Storage is where these laptops cut corners first, with 128GB still common on Windows listings at this price. And because prices in this band move around, a model only stays on this page while its live price is under $500.",
      ]}
      hero={{ src: IMG, alt: "Laptops under $500" }}
      tableTitle="Three laptops under $500, side by side"
      tableColumns={["Operating system", "Processor", "Memory / storage"]}
      products={products}
      labels={{
        quick: "Quick answer",
        why: "What you're getting",
        buy: "Good match for",
        skip: "When to look elsewhere",
        verdict: "Which one I'd buy",
        method: "How I picked these",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I started with current listings under the cap, then read Intel's and MediaTek's own processor pages and the product details to see what each laptop really is. The performance picture is inferred from those specs, not measured. Process is on{" "}
          <a href="/how-we-research" className={link}>how we research</a>.
        </p>
      }
      extra={[
        {
          id: "related-laptops",
          heading: "When it's worth paying more",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              If you write code, run virtual machines or know you need 16GB of memory, read{" "}
              <Link href="/best-laptops-developers-2026" className={link}>
                the best laptops for programming
              </Link>
              . Looking at Apple? Start with{" "}
              <Link href="/best-macbooks-2026" className={link}>
                the best MacBooks of 2026
              </Link>
              . Neither guide has a $500 limit.
            </p>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Windows or Chromebook, and other choices",
        points: [
          { title: "Pick the operating system first", body: "Need a desktop program or school software that isn't a website? Windows. Already live in Google Docs and Classroom? A Chromebook saves you money and fuss." },
          { title: "Memory and storage", body: "8GB of RAM is the least I'd take for Windows. 128GB disappears fast. 256GB is nicer. Either way, plan on cloud storage or an external drive." },
          { title: "Screen", body: "The IdeaPads here have 15.6-inch full-HD panels. The Chromebook's 14-inch HD screen is smaller and softer." },
          { title: "Re-check the price", body: "Listings in this range often rise above $500 once a promotion ends. If it's over, it's no longer a pick on this page." },
        ],
      }}
      verdict={[
        "The IdeaPad Slim 3i is what I'd buy for general Windows use, with the Ryzen model as the upgrade if you want 256GB. If you can live with ChromeOS, though, the Chromebook is the smarter buy for most students.",
        "Whichever you choose, look at today's price first.",
      ]}
      faqTitle="Common questions about laptops under $500"
      faq={[
        { q: "Can a laptop under $500 run Windows well?", a: "For writing, browsing and calls, yes. Expect 128GB or 256GB of storage, no dedicated graphics and not enough memory for heavy editing or modern games." },
        { q: "Chromebook or Windows?", a: "If your work is in the browser, a Chromebook is simpler and often cheaper. The HP Chromebook 14 here has 8GB of RAM, but its screen is HD and it won't run Windows programs." },
        { q: "Is 8GB of RAM enough?", a: "For documents, tabs and video calls, yes. It's tight for virtual machines, serious photo or video editing and most games. If you already know you need 16GB, you'll probably spend more than $500." },
        { q: "Is 128GB enough storage?", a: "Only if most files live in the cloud or on an external drive. Windows takes a big share of 128GB, so the 256GB Ryzen IdeaPad is the more practical choice for local files." },
        { q: "Can I game or code on these?", a: "Not as a main machine. Integrated graphics and 8GB don't suit modern games, and Docker or Android emulators will want more memory. The programming laptop guide covers that job." },
      ]}
      topics={["computing", "deals"]}
    />
  );
}
