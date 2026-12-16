import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-e-readers-2026";
const SEO_TITLE = "Best E-Readers (2026): Bigme B6, B6 Pro and B10 Compared";
const TITLE = "Best E-Readers in 2026: Bigme B6, B6 Pro and B10 Compared";
const DESCRIPTION =
  "E-readers in 2026 that run Android with Google Play: the Bigme B6, the pen-ready B6 Pro and the 10.3-inch B10, compared by screen, battery and software. Check today's price.";
const IMG = illustrationPath("tablet");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tablet" });
}

const products: RoundupProduct[] = [
  {
    id: "bigme-b6",
    name: "Bigme B6",
    label: "Best compact pick",
    asin: "AE-BIGME-B6",
    url: ali("AE-BIGME-B6"),
    why: "A pocket-size 6-inch reader that runs Android 14 with Google Play, so Kindle, Kobo and library apps can all be installed.",
    specs: [
      ["Screen", "6-inch E Ink (colour version reviewed by TechRadar)"],
      ["Storage", "64GB, microSD slot"],
      ["Software", "Android 14 with Google Play"],
      ["Battery", "2,100mAh"],
      ["Weight", "About 176g"],
    ],
    body: [
      "TechRadar reviewed the colour version of the B6 and calls it a strong choice for anyone after a Kindle Colorsoft alternative, with one big downside. It runs a modified Android 14, so you can install the Kindle app, other reading apps and your own files through USB-C or the microSD slot. That freedom is the main reason to pick it over a locked-down reader.",
      "The same review says text is sharp and ghosting is minimal when turning pages, and the front light has adjustable brightness and warmth. There is a small mono speaker for audiobooks, which TechRadar calls tinny.",
      "The downside is battery life. TechRadar got about five hours reading manga in the Kindle app with the brightness up, and closer to ten hours with a plain PDF novel. It also lost about 10% a day while sitting in a bag with the screen off, so the reviewer shut it down fully when not in use. A Kindle or Kobo lasts weeks, so this is a real trade.",
      "TechRadar also mentions bugs in the software. Bigme sells the B6 in colour and black-and-white versions, so check which one the listing offers before you order.",
    ],
    cons: [
      "Short battery life compared with a Kindle or Kobo",
      "Software bugs, per TechRadar",
    ],
    skip: "you want a reader that lasts weeks on a charge and needs no fiddling.",
  },
  {
    id: "bigme-b6-pro",
    name: "Bigme B6 Pro",
    label: "Best for notes",
    asin: "AE-BIGME-B6-PRO",
    url: ali("AE-BIGME-B6-PRO"),
    why: "The same pocket size, with a faster chip, 8GB of RAM, 4G and stylus support.",
    specs: [
      ["Screen", "6-inch Kaleido 3 colour, 300 ppi mono, 150 ppi colour"],
      ["Chip / memory", "Dimensity 1080, 8GB RAM, 256GB storage"],
      ["Software", "Android 14 with Google Play"],
      ["Extras", "Stylus support, 4G LTE"],
    ],
    body: [
      "Parka Blogs compares the B6 Pro with the B6 and lists the upgrades: a Dimensity 1080 processor instead of a Helio P35, 8GB of RAM instead of 4GB, and 256GB of storage instead of 64GB. It also adds stylus support and 4G LTE.",
      "Good eReader says PDF files look good and turn quickly, and that note-taking has almost no delay. It also reports that reviewers find the built-in reading tools unpolished, and that the included stylus gets criticism for its awkward size and poor pressure sensitivity.",
      "The battery is about the same size as the B6's, 2,120mAh against 2,100mAh according to Parka Blogs, so don't expect the battery problem to go away.",
    ],
    cons: [
      "Stylus criticised by reviewers",
      "Costs more than the B6",
    ],
    skip: "you only read novels. The B6 does that for less.",
  },
  {
    id: "bigme-b10",
    name: "Bigme B10",
    label: "Best big screen",
    asin: "AE-BIGME-B10",
    url: ali("AE-BIGME-B10"),
    why: "A 10.3-inch colour E Ink tablet with a stylus, 4G and a large battery, for PDFs and notes.",
    specs: [
      ["Screen", "10.3-inch Kaleido 3 colour E Ink, front light"],
      ["Memory", "8GB RAM, 256GB storage, microSD up to 2TB"],
      ["Software", "Android 14 with Google Play"],
      ["Battery", "6,900mAh"],
      ["Weight", "438g"],
    ],
    body: [
      "Root-Nation describes the B10 as a colour E Ink tablet rather than a simple reader, with a magnetic stylus, 4G LTE and dual speakers. It lists 8GB of RAM and 256GB of storage, and says the hardware keeps the device fast even when multitasking.",
      "eWritable praises the processor performance, refresh speed, front light and speakers, and lists drawbacks too: a darker screen because of the colour layer, a writing experience that is not the best, and a high price.",
      "At 438g it is a device for a desk or a bag, not a pocket.",
    ],
    cons: [
      "Darker screen than black-and-white E Ink",
      "Expensive, per eWritable",
    ],
    skip: "you read novels in bed. A 6-inch reader is lighter and cheaper.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="E-readers"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the Bigme B6 is the e-reader to look at: a compact 6-inch Android reader that can run the Kindle app and other reading apps. The B6 Pro adds a stylus and more power, and the B10 is the big-screen choice for PDFs and notes. The catch on all three is battery life that falls well short of a Kindle."
      intro={[
        "This guide used to compare Kindle, Kobo and BOOX readers. Kindle is an Amazon device, and I found no genuine brand-store listing for Kobo or BOOX on AliExpress, so the guide now covers Bigme readers sold by Bigme's own store there.",
        "I haven't used these readers. The details come from reviews by TechRadar, Parka Blogs, Good eReader, Root-Nation and eWritable, which I name where I use them.",
      ]}
      hero={{ src: IMG, alt: "E-readers buying guide" }}
      tableTitle="Bigme B6, B6 Pro and B10 compared"
      tableColumns={["Screen", "Storage", "Software"]}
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
          I kept only e-readers sold by Bigme's own AliExpress store. Specs and opinions come from the reviews named in each section. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "android-readers",
          heading: "What an Android e-reader changes",
          body: [
            "Because these run Android with Google Play, you are not tied to one book store. You can install the Kindle app, library apps and other readers, and copy your own files over USB-C. The cost is battery life and a busier interface than a plain Kindle.",
          ],
        },
      ]}
      buyingGuide={{
        heading: "What to decide first",
        points: [
          { title: "Battery expectations", body: "TechRadar got roughly five to ten hours from the B6, depending on what it displayed. If you read on trips without a charger, that matters more than any feature." },
          { title: "Screen size", body: "6 inches is fine for novels. PDFs, comics and notes are easier on the 10.3-inch B10." },
          { title: "Colour or black and white", body: "Colour E Ink looks darker than black-and-white E Ink, as eWritable notes for the B10. If you only read text, a black-and-white screen is cleaner." },
        ],
      }}
      verdict={[
        "The Bigme B6 is my default for reading novels and using several book apps on one device.",
        "Pick the B6 Pro if you want to write on the screen, and the B10 if you read PDFs or comics.",
      ]}
      faqTitle="Questions people ask before buying"
      faq={[
        { q: "Can I read Kindle books on a Bigme?", a: "Yes. They run Android with Google Play, so you can install the Kindle app." },
        { q: "How long does the battery last?", a: "TechRadar got about five hours reading manga on the B6 Color and closer to ten hours with a plain PDF, far less than a Kindle." },
        { q: "Which one is best for PDFs?", a: "The 10.3-inch B10, because the larger screen shows more of a page at once." },
      ]}
      topics={["mobile", "deals"]}
    />
  );
}
