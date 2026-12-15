import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-cheap-tablets-under-150";
const SEO_TITLE = "Best Cheap Tablets Under $150 in 2026";
const TITLE = "Best Cheap Tablets Under $150 in 2026";
const DESCRIPTION =
  "The best cheap tablets under $150 in 2026: Fire HD 8, Lenovo Tab One and Amazon Kids Tablet 8 compared by screen, apps and storage. Check today's price.";
const IMG = illustrationPath("tablet");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tablet" });
}

const products: RoundupProduct[] = [
  {
    id: "fire-hd-8",
    name: "Amazon Fire HD 8 (2024)",
    label: "Best overall",
    url: amz("B0CVDN4QS6"),
    why: "The cheapest sensible tablet for reading and streaming.",
    specs: [
      ["Software", "Fire OS (no Google Play)"],
      ["Screen", "8-inch, 1280 x 800"],
      ["RAM / storage", "3GB / 32GB, microSD up to 1TB"],
      ["Battery (Amazon rating)", "Up to 13 hours mixed use"],
    ],
    body: [
      "I'd still pick this for a bedside Kindle-and-Prime tablet, with one big asterisk that I'll get to in the section below: Amazon has announced it's retiring the Fire name.",
      "The numbers, per How-To Geek: a 1280 x 800 screen at 189 ppi, a 3GB RAM base model, a 5MP rear camera, and a rated 13 hours of battery. Engadget's review was blunter about the weak points, calling out muted colors, a screen that struggles in direct sun and speakers that sound thin, and it's the software it blamed most. I agree with all of that and still think it's fine for the job.",
      "The linked configuration is the black 32GB model with lock-screen ads. The ad-free and 64GB versions cost more, so check the style picker.",
    ],
    buy: "You live in Prime Video, Kindle and Alexa, and mostly read or watch in bed.",
    pros: [
      "microSD slot for downloaded shows",
      "Fire OS is built around Prime Video, Kindle, Audible and Alexa",
    ],
    cons: [
      "No official Google Play Store, so no Gmail or Chrome",
      "The screen is soft and dim outdoors",
      "32GB runs out sooner than you'd think",
    ],
    skip: "you need Gmail, Chrome or anything from Google Play every day.",
    image: IMG,
  },
  {
    id: "lenovo-tab-one",
    name: "Lenovo Tab One",
    label: "Best Android tablet",
    url: amz("B0F1NHSFMF"),
    why: "Real Android with Google Play, 4GB of RAM and 64GB of storage.",
    specs: [
      ["Software", "Android with Google Play"],
      ["Screen", "8.7-inch, 1340 x 800"],
      ["RAM / storage", "4GB / 64GB, microSD"],
      ["Battery (Lenovo rating)", "Up to 12.5 hours of YouTube"],
    ],
    body: [
      "This is the one I'd buy if you need Google's apps. Lenovo's spec sheet lists a MediaTek Helio G85, 4GB of RAM, 64GB of storage with a microSD slot up to 1TB, a 5,100mAh battery, a 480-nit IPS panel and about 320 grams of weight. It's a budget-phone-class chip in a tablet body, which is fine for Chrome, Gmail, Maps and video.",
      "Two details I'd check before ordering. Lenovo's own spec page lists no power adapter and a USB 2.0 speed USB-C port, so confirm what's actually in the box on the listing. On support, Lenovo's UK page promises upgrades only up to Android 15 plus two years of security patches, and Notebookcheck reported patches running to March 2027, so I'd treat this as a two-year tablet. If the listing advertises a folio case, note that Lenovo's own sheet says bundled accessories: none.",
    ],
    buy: "You want a normal Android tablet with Google Play and don't need a big screen.",
    skip: "the live price has crept over $150, or you want a 10-inch screen for a shared couch. The Fire HD 8 is the better buy then.",
    image: IMG,
  },
  {
    id: "amazon-kids-tablet-8",
    name: "Amazon Kids Tablet 8",
    label: "Best for kids aged 3 to 6",
    url: amz("B0FLB1NJPY"),
    why: "Kid-proof case, a year of Kids+ and parent-approved Google Play.",
    specs: [
      ["Software", "Android with Google Play, parent-managed"],
      ["Screen", "8.7-inch"],
      ["RAM / storage", "4GB / 64GB"],
      ["In the box", "Protective case, 1 year of Amazon Kids+"],
    ],
    body: [
      "Amazon relaunched its Kids line in October 2026 on the same hardware as the new Alexa Tablet 8. The Verge reported the 8.7-inch Kids model has 64GB of storage, up to 14 hours of video playback and a Parent Dashboard that approves every Google Play download. Tom's Guide says the cases come in a thicker style for pre-kindergarten kids and a thinner one for age six and up, so check which style the listing shows.",
      "For this guide the problem is price: Amazon launched it at a list price well above $150. Treat it as a sale-only pick and check the live price before you decide it belongs on your shortlist.",
    ],
    buy: "You have a young child and want parental controls and a case sorted in one box.",
    skip: "your child is past about 6, or you'd have to pay more than your budget. A regular tablet with a good case works better for older kids.",
    image: IMG,
  },
  {
    id: "fire-hd-10",
    photoAsin: "B0CCZWKB91",
    name: "Amazon Fire HD 10 (2023)",
    label: "Best big screen (when in stock)",
    why: "A 10.1-inch 1920 x 1200 screen for Prime households.",
    specs: [
      ["Software", "Fire OS (no Google Play)"],
      ["Screen", "10.1-inch, 1920 x 1200"],
      ["RAM / storage", "3GB / 32GB, microSD up to 1TB"],
      ["Battery (Amazon rating)", "Up to 13 hours"],
    ],
    body: [
      "Notebookcheck lists the 2023 model at 3GB of RAM, a 224 ppi panel and about 434 grams. Amazon says its processor is about 25 percent faster than the 2021 model's. For video on a couch or kitchen counter, that sharper, larger screen is a real step up from the HD 8.",
    ],
    buy: "You're a Prime household that wants a bigger shared screen and can wait for stock at this budget.",
    skip: "you need Google Play apps. The Lenovo Tab One runs full Android.",
    note: "No live buy button here: a featured new offer for this model has often been out of stock. Use the Fire HD 8 until a new unit returns under $150.",
    image: IMG,
  },
  {
    id: "galaxy-tab-a9-plus",
    photoAsin: "B0D51NC57R",
    name: "Samsung Galaxy Tab A9+",
    label: "Best Android screen (when under $150)",
    why: "An 11-inch 90Hz screen and four speakers.",
    specs: [
      ["Software", "Android with Google Play (One UI)"],
      ["Screen", "11-inch, 1920 x 1200, 90Hz"],
      ["RAM / storage", "4GB / 64GB, microSD up to 1TB"],
      ["Audio", "Four speakers, Dolby Atmos"],
    ],
    body: [
      "On paper it's the best of the group. Notebookcheck measured about 493 cd/m2 peak brightness on the panel and listed the 90Hz refresh and four speakers among the pros, and its review headline highlighted four years of updates. Its cons were slow charging (about 3 hours for the 7,040mAh battery) and no charger in the box.",
      "It only belongs here when a new US unit is at or under $150. International imports are often cheaper but usually carry no US warranty, so avoid those.",
    ],
    buy: "You want the larger Android screen and Samsung's longer update support, but only at the right price.",
    skip: "you want a stylus. It doesn't support the S Pen.",
    note: "No live buy button here: a featured new offer under $150 is not always available. The Lenovo Tab One is the Android pick until one is.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Tablets"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      labels={{ quick: "In short", why: "The case for it", buy: "Good fit", skip: "Pass if", verdict: "Where I land", method: "Sourcing" }}
      answer="For reading and streaming, the Amazon Fire HD 8 is still the cheapest sensible tablet under $150. If you need Gmail, Chrome or other Google Play apps, get the Lenovo Tab One. The Amazon Kids Tablet 8 suits ages 3 to 6, though it usually costs more than this budget. Check the live price before you decide, since stock and offers move."
      intro={[
        "A tablet at this price is for streaming, reading and light browsing. It won't replace a laptop. What separates the options is software (Fire OS or full Android), screen size and whether you can add storage.",
        "One thing changed this autumn. In October 2026 Amazon announced a new line of Android-based Alexa Tablets and said it's dropping the budget Fire range, according to CNBC and Tom's Guide. That's why I've put an extra section about it below.",
      ]}
      picksNote="The Fire HD 10 and Galaxy Tab A9+ are covered below without buy buttons, because a new offer under $150 is not always available."
      hero={{ src: IMG, alt: "Cheap tablets under $150" }}
      tableTitle="Cheap tablets under $150 compared"
      tableColumns={["Software", "Screen", "RAM / storage"]}
      products={products}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I'm working from listings and reviews here, not from a tablet in my lap. The specs come from Amazon, Lenovo and Samsung listings and spec pages, plus reviews from How-To Geek, Engadget and Notebookcheck that I've credited above. See{" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
            how we research
          </a>
          .
        </p>
      }
      extra={[
        {
          id: "fire-line-ending",
          heading: "What Amazon dropping the Fire line means",
          body: [
            "CNBC reported that Amazon's new Alexa tablets cost far more than the old Fire range, with the cheapest 8-inch model starting well above this guide's budget. Amazon says the old Fire line is being phased out.",
            "For you, that probably means cheaper Fire stock is clearing out now and updates will thin out later. I couldn't find an official end-of-support date, so that's my inference, not a fact. If you buy a Fire tablet for a bedroom and a few years of Kindle, that's fine. If you want it to stay current for five, it isn't the best choice.",
          ],
        },
        {
          id: "renewed-ipad",
          heading: "What about a renewed iPad?",
          body: [
            "A new iPad costs well over $150. A certified renewed older iPad sometimes lands near that number, and it has better software and longer updates than a Fire tablet. But it's a used device with a shorter warranty and no microSD slot. If you try it, read the condition, battery note and seller carefully. I'm not linking one here.",
          ],
        },
        {
          id: "related-gear",
          heading: "Related guides",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              If the tablet is for a phone-first household, my{" "}
              <Link href="/best-phones-2026" className={link}>
                best phones of 2026
              </Link>{" "}
              guide might be the better starting point. For trips, there's a{" "}
              <Link href="/best-portable-chargers-for-travel" className={link}>
                portable chargers for travel
              </Link>{" "}
              guide. And headphones are in the{" "}
              <Link href="/best-wireless-headphones-under-100" className={link}>
                wireless headphones under $100
              </Link>{" "}
              piece.
            </p>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Choosing a cheap tablet",
        points: [
          { title: "Fire OS or Android", body: "Fire OS is built around Prime Video, Kindle, Audible and Alexa and has no Google Play. If you need Gmail, Chrome, Maps or a particular app, buy the Lenovo or Samsung." },
          { title: "Screen size", body: "8 inches is fine for reading and one-person video. For a shared couch screen, a 10- or 11-inch panel is worth waiting for." },
          { title: "Storage", body: "32GB fills up quickly after the system takes its cut. Add a microSD card if you download shows for trips." },
          { title: "Ads and chargers", body: "Cheaper Fire tablets show lock-screen ads, and some Android tablets (Lenovo, Samsung) don't include a charger. Read the listing's box contents." },
          { title: "Skip no-name tablets", body: "Unbranded tablets often overstate their RAM and rarely get security updates." },
        ],
      }}
      verdict={[
        "Fire HD 8 if you just want something to read and stream on. Lenovo Tab One if you need Google apps. The kids model if you have a 3 to 6 year old and can find it on sale.",
        "I wouldn't spend more here than you'd be happy to lose. These are disposable tablets, and that's a reasonable way to think about them.",
      ]}
      faqTitle="Cheap tablet FAQ"
      faq={[
        { q: "Is a tablet under $100 realistic?", a: "Sometimes. A new Fire HD 8 occasionally drops that low in sales, but check the live price and don't assume it. The other tablets here usually sit closer to $150." },
        { q: "Can I put Google Play on a Fire tablet?", a: "Not officially. People do sideload it, but it's unsupported and can break after an update. If you need Google apps every day, buy the Lenovo." },
        { q: "How much storage do I need?", a: "The 32GB Fire HD 8 fills up fast, which is why the microSD slot matters. 64GB (Lenovo, Kids Tablet 8, Galaxy Tab A9+) is more comfortable." },
        { q: "Is the Fire HD 8 okay for kids?", a: "For older kids who mainly watch videos or read, with a case, yes. For ages 3 to 6, the Kids Tablet 8 comes with a case and parent controls, and it needs a sale to fit this budget." },
        { q: "Is the Galaxy Tab A9+ still worth buying?", a: "At or under $150 for a new US unit, yes. Otherwise stick with the Lenovo Tab One." },
      ]}
      topics={["mobile", "deals"]}
      dealBox={{ productName: "Tablets Under $150", href: `https://www.amazon.com/s?k=tablets+under+150&tag=${TAG}` }}
    />
  );
}
