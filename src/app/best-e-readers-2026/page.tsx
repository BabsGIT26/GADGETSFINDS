import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-e-readers-2026";
const SEO_TITLE = "Best E-Readers (2026): Kindle, Kobo and BOOX Compared";
const TITLE = "Best E-Readers in 2026: Kindle, Kobo and BOOX Compared";
const DESCRIPTION =
  "The best e-readers in 2026: the new Kindle Paperwhite for most readers, the 6-inch Kindle for a pocket-size budget pick, Kindle Colorsoft for comics, Kobo Libra Colour for library books, Kindle Scribe for notes, and BOOX Go Color 7 for Android apps.";
const IMG = illustrationPath("tablet");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tablet" });
}

const products: RoundupProduct[] = [
  {
    id: "kindle-paperwhite-2026",
    name: "Kindle Paperwhite (2026, 16GB)",
    label: "Best overall",
    url: amz("B0GHTD6Q5C"),
    why: "7-inch, waterproof, warm light, rated for up to 12 weeks of battery.",
    specs: [
      ["Screen", "7-inch E Ink, 300 ppi, flush front"],
      ["Storage", "16GB"],
      ["Waterproof", "Yes (IPX8)"],
      ["Front light", "Adjustable brightness and warmth"],
      ["Battery (Amazon claim)", "Up to 12 weeks"],
      ["Port", "USB-C"],
    ],
    body: [
      "If you read mostly novels on Kindle, buy this and stop shopping. The cases against it are narrow: you want something smaller, you want color, or you want to write on the screen.",
      "It's a redesign more than an upgrade. Ars Technica lists it at 204 g, down from 211 g for the 2024 model, with the power button moved to the top-right edge and a battery you can now replace yourself. The same review found no notable screen or lighting gains over the 2024 Paperwhite. I read that as good news. The 2024 screen was already very good.",
      "That settles the upgrade question for me. Own the 2024 one? Leave it alone. Own a Kindle from two or three generations back? It's a real jump. PCMag still names it its top e-reader pick, and I've got nothing to argue with there.",
      "Two buying details. The base model shows lock-screen ads unless you pay to remove them. The Signature Edition adds an aluminum back, 32GB, an auto-adjusting light and the pogo pins Amazon's Page Turn Cover needs, but Ars points out it lost the wireless charging the 2024 Signature had. Unless you want that cover, I'd take the regular one.",
    ],
    buy: "Someone who reads most days, buys or borrows Kindle books, and wants a device they can forget about.",
    skip: "you read mostly comics or cookbooks (see the Colorsoft), you borrow nearly everything from the library (the Kobo is smoother), or you already own the 2024 Paperwhite.",
    image: IMG,
  },
  {
    id: "kindle-2026",
    name: "Amazon Kindle (2026, 16GB)",
    label: "Best budget Kindle",
    url: amz("B0FXJ9PGSJ"),
    why: "The smallest, lightest Kindle, for people who want a pocket device.",
    specs: [
      ["Screen", "6-inch E Ink, flush front"],
      ["Storage", "16GB (32GB on the aluminum version)"],
      ["Waterproof", "No"],
      ["Front light", "Adjustable brightness"],
      ["Battery (Amazon claim)", "Up to 6 weeks"],
      ["Port", "USB-C"],
    ],
    body: [
      "I'm lukewarm on this one, and so were most of the reviews I read. Ars Technica lists the plastic version at 140 g, nearly 70 g under the Paperwhite, and Amazon says page loads are about 30 percent faster than last year's. TechRadar's complaint list is longer: no warm or auto-adjusting light, no waterproofing, a battery that doesn't last, and a flush screen that can trigger accidental page turns. PCMag found it sluggish at times.",
      "It earns its place on a commute, held one-handed on a packed train, or in a jacket pocket. Everyone else should buy the Paperwhite. PCMag says the same.",
    ],
    skip: "you read in the bath, you want warm light at night, or the Paperwhite is a price you can stretch to.",
    image: IMG,
  },
  {
    id: "kindle-colorsoft-2026",
    name: "Kindle Colorsoft (2026, 16GB)",
    label: "Best color Kindle",
    url: amz("B0GHT5P56N"),
    why: "Muted, paper-like color for comics, cookbooks and travel guides.",
    specs: [
      ["Screen", "7-inch color E Ink, flush front"],
      ["Storage", "16GB"],
      ["Waterproof", "Yes (IPX8)"],
      ["Front light", "Adjustable brightness and warmth"],
      ["Color", "Color highlights, color covers and comics"],
      ["Port", "USB-C"],
    ],
    body: [
      "Color E Ink isn't a tablet screen, and anyone expecting one will be let down. Colors look soft, like a magazine on matte paper, and the-ebook-reader.com notes that color E Ink screens look darker than black-and-white ones. The Colorsoft hasn't escaped that.",
      "Still, a graphic novel in color is a different thing from the same book in grayscale, and the same goes for a cookbook where the photos matter. The 2026 model shares the Paperwhite's design (126.8 x 174.7 x 6.8 mm, 204 g), keeps the waterproofing, and per the-ebook-reader.com ships ad-free. Expert Reviews called it a very minor upgrade, so if you own last year's Colorsoft there's nothing here for you.",
    ],
    buy: "Manga and comics readers, cooks who read recipes off a screen, and families sharing picture books.",
    image: IMG,
  },
  {
    id: "kobo-libra-colour",
    name: "Kobo Libra Colour",
    label: "Best Kindle alternative",
    url: amz("B0CZXX465Z"),
    why: "Physical page buttons, color E Ink and Libby/OverDrive library borrowing.",
    specs: [
      ["Screen", "7-inch color E Ink Kaleido 3"],
      ["Storage", "32GB"],
      ["Waterproof", "Yes"],
      ["Page buttons", "Yes, physical"],
      ["Library borrowing", "Built-in OverDrive"],
      ["Stylus", "Supported (Kobo Stylus, sold separately)"],
    ],
    body: [
      "If you want out of Amazon's system, or you just miss page buttons, this is the pick. The two physical buttons let you read one-handed without swiping. Android Central lists a 1680 x 1264 panel at 300 ppi for text (lower density for color), IPX8 water protection, and a battery that lasted about two weeks with heavy use.",
      "The library side is what sold me on paper. Libby and OverDrive are built in, so you borrow on the device instead of starting a loan somewhere else and sending it over. For a heavy borrower that adds up over a year.",
      "It reads EPUB natively, so DRM-free books from other stores just work. Android Central's gripes were a Kobo store that's nowhere near as extensive as Amazon's and a plastic build. The stylus costs extra, and the reviewer couldn't get their own styluses to connect.",
      "The big limit: a Kobo can't open books you bought from the Kindle store. With a shelf of Kindle titles you either rebuy or carry two devices.",
    ],
    pros: ["Page buttons", "Library loans on the device", "EPUB without conversion, 32GB"],
    cons: ["Can't open Kindle purchases"],
    skip: "your books are all on Kindle, or you lean on Kindle Unlimited and Audible.",
    image: IMG,
  },
  {
    id: "kindle-scribe-2025",
    name: "Kindle Scribe (3rd gen, 32GB)",
    label: "Best for notes",
    url: amz("B0DVQQGMCZ"),
    why: "An 11-inch Kindle you can write on, with the pen in the box.",
    specs: [
      ["Screen", "11-inch E Ink with front light"],
      ["Storage", "32GB (64GB option)"],
      ["Waterproof", "No"],
      ["Pen", "Included"],
      ["Build", "5.4 mm thin, aluminum"],
      ["Writing", "Notebooks, notes in books and documents"],
    ],
    body: [
      "This is a different kind of device. TechRadar's spec table lists an 11-inch 300 ppi screen, 5.4 mm thickness and 400 g without case or pen, which is nearly twice a Paperwhite. That much screen suits PDFs, textbooks, sheet music and large print, and you can write in notebooks and mark up documents.",
      "TechRadar called it the best note-taking Kindle yet but said the extra height makes it cumbersome to hold. Tom's Guide liked it more as a reader than a notebook, and called annotating text inside books clunky. My version: a great notebook, a roomy reader, and awkward in one hand.",
    ],
    cons: ["Costs far more than a Paperwhite if you only read", "Not waterproof"],
    buy: "Students and professionals who annotate PDFs, and people who keep a paper notebook and would rather not.",
    image: IMG,
  },
  {
    id: "boox-go-color-7-gen-2",
    name: "BOOX Go Color 7 (Gen II)",
    label: "Best Android e-reader",
    url: amz("B0F58ZHCX2"),
    why: "Color E Ink with Google Play, so the Kindle, Kobo and Libby apps all run on one device.",
    specs: [
      ["Screen", "7-inch color E Ink (300 ppi black, 150 ppi color)"],
      ["Storage", "64GB plus microSD"],
      ["Waterproof", "No"],
      ["Page buttons", "Yes, programmable"],
      ["Software", "Android with Google Play Store"],
      ["Stylus", "Supported"],
    ],
    body: [
      "Think of it as a small Android tablet with an E Ink screen. The Kindle app, Kobo app, Libby and a comic reader can sit side by side, which matters if your books are scattered. PCMag gave it its Editors' Choice for color e-readers, citing the 7-inch screen, page buttons, 64GB with microSD and the note-taking software.",
      "The downsides are real. PCMag lists an outdated OS, no waterproofing and a stylus that lags slightly. TechRadar was harder on the screen: a yellow hue, ghosting, lacking contrast and significant battery drain on a 2,300mAh battery. It also reports Android 13 and a stylus sold separately. Phone-first reading apps aren't tuned for E Ink the way Amazon's and Kobo's own software is, so expect to spend an evening on refresh settings. This one's for tinkerers.",
    ],
    skip: "you want to open a book and read. The Paperwhite or the Libra Colour is far easier.",
    image: IMG,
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
      labels={{ quick: "Bottom line", why: "How it reads on paper", buy: "Best match for", skip: "Maybe not if", verdict: "The one-line answer", method: "Where this comes from" }}
      answer="For most people the new Kindle Paperwhite is the e-reader to buy: a sharp 7-inch screen, warm light, waterproofing and weeks of battery. Take the 6-inch Kindle for the smallest and lightest, the Kindle Colorsoft for comics, the Kobo Libra Colour for library books and page buttons, the Kindle Scribe for handwritten notes, and the BOOX Go Color 7 if you want Android apps on E Ink."
      intro={[
        "E-reader specs barely differ from one model to the next, so I don't shop for them by spec. The real questions are where your books live and whether you want color or a pen. Amazon refreshed most of the Kindle range this autumn, which also pushed last year's models down a rung.",
        <>
          Kobo and BOOX bring color screens, page buttons and looser file support. If you'd rather have video and apps on a backlit screen, you want{" "}
          <Link href="/best-cheap-tablets-under-150" className={link}>
            a cheap tablet
          </Link>
          , not any of these.
        </>,
      ]}
      hero={{ src: IMG, alt: "E-readers compared: Kindle, Kobo and BOOX" }}
      tableTitle="Six e-readers at a glance"
      tableColumns={["Screen", "Storage", "Waterproof"]}
      products={products}
      howWePicked={
        <p className="text-base leading-relaxed text-muted-foreground mb-4">
          I haven't held any of these. What's here comes from the makers' spec sheets and from reviews at PCMag, Ars Technica, TechRadar, Tom's Guide, Android Central, Expert Reviews and the-ebook-reader.com, each credited where I lean on it. Battery figures labelled "Amazon claim" are Amazon's own. The picks and the reasoning are mine. See{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          for the longer version.
        </p>
      }
      extra={[
        {
          id: "kindle-vs-kobo",
          heading: "Kindle, Kobo or BOOX: it's really a store decision",
          body: [
            "The hardware is close enough that your bookstore should decide this. Buy ebooks from Amazon, use Kindle Unlimited, listen on Audible? Get a Kindle and accept the lock-in, because Kindle store books don't move to other brands.",
            "Among the 7-inch screens, my order is Paperwhite, then Libra Colour, then Colorsoft, and only because most people read text. The Paperwhite has the better store and software. The Libra Colour gets you buttons, library borrowing built in and 32GB on a similar-sized screen, so I'd steer anyone who borrows more than they buy toward it. Kindles can borrow US library books too, but you usually start the loan from your library's site or Libby and send it across. It's one extra step, every single time, and I'd notice it.",
            "BOOX is the third road. It runs Android, so every store's app works, and it's the fiddliest of the lot. The Scribe sits outside the contest: 400 g against the Paperwhite's 204 g tells you what it's for.",
          ],
        },
        {
          id: "color-e-ink",
          heading: "Do you actually need color?",
          body: [
            "Probably not, if you read novels. Color E Ink looks like a printed magazine page, and color images render at much lower resolution than black text (the BOOX above is 150 ppi against 300 ppi). The color layer also darkens the page. Comics, manga, children's books, cookbooks and travel guides are worth it. Everyone else gets a sharper page, and usually a lower price, from black and white.",
          ],
        },
        {
          id: "also-consider",
          heading: "Two more worth a look",
          body: [
            <>
              The Kindle Paperwhite Signature Edition (2026) uses the same 7-inch screen and adds an aluminum back, 32GB, an auto-adjusting light and pogo pins. Those pins are where Amazon's Page Turn Cover attaches, and that cover is the only way to get physical page-turn buttons on a new Kindle.{" "}
              <a href={amz("B0GV621HD7")} rel="sponsored nofollow noopener" className={link}>
                Check the Paperwhite Signature Edition on Amazon
              </a>
              .
            </>,
            <>
              The Kobo Clara BW is a 6-inch black-and-white Kobo with 16GB and IPX8 waterproofing, according to Kobo's page. If you read by the pool and borrow from a library, I'd take it over the basic Kindle.{" "}
              <a href={amz("B0D1KV8J76")} rel="sponsored nofollow noopener" className={link}>
                Check the Kobo Clara BW on Amazon
              </a>
              .
            </>,
          ],
        },
        {
          id: "related-guides",
          heading: "Packing for a long trip",
          body: [
            <>
              An e-reader lasts weeks on a charge, but your phone and headphones don't. My{" "}
              <Link href="/best-portable-chargers-for-travel" className={link}>
                portable chargers for travel
              </Link>{" "}
              guide covers power banks. Audible on a Kindle needs Bluetooth headphones, so see{" "}
              <Link href="/best-wireless-headphones-under-100" className={link}>
                budget wireless headphones
              </Link>{" "}
              or{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                noise-cancelling headphones
              </Link>
              . Buying one as a present? The{" "}
              <Link href="/tech-gift-guide" className={link}>
                tech gift guide
              </Link>{" "}
              has more ideas.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "What I'd check before buying",
        points: [
          { title: "Where your books live", body: "Mostly Kindle: stay on Kindle. Mostly library loans or EPUB: Kobo. A few different stores: BOOX." },
          { title: "Water, light and buttons", body: "The Paperwhite, Colorsoft and Libra Colour have both warm light and waterproofing. The basic 2026 Kindle and the BOOX don't. Buttons are built into the Libra Colour and Go Color 7, while a Kindle needs the Page Turn Cover, which only works with Signature Edition models." },
          { title: "Size, ads, storage", body: "Six inches fits a pocket, seven is the default, and the 11-inch Scribe is for PDFs and notes. Black-and-white Kindles show lock-screen offers unless you pay to remove them. 16GB holds thousands of books, so storage only matters for audiobooks, comics and PDFs." },
        ],
      }}
      verdict={[
        "Buy the Paperwhite. The people who shouldn't are the ones with a specific habit, and you already know if that's you.",
        "The one I'd talk you out of is the BOOX, unless fiddling with settings sounds like a good evening. The basic Kindle is fine but forgettable. And if you're shopping for the color, buy it for comics, not because it looks nicer on a novel.",
      ]}
      faqTitle="Quick questions, short answers"
      faq={[
        { q: "Upgrade from a 2024 Paperwhite?", a: "Probably not. Ars Technica found no notable screen or lighting gains, so you'd be paying for a lighter body, a moved power button and a replaceable battery." },
        { q: "Can a Kobo open my Kindle books?", a: "No. Kindle purchases are tied to Amazon's apps and devices. A BOOX with Google Play can install the Kindle app." },
        { q: "Library books on a Kindle?", a: "Yes in the US, through Libby or your library's site, then sent to the device. A Kobo has Libby and OverDrive built in." },
        { q: "Is color worth it for novels?", a: "No. Black and white is sharper, cheaper and lasts longer per charge." },
      ]}
      topics={["mobile", "travel"]}
      dealBox={{ productName: "E-Readers", href: `https://www.amazon.com/s?k=e-reader&tag=${TAG}` }}
    />
  );
}
