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
    why: "The 7-inch, waterproof Kindle with warm light and weeks of battery: the right e-reader for most people.",
    specs: [
      ["Screen", "7-inch E Ink, 300 ppi, flush front"],
      ["Storage", "16GB"],
      ["Waterproof", "Yes (IPX8)"],
      ["Front light", "Adjustable brightness and warmth"],
      ["Battery (Amazon claim)", "Up to 12 weeks"],
      ["Port", "USB-C"],
    ],
    body: [
      "The Paperwhite is the Kindle to buy unless you have a specific reason to go smaller, add color, or write on the screen. Amazon redesigned the whole Kindle family on October 1, 2026, and the new Paperwhite keeps the formula that made the 2024 model the default recommendation: a 7-inch, 300 ppi E Ink screen, an adjustable warm front light for reading at night, IPX8 water resistance, 16GB of storage, and battery life that Amazon rates at up to 12 weeks. What changed is the build. The screen now sits flush with the front instead of behind a raised border, the device is a little thinner and lighter (Ars Technica lists 204 grams versus 211 grams for the 2024 version), the power button moved off the bottom edge, and the battery is user-replaceable.",
      "Independent reviews are consistent about what this model is and is not. PCMag kept the Paperwhite at the top of its e-reader list in November 2026 and called it the best e-reader you can buy, while Ars Technica pointed out that the 2026 model has no notable screen or lighting upgrade over the 2024 Paperwhite. Read that as reassurance rather than a warning: the 2024 hardware was already excellent, so the new model is the same strong reading experience in a nicer shell. Amazon says its new display uses an oxide thin-film transistor backplane and has the highest contrast of any Paperwhite, which matters most for crisp text in bright sun.",
      "One cost to know about: the base Paperwhite shows sponsored lock-screen offers unless you choose the version without ads, which costs more. The Signature Edition adds an aluminum back, 32GB, an auto-adjusting light, double-tap page turns and pogo-pin accessories, but none of that changes how a book looks on the page.",
    ],
    pros: [
      "Sharp 7-inch 300 ppi screen with adjustable warmth",
      "IPX8 waterproofing for the bath, pool or beach",
      "Up to 12 weeks of battery per Amazon",
      "Thinner flush-front design and user-replaceable battery",
    ],
    cons: [
      "Little reason to upgrade from a 2024 Paperwhite",
      "Lock-screen ads on the base version",
      "No physical page buttons without an add-on accessory",
    ],
    buy: "Anyone who reads novels and non-fiction most days, buys or borrows from the Kindle store, uses Kindle Unlimited, or wants one e-reader that just works for years.",
    skip: "you mainly read comics, cookbooks or magazines (get the Colorsoft), you borrow most books from a public library through OverDrive (look at the Kobo Libra Colour), or you already own the 2024 Paperwhite.",
    image: IMG,
  },
  {
    id: "kindle-2026",
    name: "Amazon Kindle (2026, 16GB)",
    label: "Best budget Kindle",
    url: amz("B0FXJ9PGSJ"),
    why: "The smallest, lightest Kindle Amazon has made, for readers who want something truly pocketable.",
    specs: [
      ["Screen", "6-inch E Ink, flush front"],
      ["Storage", "16GB (32GB on the aluminum version)"],
      ["Waterproof", "No"],
      ["Front light", "Adjustable brightness"],
      ["Battery (Amazon claim)", "Up to 6 weeks"],
      ["Port", "USB-C"],
    ],
    body: [
      "The entry-level Kindle is the one to pick if size matters more than anything else. Amazon calls the 2026 model the most pocket-sized Kindle it has ever made: a 6-inch screen, 16GB of storage, up to 6 weeks of battery, and books that open about 30% faster than on the previous model. It now shares the flush-front glass look of the Paperwhite, and an aluminum-backed version with 32GB is available if you want a more premium feel. The Ebook Reader blog measured the plastic version at about 140 grams, which is noticeably lighter than any Paperwhite.",
      "Reviewers like the new design but are honest about the value. TechRadar described it as reading an old book with a new cover, and PCMag called it the same old Kindle with a sleeker design. Ars Technica went further and argued that a 2024 Paperwhite beats the 2026 basic Kindle on screen size, front light quality and waterproofing. That is the key trade-off: this Kindle is not waterproof, and Amazon does not list the Paperwhite's adjustable warm light for it. If you read in the bath or at the pool, spend the extra on the Paperwhite.",
      "Where the small Kindle shines is commuting and travel. It slips into a jacket pocket, works one-handed on a crowded train, and still gives you the full Kindle store, Kindle Unlimited, Audible playback over Bluetooth headphones, and Send to Kindle for documents.",
    ],
    pros: [
      "Lightest, most pocketable Kindle",
      "30% faster book opening than the last model (Amazon claim)",
      "Flush-front design with an optional aluminum back",
    ],
    cons: [
      "Not waterproof",
      "Smaller 6-inch page than the Paperwhite",
      "Shorter rated battery life than the Paperwhite",
    ],
    buy: "Commuters, travelers, kids moving up from paper books, and anyone who wants the smallest Kindle rather than the most features.",
    skip: "you read in the bath or by the pool, you like bigger text with more words per page, or you can stretch to the Paperwhite, which most reviewers see as the better value.",
    image: IMG,
  },
  {
    id: "kindle-colorsoft-2026",
    name: "Kindle Colorsoft (2026, 16GB)",
    label: "Best color Kindle",
    url: amz("B0GHT5P56N"),
    why: "Paper-like color for comics, cookbooks, travel guides and book covers, inside the Kindle store.",
    specs: [
      ["Screen", "7-inch color E Ink, flush front"],
      ["Storage", "16GB"],
      ["Waterproof", "Yes (IPX8)"],
      ["Front light", "Adjustable brightness and warmth"],
      ["Color", "Color highlights, color covers and comics"],
      ["Port", "USB-C"],
    ],
    body: [
      "Colorsoft is the Kindle for readers who want color without a glowing tablet screen. The 2026 model keeps the 7-inch size and waterproof build of the Paperwhite but adds a color E Ink display that Amazon says uses a light guide with nitride LEDs to make color brighter without washing out detail. It is redesigned with the same edge-to-edge, flush-front look as the rest of the 2026 lineup, and you can highlight passages in color.",
      "Be realistic about what color E Ink looks like. Colors are muted and paper-like rather than vivid, and color images show at a lower resolution than black text. PCMag's review of the 2026 Colorsoft praised the slimmer profile and solid build but noted the familiar color trade-offs, and Expert Reviews said owners of the previous Colorsoft do not need to upgrade. For graphic novels, manga covers, children's picture books, recipe photos and maps in travel guides, though, color makes a real difference compared with gray scale.",
      "The Colorsoft costs noticeably more than the Paperwhite. If you only read novels, the extra money buys nothing you will see on a page of text, so the Paperwhite remains the better choice for pure reading.",
    ],
    pros: [
      "Color E Ink that is easy on the eyes",
      "Waterproof, with warm light",
      "Full Kindle store, including color comics and manga",
    ],
    cons: [
      "Color is muted compared with a tablet",
      "Costs more than the Paperwhite for the same text quality",
      "Minor upgrade over the previous Colorsoft",
    ],
    buy: "Comic, manga and graphic novel readers, cooks who read recipe books, and families sharing picture books on a Kindle account.",
    skip: "you read only text, or you want vivid color video and web browsing. A tablet from our cheap tablets guide does that better.",
    image: IMG,
  },
  {
    id: "kobo-libra-colour",
    name: "Kobo Libra Colour",
    label: "Best Kindle alternative",
    url: amz("B0CZXX465Z"),
    why: "Physical page buttons, color E Ink and built-in library borrowing, without the Kindle store lock-in.",
    specs: [
      ["Screen", "7-inch color E Ink Kaleido 3"],
      ["Storage", "32GB"],
      ["Waterproof", "Yes"],
      ["Page buttons", "Yes, physical"],
      ["Library borrowing", "Built-in OverDrive"],
      ["Stylus", "Supported (Kobo Stylus 2, sold separately)"],
    ],
    body: [
      "The Libra Colour is the e-reader to get if you want to leave Amazon's ecosystem, or simply want buttons. It has a 7-inch color E Ink Kaleido 3 screen, two physical page-turn buttons beside the display, waterproofing, and 32GB of storage. Kobo builds OverDrive library borrowing straight into the home screen, so if your public library uses OverDrive or Libby, you can browse and borrow ebooks on the device itself without a computer.",
      "The Libra Colour also reads EPUB files natively, which makes it easy to load DRM-free books you buy from other stores. Kobo's own store and the Kobo Plus subscription cover new releases and audiobooks. WIRED's review pointed out that the color screen lets you write and highlight in color directly on the page, but that needs the Kobo Stylus 2, which is an extra purchase. Android Authority called it a favorite Kindle alternative and highlighted how comfortable the buttons make one-handed reading.",
      "The big limitation is the reverse of its strength: it cannot read books you bought in the Kindle store. If you already own a large Kindle library, switching means re-buying titles or keeping your Kindle for those books.",
    ],
    pros: [
      "Physical page-turn buttons",
      "OverDrive library borrowing built in",
      "Reads EPUB natively, 32GB of storage",
      "Color E Ink and stylus support",
    ],
    cons: [
      "No access to Kindle store purchases",
      "Stylus costs extra",
      "Color is muted, like all color E Ink",
    ],
    buy: "Heavy library borrowers, readers outside the Amazon ecosystem, and anyone who misses physical page buttons.",
    skip: "your library of books is already on Kindle, or you want the simplest setup with Kindle Unlimited and Audible.",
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
      "The third-generation Kindle Scribe is a big-screen Kindle and a paper-like notebook in one. Its 11-inch display is far larger than any regular Kindle, which suits PDFs, textbooks, sheet music and large-print reading. The pen is included, and you can write in notebooks, mark up documents, and add notes to books. The 2025 redesign made it thinner (5.4 mm versus 5.8 mm, according to the review blog the-ebook-reader.com) and moved to a quad-core processor.",
      "Reviewers split on it. TechRadar called it the best note-taking Kindle yet and loved writing and reading on it, but noted the taller shape can feel unwieldy; Tom's Guide called it an almost perfect e-reader and note-taker. PCMag was cooler, scoring it as average because of its price and software limits. That spread is useful: the Scribe is excellent if you will write on it often, and expensive if you will mostly read.",
      "If you want color for highlighting and sketches, Amazon also sells the Kindle Scribe Colorsoft, at a higher price. For pure reading on the go, a 7-inch Paperwhite is lighter and much cheaper.",
    ],
    pros: [
      "Huge 11-inch screen for PDFs and documents",
      "Pen included, with notebooks built in",
      "Thin aluminum design",
    ],
    cons: [
      "Expensive if you only read",
      "Large and tall for one-handed reading",
      "Not waterproof",
    ],
    buy: "Students, professionals who read and annotate PDFs, and anyone who journals or takes meeting notes by hand.",
    skip: "you read novels in bed or on a commute. A Paperwhite is easier to hold and costs far less.",
    image: IMG,
  },
  {
    id: "boox-go-color-7-gen-2",
    name: "BOOX Go Color 7 (Gen II)",
    label: "Best Android e-reader",
    url: amz("B0F58ZHCX2"),
    why: "Color E Ink with the Google Play Store, so Kindle, Kobo and library apps all run on one device.",
    specs: [
      ["Screen", "7-inch color E Ink (300 ppi black, 150 ppi color)"],
      ["Storage", "64GB plus microSD"],
      ["Waterproof", "No"],
      ["Page buttons", "Yes, programmable"],
      ["Software", "Android with Google Play Store"],
      ["Stylus", "Supported"],
    ],
    body: [
      "The BOOX Go Color 7 Gen II is for readers whose books live in several places. Because it runs Android with the Google Play Store, you can install the Kindle app, the Kobo app, Libby, comic apps and note apps side by side, instead of choosing one store. PCMag named it the best color e-reader on its November 2026 list, citing its 7-inch color E Ink screen (300 ppi for black text and 150 ppi for color), two programmable page buttons, 64GB of storage with microSD expansion, and stylus support for notes.",
      "The flexibility comes with trade-offs PCMag also flagged: an older Android version, no official water resistance, and a stylus that lags slightly. Third-party reading apps were built for phones, so they are not as tuned for E Ink as Amazon's or Kobo's own software, and battery life is shorter when apps run in the background.",
      "Think of it as a tinkerer's e-reader. It rewards people who like to configure refresh modes and app settings, and it can frustrate people who want to open a book and read.",
    ],
    pros: [
      "Google Play Store: Kindle, Kobo and Libby apps on one device",
      "Programmable page buttons",
      "64GB plus microSD expansion",
    ],
    cons: [
      "Not waterproof",
      "Older Android version",
      "More setup than a Kindle or Kobo",
    ],
    buy: "Readers with books spread across several stores, comic readers who use multiple apps, and people who want an E Ink notepad too.",
    skip: "you want the simplest, most polished reading experience. The Paperwhite or Kobo Libra Colour is easier.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="E-readers"
      title={TITLE}
      updated="December 11, 2026"
      description={DESCRIPTION}
      answer="The best e-reader for most people in 2026 is the new Kindle Paperwhite: a sharp 7-inch screen, warm light, waterproofing and weeks of battery. Get the 6-inch Kindle if you want the smallest model, the Kindle Colorsoft for comics and color books, the Kobo Libra Colour for library borrowing and page buttons, the Kindle Scribe for handwritten notes, and the BOOX Go Color 7 if you want Android apps on E Ink."
      intro={[
        "Amazon replaced its whole Kindle lineup in October 2026, so the e-reader you would have bought last year is no longer the newest one on the shelf. The new Kindle, Paperwhite and Colorsoft all share a flush-front screen, thinner bodies and user-replaceable batteries, while Kobo and BOOX keep pushing color screens, page buttons and open file support. This guide sorts out which model fits which reader.",
        <>
          This is a research-based guide. We compared maker specifications, independent reviews from outlets such as PCMag, Ars Technica, TechRadar and WIRED, and owner feedback; we do not publish scores or star ratings. If you would rather read on a backlit screen that also does video and apps, see our{" "}
          <Link href="/best-cheap-tablets-under-150" className={link}>
            best cheap tablets
          </Link>{" "}
          guide instead.
        </>,
      ]}
      hero={{ src: IMG, alt: "E-readers compared: Kindle, Kobo and BOOX" }}
      tableTitle="Best e-readers compared"
      tableColumns={["Screen", "Storage", "Waterproof"]}
      products={products}
      extra={[
        {
          id: "kindle-vs-kobo",
          heading: "Kindle vs Kobo vs BOOX: which ecosystem should you pick?",
          body: [
            "The device matters less than the store behind it. Kindle e-readers are the easiest choice if you already buy ebooks from Amazon, use Kindle Unlimited, or listen on Audible: your library syncs across the Kindle app on your phone, Whispersync remembers your page, and Send to Kindle handles personal documents. The trade-off is lock-in, because Kindle store books do not move to other brands of e-reader.",
            "Kobo is the strongest choice for public library borrowers and for people who buy DRM-free EPUB books. OverDrive borrowing is built into the device, EPUB files load natively, and the Kobo Store plus Kobo Plus cover mainstream bestsellers. Kindles can borrow library books too in the US, but you usually start the loan in a browser or the Libby app and send it to your Kindle.",
            "BOOX takes a third route: it runs Android, so you can install the Kindle, Kobo and Libby apps side by side. That is the most flexible option and also the most fiddly. If you want to open a book and read without setup, pick a Kindle or Kobo; if you want one device for every store and a notebook too, BOOX is worth the learning curve.",
          ],
        },
        {
          id: "color-e-ink",
          heading: "Is a color e-reader worth it in 2026?",
          body: [
            "Color E Ink has improved, but it still looks like a printed page in a magazine, not like a phone screen. Colors are soft, and color images are shown at a lower resolution than black text (on the BOOX Go Color 7, for example, 150 ppi for color versus 300 ppi for black). Text on a color screen can also look a touch darker than on a black-and-white Paperwhite, because of the extra color filter layer.",
            "Color is worth paying for if you read comics, manga, graphic novels, children's picture books, cookbooks or travel guides, or if you like color-coded highlights. If you mostly read novels, a black-and-white screen is sharper, usually cheaper, and lasts longer between charges.",
          ],
        },
        {
          id: "also-consider",
          heading: "Also worth a look",
          body: [
            <>
              <strong>Kindle Paperwhite Signature Edition (2026):</strong> the same 7-inch screen as the Paperwhite, plus an aluminum back, 32GB, an auto-adjusting light, double-tap page turns and pogo-pin charging. Amazon's new Page-Turn Cover, which adds physical page buttons, works only with the Signature Edition models.{" "}
              <a href={amz("B0GV621HD7")} rel="sponsored nofollow noopener" className={link}>
                Check the Paperwhite Signature Edition on Amazon
              </a>
              .
            </>,
            <>
              <strong>Kobo Clara BW:</strong> a compact 6-inch, waterproof black-and-white Kobo with 16GB and the same OverDrive library borrowing as the Libra Colour. It is the small Kobo to choose over the basic Kindle if you borrow from a library and read by the pool.{" "}
              <a href={amz("B0D1KV8J76")} rel="sponsored nofollow noopener" className={link}>
                Check the Kobo Clara BW on Amazon
              </a>
              .
            </>,
          ],
        },
        {
          id: "related-guides",
          heading: "Reading on the go",
          body: [
            <>
              E-readers last weeks on a charge, but a long trip can still drain a phone and headphones. Our{" "}
              <Link href="/best-portable-chargers-for-travel" className={link}>
                portable chargers for travel
              </Link>{" "}
              guide covers airline-safe power banks with USB-C, which charge every e-reader on this page. To listen to Audible on a Kindle you need Bluetooth headphones, and our{" "}
              <Link href="/best-wireless-headphones-under-100" className={link}>
                budget wireless headphones
              </Link>{" "}
              and{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                noise-cancelling headphones
              </Link>{" "}
              guides have options for every budget. Shopping for someone else? Our{" "}
              <Link href="/tech-gift-guide" className={link}>
                tech gift guide
              </Link>{" "}
              lists more ideas.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose an e-reader",
        intro: "Start with where your books come from, then pick the screen size and features that match how and where you read.",
        points: [
          { title: "Store and library first", body: "If your books are on Kindle, stay with a Kindle. If you borrow most books from a public library or buy EPUB files, a Kobo is simpler. If you use several stores, an Android BOOX can run all their apps." },
          { title: "Screen size", body: "6-inch models (basic Kindle, Kobo Clara) are the most pocketable. 7-inch models (Paperwhite, Colorsoft, Libra Colour, Go Color 7) show more words per page and suit larger fonts. 10 to 11-inch models like the Kindle Scribe are best for PDFs and notes." },
          { title: "Warm light and waterproofing", body: "An adjustable warm light makes night reading easier on the eyes, and IPX8-style waterproofing lets you read in the bath or at the beach. The Paperwhite, Colorsoft and Kobo Libra Colour have both; the basic 2026 Kindle and the BOOX Go Color 7 are not waterproof." },
          { title: "Black-and-white or color", body: "Black-and-white E Ink is sharper for text and usually cheaper. Color E Ink is worth it for comics, picture books, cookbooks and color highlights." },
          { title: "Page buttons and writing", body: "Physical buttons help one-handed reading; the Kobo Libra Colour and BOOX Go Color 7 have them built in, and Amazon sells a button cover for its Signature Editions. If you want to write by hand, choose a stylus model such as the Kindle Scribe." },
          { title: "Ads and storage", body: "Some Kindles show lock-screen offers unless you buy the ad-free version. 16GB holds thousands of ebooks; more storage mainly matters for audiobooks, comics and PDFs." },
        ],
      }}
      verdict={[
        "Buy the 2026 Kindle Paperwhite if you are not sure: it is the best balance of screen, waterproofing, warm light and battery life. Choose the 6-inch Kindle if you want the smallest and lightest model, the Kindle Colorsoft if you read comics or color books, the Kobo Libra Colour if you borrow from a library or want page buttons, the Kindle Scribe if you will write on it, and the BOOX Go Color 7 Gen II if you want Android apps on an E Ink screen.",
      ]}
      faqTitle="E-reader questions"
      faq={[
        { q: "What is the best e-reader in 2026?", a: "The 2026 Kindle Paperwhite for most people. It has a 7-inch 300 ppi screen, an adjustable warm light, IPX8 waterproofing and up to 12 weeks of battery per Amazon. The Kobo Libra Colour is the best alternative if you do not want to be tied to the Kindle store." },
        { q: "Is the new 2026 Kindle Paperwhite worth upgrading to from the 2024 model?", a: "Usually not. Reviewers such as Ars Technica note that the 2026 Paperwhite has no notable screen or lighting upgrade over the 2024 model; the changes are a thinner flush-front design, a moved power button and a user-replaceable battery. It is a strong upgrade from a Paperwhite that is three or more generations old." },
        { q: "Should I get the basic Kindle or the Kindle Paperwhite?", a: "Get the Paperwhite if you can. It has a larger 7-inch screen, waterproofing, warm light and longer rated battery life. The basic 6-inch Kindle makes sense if you want the smallest, lightest model and will not read near water." },
        { q: "Can I borrow library books on a Kindle or Kobo?", a: "Yes on both in the US, but it works differently. Kobo e-readers have OverDrive built in, so you browse and borrow on the device. On a Kindle, you typically borrow through the Libby app or your library's website and send the loan to your Kindle. Availability depends on your library." },
        { q: "Is a color e-reader good for reading novels?", a: "It works, but a black-and-white e-reader is sharper and usually cheaper for text. Color E Ink is worth it for comics, manga, picture books, cookbooks and color highlights." },
        { q: "Can a Kobo read Kindle books?", a: "Not books bought in the Kindle store, because they are tied to Amazon's apps and devices. A Kobo reads EPUB, PDF and other open formats. An Android e-reader such as the BOOX Go Color 7 can install the Kindle app, which is the main way to read Kindle purchases on a non-Amazon E Ink device." },
        { q: "How long do e-readers last?", a: "Many last five years or more because the screens use little power and the software needs are light. The 2026 Kindles also have user-replaceable batteries, which should help them last longer. Waterproof models handle spills and bath reading better." },
      ]}
      topics={["mobile", "travel"]}
      dealBox={{ productName: "E-Readers", href: `https://www.amazon.com/s?k=e-reader&tag=${TAG}` }}
    />
  );
}
