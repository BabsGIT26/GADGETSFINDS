import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/samsung-galaxy-s26-ultra-article";
const URL = "https://link.amazon/B0fmcHcOS";
const URL_512 = "https://link.amazon/B04x4GPvX";
const ASIN = "B0G4SX9GDX";
const SEO_TITLE = "Galaxy S26 Ultra 256GB Holiday Deal";
const TITLE = "Samsung Galaxy S26 Ultra";
const DESCRIPTION =
  "Unlocked Galaxy S26 Ultra 256GB, 20% off in the holiday deals. Privacy Display, 200MP camera, and 60W charging. Check it on Amazon.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "phone",
    asin: ASIN,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Phones"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["mobile"]}
      answer="The unlocked Galaxy S26 Ultra 256GB is the same 2026 flagship as the 512GB model, and it is the one at 20% off in the holiday deals."
      image={{ src: illustrationPath("phone"), alt: "Samsung Galaxy S26 Ultra", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="The 256GB unlocked Ultra while that listing is 20% off for the holiday deals"
      glance={[
        ["This listing", "256GB, unlocked, 20% off in the holiday deals"],
        ["Memory", "12GB of RAM on the 256GB and the 512GB. No card slot"],
        ["Display", "6.9-inch Dynamic AMOLED 2X, 1440 by 3120, 120Hz, HDR10+"],
        ["Privacy", "Built-in Privacy Display. Whole screen, an app, or alerts"],
        ["Chip", "Snapdragon 8 Elite Gen 5 for Galaxy"],
        ["Cameras", "200MP main, 10MP 3x, 50MP 5x, 50MP ultrawide, 12MP front"],
        ["Battery", "5,000 mAh. 60W Super Fast Charging 3.0"],
        ["Body", "S Pen. IP68. US 1-year warranty on the unlocked phone"],
      ]}
      why={[
        "The holiday listing is the 256GB unlocked Galaxy S26 Ultra, at 20% off. Samsung gives that storage 12GB of RAM, the same memory as the 512GB model. The 1TB model is the one with 16GB. There is no memory card slot on any of them.",
        "Privacy Display is built into the panel, and Samsung offers it only on the S26 Ultra. Turn it on from the Quick Panel. Straight on, the screen stays readable. From the side it dims. It can cover the whole screen, one app, or incoming notifications and passwords. The phone is unlocked, and the S Pen is part of the Ultra.",
      ]}
      skip={[
        "Skip it if you already own a recent Ultra. Wired and The Guardian both say it is not a big step from the S25 Ultra, and Wired says you do not need to upgrade from a flagship Galaxy from the last year or two unless something is wrong with it.",
        "Skip it if you want a small phone. Ars Technica calls it a very big and heavy phone, and it has a 6.9-inch screen.",
        "Skip it if magnetic accessories matter. Wired notes that it is only Qi2 Ready, so the faster wireless speeds and magnetic mounting need a magnetic case, unlike Google's Pixel 10 phones.",
      ]}
      sections={[
        {
          heading: "Who the Galaxy S26 Ultra is for",
          body: [
            "The S26 Ultra is for people who want one phone that does everything: a large bright screen, four rear cameras, a built-in S Pen, a very fast chip, and long software support. Ars Technica summed it up as the everything phone, noting that Samsung promises seven years of updates and that the phone is fast enough to remain usable that long.",
            "It is a good fit for anyone coming from a phone that is three or more years old, for people who take a lot of photos at different zoom levels, and for anyone who reads sensitive things in public, because of the Privacy Display.",
          ],
        },
        {
          heading: "Privacy Display: what reviewers found",
          body: [
            "Privacy Display is a hardware mode built into the screen, and it is exclusive to the S26 Ultra. Wired found it works like a privacy screen protector that you can switch on and off, and said that from straight on there was no visual sign it was enabled. From the side, the screen goes much dimmer and harder to read. You can set it to turn on automatically for selected apps, notifications, and passwords. Wired used it with banking and messaging apps.",
            "There is a stronger mode, Maximum Privacy Protection, from the quick settings. Wired says it makes the screen near impossible to read from the side, but the display looks washed out, so use it only when you need to. It is a manual toggle every time. Wired also noted complaints online about image quality, but did not see fuzzy text or brightness problems. If screen quality in all conditions matters to you, look at the screen in person first.",
          ],
        },
        {
          heading: "256GB or 512GB",
          body: [
            "The phone is the same either way: the display, the cameras, the chip, the battery, and the 12GB of RAM. The difference is the storage. The button on this page is the 256GB listing. Open that listing and confirm it still says 256GB, unlocked, and the discount you expect before you buy.",
            <>
              The 512GB model is the larger storage of the two with 12GB of RAM. It is a separate listing:{" "}
              <a href={URL_512} className={link} rel="nofollow sponsored noopener">
                Galaxy S26 Ultra 512GB on Amazon
              </a>
              . With no memory card slot, think about how much 4K and 8K video and offline media you keep, because that is what fills storage fastest.
            </>,
          ],
        },
        {
          heading: "Performance and battery",
          body: [
            "The Snapdragon 8 Elite Gen 5 for Galaxy is the fastest mobile chip in reviewers' tests. Wired recorded the highest benchmark scores it had seen on a phone and played Genshin Impact at maximum settings without trouble, and said the phone spreads heat through the body instead of building hot spots. Ars Technica called its performance class-leading.",
            "The battery is 5,000 mAh. Wired's reviewer had a day with seven hours of screen time and did not need a charger until bedtime, and said that on light or average use there is no need to charge every night. Wired also wished Samsung would adopt silicon-carbon batteries, as Chinese phone makers have.",
            "Wired charging is Super Fast Charging 3.0 at 60W, which Samsung says reaches about 75% in around 30 minutes. The power adapter is sold separately, so use a Samsung 60W charger for that speed. The phone also supports Super Fast Wireless Charging and Wireless PowerShare, which are slower than the cable.",
          ],
        },
        {
          heading: "Cameras",
          body: [
            "The rear cameras are a 200MP main camera at f/1.4, a 10MP 3x telephoto, a 50MP 5x periscope, and a 50MP ultrawide. The front camera is 12MP and video goes up to 8K. Wired called it a versatile and fun system, with brighter, sharper low-light photos than last year because of the wider apertures, and a very steady Horizon Lock video mode that needs good light.",
            "It is not the best at everything. Wired preferred Google's color, exposure, and contrast on the Pixel 10 Pro, and noted that in low light you may get slightly blurry shots if you are not still. Ars Technica described the cameras as solid.",
          ],
        },
        {
          heading: "Galaxy AI and software",
          body: [
            <>
              Both Wired and Ars Technica say several AI features are not very useful or reliable yet, and Wired found Now Brief unhelpful so far and the Samsung keyboard frustrating, switching to Gboard. Useful ones it called out were call screening, the document scanner, and Audio Eraser. Ars Technica notes a toggle for on-device-only AI processing, and Wired says most of the AI features can be disabled in a few minutes. For how the S26 Ultra sits next to the other 2026 flagships, see our{" "}
              <a href="/best-phones-2026" className={link}>best phones of 2026</a>.
            </>,
          ],
        },
        {
          heading: "The build and the S Pen",
          body: [
            "The phone has a metal frame with Gorilla Armor 2 on the front, an anti-reflective glass, and Gorilla Glass Victus 2 on the back. It is IP68 rated and keeps a physical SIM slot, which Ars Technica pointed out. Both Ars Technica and Wired noted that the camera bump is thick, so the phone rocks on a table without a case. The S Pen is built in at the bottom edge, and the phone has a 6.9-inch Dynamic AMOLED 2X display at 1440 by 3120, 1Hz to 120Hz, with peak brightness up to 2,600 nits.",
          ],
        },
        {
          heading: "How it compares with the alternatives",
          sub: [
            {
              heading: "Galaxy S26+",
              body: [
                "Ars Technica says the Plus now makes less sense as a downgrade than it used to. The S26+ has a 50MP main camera, a 10MP 3x telephoto, no 5x periscope, a 4,900 mAh battery, and no S Pen, so the Ultra's extra cameras and stylus are what you pay for.",
              ],
            },
            {
              heading: "iPhone Pro Max and Pixel 10 Pro",
              body: [
                <>
                  Wired found gameplay slightly smoother on the iPhone 17 Pro and preferred the Pixel 10 Pro's camera tuning. If you already live in Apple's world, the iPhone is the natural alternative. Our{" "}
                  <a href="/best-phones-2026" className={link}>best phones of 2026</a>{" "}
                  guide compares the field, and the{" "}
                  <a href="/best-foldable-phones-2026" className={link}>best foldable phones</a>{" "}
                  guide covers the other Samsung direction.
                </>,
              ],
            },
          ],
        },
        {
          heading: "Setup and use tips",
          bullets: [
            "Set up Privacy Display for your banking and messaging apps first, then decide if you want Maximum Privacy for travel.",
            "Buy a case. The camera bump makes the phone wobble on a table, and a magnetic case adds the Qi2 magnet speeds Samsung does not build in.",
            "Pair it with a Samsung 60W charger to get the quoted charging speed.",
            "Turn on on-device-only AI if you prefer your data stay on the phone, and disable AI features you do not want.",
            "If you dislike Samsung's keyboard, try Gboard, as the Wired reviewer did.",
            <>
              Add a travel power bank from the{" "}
              <a href="/best-portable-chargers-for-travel" className={link}>best portable chargers for travel</a>.
            </>,
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "The button below is the 256GB holiday listing. Confirm it says Galaxy S26 Ultra, 256GB, unlocked, sold new, and that the discount is still on the page.",
            "256GB and 512GB both have 12GB of RAM. The 1TB model is the one with 16GB.",
            "There is no memory card slot.",
            "A 60W charger is not in the box.",
          ],
        },
        {
          heading: "The verdict",
          body: [
            "The Galaxy S26 Ultra is an excellent all-round Android flagship. Reviewers praise the screen and Privacy Display, the performance, the battery, and the long update promise. They mark it down for size, a thick camera bump, no built-in Qi2 magnets, and AI features that are not all useful. Buy it if you are coming from an older phone and want one device that does everything. Skip it if you have a recent Ultra or want something smaller.",
          ],
        },
        {
          heading: "Where this information comes from",
          body: [
            <>
              This page uses Samsung&apos;s specifications and published reviews. We did not test the phone ourselves. See{" "}
              <a href="/how-we-research" className={link}>how we research</a>. Reviews we read:
            </>,
          ],
          bullets: [
            <><a href="https://www.wired.com/review/samsung-galaxy-s26-ultra/" className={link} target="_blank" rel="nofollow noopener noreferrer">WIRED</a>: Privacy Display, performance, battery, and cameras.</>,
            <><a href="https://arstechnica.com/reviews/2026/03/samsung-galaxy-s26-ultra-review-private-and-performant/" className={link} target="_blank" rel="nofollow noopener noreferrer">Ars Technica</a>: build, updates, comparison with the S26 and S26+, and AI.</>,
            <><a href="https://www.theguardian.com/technology/2026/mar/16/samsung-galaxy-s26-ultra-review" className={link} target="_blank" rel="nofollow noopener noreferrer">The Guardian</a>: the review headline and upgrade advice.</>,
          ],
        },
      ]}
      faqTitle="Galaxy S26 Ultra questions"
      faq={[
        { q: "Which storage is 20% off?", a: "The 256GB unlocked listing is the holiday deal at 20% off. The 512GB model is a separate listing." },
        { q: "Does the 256GB model have less RAM?", a: "No. Samsung pairs both the 256GB and the 512GB models with 12GB of RAM. The 1TB model has 16GB." },
        { q: "What is Privacy Display?", a: "A built-in mode on the S26 Ultra. From the side the screen dims, while it stays readable straight on. It can hide the whole screen, one app, or notifications and passwords." },
        { q: "Does the box include a charger?", a: "No. Super Fast Charging 3.0 is 60W, and Samsung sells the adapter separately. A lower-watt charger still works, just slower." },
        { q: "How long does the battery last?", a: "Reviewers report a full day, with one reviewer reaching seven hours of screen time before bedtime. On light or average use, you may not need to charge every night." },
        { q: "Does it support Qi2 magnets?", a: "It is Qi2 Ready, not built with magnets. Faster wireless speeds and magnetic mounting need a magnetic case." },
        { q: "Is it worth upgrading from a Galaxy S25 Ultra?", a: "Reviewers say it is a modest step. Wired says you do not need to upgrade from a flagship from the last year or two unless something is wrong. The Privacy Display is the main new feature." },
        { q: "Does it have a memory card slot?", a: "No. Choose your storage when you buy. The 256GB and 512GB models both have 12GB of RAM." },
      ]}
      products={["Samsung Galaxy S26 Ultra, unlocked, 256GB"]}
      dealBox={{ productName: "Samsung Galaxy S26 Ultra 256GB", href: URL }}
    />
  );
}
