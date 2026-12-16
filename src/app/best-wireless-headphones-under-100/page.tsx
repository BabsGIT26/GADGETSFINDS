import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-wireless-headphones-under-100";
const SEO_TITLE = "Best Wireless Headphones Under $100 in 2026";
const TITLE = "Best Wireless Headphones Under $100 in 2026";
const DESCRIPTION =
  "Budget wireless headphones and earbuds in 2026: QCY H3 and SoundPEATS Space over-ear noise cancelling, plus SoundPEATS Air5 Pro earbuds. Compared by battery, codecs and fit. Check today's price.";
const IMG = illustrationPath("headphones");
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "headphones" });
}

const products: RoundupProduct[] = [
  {
    id: "qcy-h3",
    name: "QCY H3",
    label: "Best overall",
    asin: "AE-QCY-H3",
    url: ali("AE-QCY-H3"),
    why: "Over-ear noise cancelling with a long battery, and reviewers like the sound more than the price suggests.",
    specs: [
      ["Style", "Wireless over-ear"],
      ["Noise cancelling", "Active (ANC)"],
      ["Connection", "Bluetooth 5.4, multipoint"],
    ],
    body: [
      "ZDNET's Jack Wallen starts his review sceptical and ends up saying the sound is rich and balanced across lows, mids and highs, even with the app's equalizer left alone. The Gadgeteer reached a similar view of the default tuning and found them comfortable for a few hours at a time.",
      "QCY rates playback at over 60 hours with noise cancelling off. It lists Bluetooth 5.4, multipoint, a custom equalizer in the QCY app and a 3.5mm cable for wired listening. ZDNET gives the weight as 9.2 ounces and the drivers as 40mm.",
      "Neither review I read measured the noise cancelling, so I can't tell you how it compares with pricier pairs. Buy it for the sound and the battery, and treat the cancelling as a bonus.",
    ],
    buy: "Anyone who wants over-ear headphones with noise cancelling and a long battery, and doesn't want to spend much.",
    pros: [
      "Over 60 hours with noise cancelling off, per QCY",
      "Multipoint and an app equalizer",
      "Wired listening with the included cable",
    ],
    cons: [
      "Noise cancelling not independently measured in the reviews I read",
    ],
    skip: "you want earbuds, or you need proven noise cancelling for frequent flights.",
  },
  {
    id: "soundpeats-space",
    name: "SoundPEATS Space",
    label: "Best battery",
    asin: "AE-SOUNDPEATS-SPACE",
    url: ali("AE-SOUNDPEATS-SPACE"),
    why: "Hybrid noise cancelling and multipoint, with a battery rating of 123 hours.",
    specs: [
      ["Style", "Wireless over-ear"],
      ["Noise cancelling", "Hybrid ANC"],
      ["Connection", "Bluetooth 5.3, multipoint"],
    ],
    body: [
      "The battery is the reason this one is here. MakeUseOf and How-To Geek both list 123 hours, and MakeUseOf calls the battery life standout for the price. How-To Geek says the noise cancelling works well for what it costs.",
      "MakeUseOf lists Bluetooth 5.3 with AAC, SBC and LC3, plus a game mode for lower latency in the SoundPEATS Audio app, which also handles the equalizer. Multipoint lets you switch between two devices.",
      "The weak spot is calls. How-To Geek describes the microphone as disappointing, with echo indoors and wind noise outdoors, and MakeUseOf says the same in its headline. It also found comfort to be a trade-off. Fine for music, less so if you take a lot of calls.",
    ],
    buy: "Listeners who want to forget about charging and mostly use headphones for music or video.",
    pros: [
      "123-hour battery rating",
      "Multipoint and a customizable equalizer",
    ],
    cons: [
      "Weak call microphones, per How-To Geek",
      "Comfort is a compromise",
    ],
    skip: "you take calls on your headphones every day.",
  },
  {
    id: "soundpeats-air5-pro",
    name: "SoundPEATS Air5 Pro",
    label: "Best ANC earbuds",
    asin: "AE-SOUNDPEATS-AIR5-PRO",
    url: ali("AE-SOUNDPEATS-AIR5-PRO"),
    why: "Compact earbuds with LDAC and aptX support, and a spacious sound for the money.",
    specs: [
      ["Style", "True wireless earbuds"],
      ["Noise cancelling", "Active (ANC)"],
      ["Connection", "aptX and LDAC on compatible Android phones"],
    ],
    body: [
      "Tom's Guide lists 7.5 hours from the buds and 37 hours with the case, 10mm drivers, and a weight of 4.8g per bud. It praises an expansive soundscape and notes that the earbuds support aptX and LDAC through a Snapdragon processor, but only on Android phones that support those codecs.",
      "The same reviewer says the hi-res codecs made less difference than expected, and that the lack of wear detection and easy multipoint holds them back. Multipoint exists, but it has to be switched on in the PeatsAudio app.",
      "If you use an iPhone, the codec advantage disappears, though the sound itself is still what Tom's Guide liked.",
    ],
    buy: "People who want earbuds for pockets and the gym, especially Android users who can use LDAC.",
    pros: [
      "LDAC and aptX on compatible Android phones",
      "Light, 4.8g per bud",
    ],
    cons: [
      "No wear detection",
      "Multipoint needs the app",
    ],
    skip: "you dislike anything in your ear canal, or you want over-ear battery life.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Audio"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the QCY H3 is the easy over-ear pick: balanced sound, noise cancelling and a long battery. The SoundPEATS Space is the one if you hate charging, and the SoundPEATS Air5 Pro is my earbud choice. All three are sold by the brands' own AliExpress stores."
      intro={[
        "This list used to feature JBL, JLab and Soundcore models. Those were only found from third-party sellers on AliExpress, so it now covers products from QCY and SoundPEATS, which sell through their own stores there.",
        "Under $100 there are really two questions. Do you need noise cancelling, and do you want something in your ears or on your head? Each pick answers them differently. Specs come from the makers as quoted by ZDNET, The Gadgeteer, MakeUseOf, How-To Geek and Tom's Guide. I haven't worn any of them.",
      ]}
      hero={{ src: IMG, alt: "Wireless headphones under $100" }}
      tableTitle="The three side by side"
      tableColumns={["Style", "Noise cancelling", "Connection"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "Short version",
        why: "How I see it",
        buy: "Pick it if",
        skip: "Pass if",
        verdict: "What I'd buy",
        method: "How I narrowed it down",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          I kept only products sold by the brand's own AliExpress store, then picked one for each answer to the two
          questions above. The numbers come from the reviews named in each section, and I note where I'm quoting them.
          Nothing here is from my own listening. The longer explanation is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "related-audio",
          heading: "More expensive noise cancelling",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              If you fly often, look at the Edifier pairs in my{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                noise-cancelling headphones guide
              </Link>
              . And if what you actually need is a better microphone for calls or recording, a headset mic won't get
              you there. Start with the{" "}
              <Link href="/best-podcast-microphones-2026" className={link}>
                podcast microphone picks
              </Link>
              .
            </p>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Three things that decide it",
        points: [
          { title: "ANC or no ANC", body: "Noise cancelling at this price reduces steady rumble like engines and fans. It won't erase voices. If you mostly listen at home, it matters less." },
          { title: "Battery, honestly", body: "The two over-ear pairs are rated at 60 hours or more. The earbuds are different: Tom's Guide lists 7.5 hours from the buds and 37 with the case. Read the smaller number." },
          { title: "Calls", body: "How-To Geek found the SoundPEATS Space microphones disappointing. If calls matter, the QCY H3 or the earbuds are the safer bet, though I haven't seen call tests for either." },
        ],
      }}
      verdict={[
        "If I were buying one pair today, I'd take the QCY H3 and stop thinking about it.",
        "Pick the SoundPEATS Space for the longest battery, and the SoundPEATS Air5 Pro if you want earbuds. I wouldn't buy any of them expecting flagship noise cancelling.",
      ]}
      faqTitle="Quick questions"
      faq={[
        { q: "Do all three have noise cancelling?", a: "Yes. The QCY H3 and SoundPEATS Air5 Pro have active noise cancelling, and the SoundPEATS Space has hybrid noise cancelling." },
        { q: "Are earbuds or over-ears better at this price?", a: "It depends on whether you'll wear them. Over-ears seal without tips and last longer between charges. Earbuds win for pockets, the gym and travel bags." },
        { q: "Which is best for an iPhone?", a: "Any of them will connect, but the LDAC and aptX support on the SoundPEATS Air5 Pro only helps Android phones." },
        { q: "Is it worth paying more than $100?", a: "Only if you want stronger noise cancelling, better call mics or a premium fit. For music and podcasts on a train, this tier is enough." },
      ]}
      topics={["audio", "deals"]}
    />
  );
}
