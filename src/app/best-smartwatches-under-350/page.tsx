import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-smartwatches-under-350";
const SEO_TITLE = "Best Smartwatches in 2026: Amazfit T-Rex 3, T-Rex 3 Pro and Bip Max";
const TITLE = "Best Smartwatches in 2026: Amazfit T-Rex 3, T-Rex 3 Pro and Bip Max";
const DESCRIPTION =
  "Smartwatches in 2026 with long battery life: Amazfit T-Rex 3, T-Rex 3 Pro and Bip Max, compared by battery, GPS and screen. Check today's price.";
const IMG = illustrationPath("watch");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "watch" });
}

const products: RoundupProduct[] = [
  {
    id: "amazfit-t-rex-3",
    name: "Amazfit T-Rex 3",
    label: "Best outdoor watch",
    asin: "AE-AMAZFIT-TREX-3",
    url: ali("AE-AMAZFIT-TREX-3"),
    why: "A rugged adventure watch with dual-band GPS, maps and weeks of battery.",
    specs: [
      ["Battery (Amazfit rating)", "27 days, 13 days with heavy use"],
      ["GPS", "Dual-band, six satellite systems"],
      ["Water resistance", "10 ATM, dive certified to 40m"],
      ["Display", "AMOLED, Gorilla Glass"],
    ],
    body: [
      "Wareable describes the T-Rex 3 as a burly adventure watch. It offers 10 ATM water protection and certification for recreational dives up to 40 metres, and Amazfit promises 27 days of battery life, dropping to 13 days with heavy use.",
      "In Wareable's own use, daily drain without GPS was roughly 5%, and an hour of dual-frequency GPS tracking cost less than 5%. The reviewer estimated at least 20 hours of GPS tracking, perhaps 25 to 30. Always-on display pushed drain closer to 10% an hour.",
      "Maps can be viewed during tracking, with back-to-start and off-course alerts. Wareable found GPS tracks close to those of a much pricier Garmin Fenix 8 on outdoor runs. Charging is slow: about 3 hours from flat, with no fast charging.",
      "There is 26GB of storage for music loaded through the app, but no streaming service sync.",
    ],
    cons: [
      "Slow charging",
      "Always-on display drains the battery faster",
    ],
    skip: "you want an app-heavy smartwatch with payments and a big app store.",
  },
  {
    id: "amazfit-t-rex-3-pro",
    name: "Amazfit T-Rex 3 Pro",
    label: "Best premium build",
    asin: "AE-AMAZFIT-TREX-3-PRO",
    url: ali("AE-AMAZFIT-TREX-3-PRO"),
    why: "Titanium build, a sapphire lens, a 3,000-nit AMOLED screen and a built-in flashlight.",
    specs: [
      ["Battery (Amazfit rating)", "25 days regular use, 38 hours accurate GPS"],
      ["Display", "AMOLED, 3,000 nits, sapphire lens"],
      ["Build", "Titanium"],
      ["Extras", "LED flashlight, offline navigation"],
    ],
    body: [
      "Wareable calls the T-Rex 3 Pro a hardware triumph with an almost unbelievable spec sheet for less than a Garmin Fenix 8. The Gorilla Glass of the original is replaced by sapphire, which the reviewer welcomed after scratching other Amazfit screens.",
      "Amazfit claims up to 25 days of regular use, 38 hours in accurate GPS mode and 85 hours in long-life GPS mode, slightly less on the smaller 44mm size. Wareable got 18 days from one charge, including about 14 hours in accurate GPS mode, so the claim was a little optimistic but still strong.",
      "Notebookcheck's headline highlights offline navigation.",
    ],
    cons: [
      "Battery fell short of the advertised figure in Wareable's use",
    ],
    skip: "you don't need titanium or sapphire and would rather save money on the T-Rex 3.",
  },
  {
    id: "amazfit-bip-max",
    name: "Amazfit Bip Max",
    label: "Best budget watch",
    asin: "AE-AMAZFIT-BIP-MAX",
    url: ali("AE-AMAZFIT-BIP-MAX"),
    why: "A big 2.07-inch AMOLED screen, standalone GPS with offline maps and up to 20 days of battery.",
    specs: [
      ["Battery (Amazfit rating)", "Up to 20 days typical use"],
      ["Display", "2.07-inch AMOLED, 432 x 514, 3,000 nits peak"],
      ["GPS", "Standalone, offline maps"],
      ["Battery size", "550mAh"],
    ],
    body: [
      "Image Matrix Tech describes the Bip Max as a capable fitness tracker with a big screen rather than a miniature smartphone on your wrist. It lists a 2.07-inch AMOLED screen rated at up to 3,000 nits, and says the screen stays legible in harsh midday sun.",
      "Battery is the standout. Amazfit rates it at up to 20 days of typical use, and the reviewer says that holds up well in practice. The always-on display cuts battery life significantly.",
      "It has standalone GPS with offline maps and local audio playback, with no subscription.",
    ],
    cons: [
      "Always-on display reduces battery life",
      "Limited smart features compared with phone-brand watches",
    ],
    skip: "you want apps, payments and calls on your wrist.",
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
      answer="For most people the Amazfit T-Rex 3 is the smartwatch to look at: rugged, with dual-band GPS, maps and weeks of battery. The T-Rex 3 Pro adds titanium, sapphire and a flashlight, and the Bip Max is the budget pick with a big AMOLED screen."
      intro={[
        "This guide used to compare the Apple Watch SE 3, Galaxy Watch 7, Garmin Forerunner 165 and Pixel Watch 3. I found no genuine brand-store listing for those on AliExpress, so it now covers Amazfit watches sold by Amazfit's own brand stores there. The web address still says under $350, but I no longer promise a price.",
        "I haven't worn these watches. Details come from Wareable, Notebookcheck and Image Matrix Tech, and I name the source where it matters.",
      ]}
      hero={{ src: IMG, alt: "Smartwatches buying guide" }}
      tableTitle="Three Amazfit watches compared"
      tableColumns={["Battery (Amazfit rating)", "GPS", "Display"]}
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
          I kept only watches sold by Amazfit's own brand stores on AliExpress. Battery figures are Amazfit's claims unless I say a reviewer measured them. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      buyingGuide={{
        heading: "What to decide first",
        points: [
          { title: "Outdoor or everyday?", body: "The T-Rex models are built for hiking, diving and long GPS sessions. The Bip Max is lighter on features and easier on the budget." },
          { title: "Always-on display", body: "It is convenient, but reviewers found it drains the battery noticeably on both the T-Rex 3 and the Bip Max." },
          { title: "Phone compatibility", body: "Check the listing and Amazfit pairing requirements for your phone before ordering." },
        ],
      }}
      verdict={[
        "The Amazfit T-Rex 3 is my default for outdoor use and long battery life.",
        "Choose the T-Rex 3 Pro for the tougher build, and the Bip Max if you want a bright screen and long battery for less.",
      ]}
      faqTitle="Questions people ask before buying"
      faq={[
        { q: "How long does the battery last?", a: "Amazfit rates the T-Rex 3 at 27 days, the T-Rex 3 Pro at 25 days of regular use and the Bip Max at up to 20 days. Real use is usually shorter." },
        { q: "Do these watches have maps?", a: "Yes. Wareable describes maps on the T-Rex 3, and Image Matrix Tech lists offline maps on the Bip Max." },
        { q: "Can I swim with them?", a: "The T-Rex 3 is rated 10 ATM and certified for recreational dives to 40 metres, according to Wareable. Check the listing for the other models." },
      ]}
      topics={["mobile", "travel"]}
    />
  );
}
