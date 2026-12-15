import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-smartwatches-under-350";
const SEO_TITLE = "Best Smartwatches Under $350 in 2026";
const TITLE = "Best Smartwatches Under $350 in 2026";
const DESCRIPTION =
  "The best smartwatches under $350 in 2026: Apple Watch SE 3, Galaxy Watch 7, Garmin Forerunner 165 and Pixel Watch 3, matched to your phone. Check today's price.";
const IMG = illustrationPath("watch");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "watch" });
}

const products: RoundupProduct[] = [
  {
    id: "apple-watch-se-3",
    name: "Apple Watch SE 3 (GPS, 40mm)",
    label: "Best for iPhone",
    url: amz("B0FQFW7M9H"),
    why: "The SE finally gets an always-on screen and fast charging.",
    specs: [
      ["Works with", "iPhone only"],
      ["Battery (maker rating)", "Up to 18 hours"],
      ["GPS", "Built in"],
      ["Case", "40mm, 26.3 g, 50m water resistant"],
    ],
    body: [
      "If you have an iPhone, this is where I'd start and probably stop. Apple's spec sheet lists the S10 chip, an always-on LTPO display at 1,000 nits, a temperature sensor, sleep apnea notifications and sleep score. The Verge's review was warm about it, and its main complaints were the thick bezels and wanting a bit more battery.",
      "Speaking of battery, Apple rates it at 18 hours of normal use and 32 in Low Power Mode, so it's a nightly charger. What changed is how fast: Apple says 15 minutes gives about 8 hours of use, and 8 minutes covers a night of sleep tracking. That makes the charge-it-while-you-shower habit easy.",
      "What you give up against the pricier Series is ECG and blood oxygen. The Verge argued most people get more from the sleep and cycle features than from those two. I agree, with one exception: if a doctor has told you to watch your heart rhythm, spend the extra.",
      "The linked listing is the GPS 40mm in Midnight with the small/medium band. The 44mm and cellular versions are separate listings.",
    ],
    skip: "you use Android, which can't pair with it at all, or you need ECG or SpO2.",
    image: IMG,
  },
  {
    id: "galaxy-watch-7",
    name: "Samsung Galaxy Watch 7 (40mm, Bluetooth)",
    label: "Best for Android",
    url: amz("B0D1YQKDML"),
    why: "Sapphire glass, dual-frequency GPS and plenty of health sensors.",
    specs: [
      ["Works with", "Android, best on Galaxy phones"],
      ["Battery (maker rating)", "About 30 hours (40mm)"],
      ["GPS", "Dual-frequency"],
      ["Case", "40mm, 28.8 g, 5 ATM and IP68"],
    ],
    body: [
      "Of the four, this has the most hardware for the money. PhoneArena's spec page lists a 1.3-inch Super AMOLED with sapphire protection, an Exynos W1000 on 3nm, ECG, blood oxygen, a temperature sensor and 5 ATM plus IP68. At 28.8 g it's light.",
      "The catch is battery. PhoneArena's review of the Watch 7 was headlined as falling short of its battery promises, and the 300mAh cell on the 40mm is small. Plan on charging every night, or at least every second day.",
      "It's also a 2024 watch. Samsung has since released the Watch 8, and Tom's Guide said it would happily recommend either, with the newer one worth the extra only if you want things like the redesigned case. For the price cap here, the older one is the easy call.",
      "Some Samsung Health features, like sleep apnea alerts, need a compatible Galaxy phone. The linked model is the 40mm Bluetooth version.",
    ],
    skip: "you want a week of battery, or you're on a non-Samsung Android phone and care most about the Samsung-only health features.",
    image: IMG,
  },
  {
    id: "garmin-forerunner-165",
    name: "Garmin Forerunner 165",
    label: "Best for running",
    url: amz("B0CT3SGHXL"),
    why: "Days of battery and real training tools on any phone.",
    specs: [
      ["Works with", "iPhone or Android"],
      ["Battery (maker rating)", "Up to 11 days; 19 hours GPS"],
      ["GPS", "Multi-constellation (not multiband)"],
      ["Case", "43mm, 39 g, 5 ATM"],
    ],
    body: [
      "This is a runner's watch that happens to tell you the time and show your texts. Garmin rates 11 days in smartwatch mode and 19 hours in GPS-only mode. DC Rainmaker's review notes it drops to roughly 4 days with the always-on display switched on, which is the number I'd plan around if you like a screen that's always lit.",
      "It has a 1.2-inch AMOLED touchscreen, five physical buttons so you can run with wet or gloved hands, a barometric altimeter and Garmin Pay. DC Rainmaker also flagged the GPS as multi-GNSS but not multiband, so tall-building routes are where a dual-frequency watch like the Galaxy Watch 7 should do better.",
      "The linked model is the regular 165, not the Music version, so there's no offline Spotify.",
      "One more thing. Garmin released the Forerunner 70 and 170 in May 2026. The 165 is the older design now, which is a reason to compare live prices before you buy.",
    ],
    skip: "you want to answer messages from your wrist, run apps, or use offline music. That's a different watch.",
    image: IMG,
  },
  {
    id: "pixel-watch-3",
    name: "Google Pixel Watch 3 (41mm, Wi-Fi)",
    label: "Best for Pixel phones",
    url: amz("B0D912YVPQ"),
    why: "Bright screen, Fitbit tracking and clean Wear OS.",
    specs: [
      ["Works with", "Android, best on Pixel"],
      ["Battery (maker rating)", "Up to 24 hours always-on; 36 hours saver"],
      ["GPS", "Built in"],
      ["Case", "41mm, about 31 g, 5 ATM and IP68"],
    ],
    body: [
      "Google's own spec page lists a 307mAh battery, up to 24 hours with the always-on display, and a quick charger that reaches 50 percent in about 24 minutes. The display peaks at 2,000 nits. It carries ECG, SpO2, UWB and a Snapdragon W5 chip running Wear OS.",
      "The reason to buy one is that it feels like Google's own product: Wallet, Maps and Assistant are all first-party, and the Fitbit side supplies the heart and sleep data. The reason not to is that it's two Pixel Watch generations back now, and Google has already released newer ones.",
      "The linked listing is the 41mm Wi-Fi model, not LTE and not the 45mm.",
    ],
    skip: "you're on an iPhone, or you don't want to charge every night. The Forerunner outlasts it by a wide margin.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Smartwatches"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      labels={{ quick: "Short answer", why: "What I make of it", skip: "Not for you if" }}
      answer="Your phone decides this. On iPhone, buy the Apple Watch SE 3. On Android, the Galaxy Watch 7 gives you the most hardware, and the Pixel Watch 3 makes sense if you own a Pixel. If you run, or you hate charging every night, the Garmin Forerunner 165 works with either phone and lasts days."
      intro={[
        "I haven't worn any of these. What follows comes from the makers' spec sheets and from outlets that did wear them, and I name those where it matters.",
        "Three of the four aren't the newest in their line, and that's deliberate. Under a $350 cap, last generation is often the sane buy. Apple's Series 12 came out in September 2026 and sits above this budget.",
        <>
          If you want recovery and sleep numbers but no screen on your wrist, my{" "}
          <Link href="/whoop-5-mg-screenless" className={link}>
            WHOOP 5.0 MG guide
          </Link>{" "}
          covers that instead.
        </>,
      ]}
      hero={{ src: IMG, alt: "Smartwatches under $350" }}
      tableTitle="Smartwatches under $350 compared"
      tableColumns={["Works with", "Battery (maker rating)", "GPS"]}
      products={products}
      howWePicked={false}
      extra={[
        {
          id: "battery-reality",
          heading: "Battery numbers, in plain terms",
          body: [
            "Three of these will want a charger every night, and one won't. The Apple, Samsung and Pixel watches are all rated in hours, not days, and both Apple and Google quote quick top-ups. If you wear a watch to sleep, the Garmin is the only one here where you don't have to choose between sleep tracking and a full battery at breakfast.",
            "None of that matters much if you're fine with a short evening charge. It matters a lot if you're not.",
          ],
        },
      ]}
      buyingGuide={{
        heading: "Choosing between them",
        points: [
          { title: "Phone first", body: "Apple Watch needs an iPhone. Galaxy and Pixel watches need Android and work best with their own brand's phones. The Garmin pairs with both." },
          { title: "Health sensors", body: "ECG and sleep apnea alerts are screening features and vary by watch and phone. They're useful prompts, not diagnoses." },
          { title: "GPS or LTE", body: "GPS-only models track a run without your phone. LTE adds calls on the wrist at the cost of a carrier plan. The ones linked here are GPS or Wi-Fi models." },
          { title: "Fit", body: "Check case size and band length on the listing. A 40mm case sits better on a smaller wrist, and Apple lists wrist fit as 130 to 200mm for the 40mm SE 3." },
        ],
      }}
      verdict={[
        "iPhone: Apple Watch SE 3, no contest at this budget. Android: Galaxy Watch 7, or the Pixel Watch 3 if you've got a Pixel and want the cleanest software.",
        "If training matters more than apps, skip all three and buy the Forerunner 165.",
      ]}
      faqTitle="Quick questions"
      faq={[
        { q: "Can I use an Apple Watch with an Android phone?", a: "No. It only pairs with an iPhone, so Android owners should look at the other three." },
        { q: "Which one has the best battery?", a: "The Forerunner 165, by far: Garmin rates 11 days in smartwatch mode. The other three need a charge about daily." },
        { q: "Do I need LTE?", a: "Only if you want calls and data without your phone nearby. GPS models record runs on their own and don't need a plan." },
        { q: "Are older models still worth buying?", a: "Often, yes, at this budget. Newer versions of the Galaxy Watch, Pixel Watch and Forerunner exist. Compare the live price before you decide." },
      ]}
      dealBox={{ productName: "Smartwatches", href: `https://www.amazon.com/s?k=smartwatch&tag=${TAG}` }}
    />
  );
}
