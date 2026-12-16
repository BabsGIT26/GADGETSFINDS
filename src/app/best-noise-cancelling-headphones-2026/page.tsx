import type { Metadata } from "next";
import Link from "next/link";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-noise-cancelling-headphones-2026";
const SEO_TITLE = "Best ANC Headphones 2026: Edifier vs QCY";
const TITLE = "Best Noise-Cancelling Headphones in 2026";
const DESCRIPTION =
  "Noise-cancelling headphones worth buying in 2026: Edifier WH950NB, Edifier W830NB and QCY H3, compared by battery, codecs and what reviewers say about sound. Check today's price.";
const IMG = illustrationPath("headphones");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "headphones" });
}

const products: RoundupProduct[] = [
  {
    id: "edifier-wh950nb",
    name: "Edifier WH950NB",
    label: "Best overall",
    asin: "AE-EDIFIER-WH950NB",
    url: ali("AE-EDIFIER-WH950NB"),
    why: "The most balanced of the three, with LDAC, a 3.5mm jack and good call quality, according to Trusted Reviews and PCMag.",
    specs: [
      ["Battery (maker rating)", "55 hours, 34 with noise cancelling on"],
      ["Codecs", "SBC and LDAC, no AAC"],
      ["Design", "Over-ear, foldable, carry case"],
      ["Drivers", "40mm dynamic"],
    ],
    body: [
      "Trusted Reviews calls the WH950NB an impressive all-rounder: a smooth, wide soundstage, effective noise cancelling and excellent call quality. PCMag describes the sound as accurate and balanced, with sub-bass that comes through without exaggeration. That is the reason it sits at the top here rather than anything I measured myself.",
      "Edifier rates the battery at 55 hours per charge, or 34 with noise cancelling on, and says a full charge takes 90 minutes. Trusted Reviews drained a Spotify playlist at half volume and lost about 10% in three and a half to four hours, which it took as a sign the claim is realistic.",
      "PCMag found the noise cancelling decent for the money. It cut a lot of low rumble like an airplane, though a thin band got through, and it did less against a busy restaurant. It also says the cancellation is not on the level of a Bose QuietComfort 45, so go in with sensible expectations.",
      "The codec list matters if you use an iPhone. Trusted Reviews and PCMag both point out there is no AAC, so iOS users are left with SBC. LDAC is for Android phones. The headphones also connect to two devices at once, but LDAC has to be switched on in the app and is off by default.",
    ],
    cons: [
      "No AAC, so iPhone users get SBC",
      "Controls sit on the right earcup only",
    ],
    skip: "you use an iPhone and care about codec quality, or you want the longest battery on this page. The W830NB below lasts longer on Edifier's numbers.",
  },
  {
    id: "edifier-w830nb",
    name: "Edifier W830NB",
    label: "Best battery",
    asin: "AE-EDIFIER-W830NB",
    url: ali("AE-EDIFIER-W830NB"),
    why: "Edifier claims 94 hours with noise cancelling off, and it adds AAC, multipoint and a parametric equalizer.",
    specs: [
      ["Battery (maker rating)", "94 hours, 54 with noise cancelling on"],
      ["Codecs", "SBC, AAC and LDAC"],
      ["Bluetooth", "5.4, multipoint through the app"],
      ["Design", "Over-ear, folds, no carry case"],
    ],
    body: [
      "The headline is endurance. Edifier states 94 hours with noise cancelling off and 54 with it on, and Trusted Reviews, listening at about half volume over LDAC, saw only a 1% drop after five hours. A 15-minute charge gives ten more hours, according to the same review.",
      "Unlike the WH950NB, this one supports AAC as well as LDAC, so iPhone owners are not stuck with SBC. SoundGuys notes it can also play audio over USB, and that noise cancelling and transparency still work while wired. Multipoint exists but has to be turned on in the Edifier ConneX app.",
      "Sound is where reviewers split. Trusted Reviews describes a clear, lean and energetic tuning that gets thinner and harsher as the volume rises, and says some slightly pricier rivals sound more natural. SoundGuys hears a treble-leaning sound that the parametric equalizer can reshape.",
      "There is no carry case in the box, which SoundGuys mentions as the trade for the low price. The earcups swivel and fold.",
    ],
    cons: [
      "Lean, bright tuning that can sound thin",
      "No carry case included",
    ],
    skip: "you want a warm, weighty sound out of the box, or you travel with headphones loose in a bag.",
  },
  {
    id: "qcy-h3",
    name: "QCY H3",
    label: "Best budget",
    asin: "AE-QCY-H3",
    url: ali("AE-QCY-H3"),
    why: "A cheap pair with 40mm drivers, Bluetooth 5.4 and multipoint, and reviewers rate the sound highly for the money.",
    specs: [
      ["Battery (maker rating)", "Over 60 hours with noise cancelling off"],
      ["Codecs", "Not stated in the reviews I read"],
      ["Design", "Over-ear, foldable, 3.5mm cable"],
      ["Drivers", "40mm dynamic"],
      ["Weight", "9.2 ounces (ZDNET)"],
    ],
    body: [
      "ZDNET's Jack Wallen opens his piece by doubting the hype, then says the sound is rich and well balanced across lows, mids and highs even without touching the app's equalizer. The Gadgeteer liked the default tuning too and found the headphones comfortable for a few hours at a stretch.",
      "QCY lists over 60 hours of playback with noise cancelling off, Bluetooth 5.4, multipoint and a 3.5mm cable for wired listening. The noise cancelling uses feedforward and feedback microphones, and QCY offers indoor, commuting, boosted and anti-wind modes.",
      "I have not seen an independent measurement of how well that cancelling works, so I won't put a number on it. Treat it as a bonus on a budget pair rather than the reason to buy.",
    ],
    cons: [
      "Noise cancelling performance not independently measured in the reviews I read",
    ],
    skip: "noise cancelling is the main thing you are paying for. The Edifier pairs have more reviewer detail behind them.",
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
      answer="My pick for most people is the Edifier WH950NB: balanced sound, LDAC and good calls, though it has no AAC for iPhones. The Edifier W830NB is the one for long battery life and iPhone users. The QCY H3 is the budget choice if sound for the money matters more than noise cancelling."
      intro={[
        "This list used to compare Sony and Bose flagships. Those are hard to find from a genuine seller on AliExpress, so it now covers three noise-cancelling pairs that Edifier and QCY sell through their own stores there.",
        "I haven't worn any of these. Everything below comes from the makers' claims and from reviews by Trusted Reviews, PCMag, SoundGuys, ZDNET and The Gadgeteer, which I name where I use them.",
      ]}
      hero={{ src: IMG, alt: "Noise-cancelling headphones buying guide" }}
      tableTitle="Edifier WH950NB, Edifier W830NB and QCY H3 compared"
      tableColumns={["Battery (maker rating)", "Codecs", "Design"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "The short answer",
        why: "My read",
        skip: "Not for you if",
        verdict: "If I had to choose",
        method: "Where the numbers come from",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          Battery and feature claims come from Edifier and QCY, as quoted by the reviewers named in each section.
          Opinions on sound and comfort are theirs, not mine. All of it is desk research, and I haven't handled the
          headphones. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "related-audio",
          heading: "Recording, not just listening",
          body: [
            <>
              Noise-cancelling headphones aren't a microphone. If you're recording a podcast or voiceover, the{" "}
              <Link href="/best-podcast-microphones-2026" className={link}>
                podcast microphones guide
              </Link>{" "}
              is the better place to spend. For cheaper options, see the{" "}
              <Link href="/best-wireless-headphones-under-100" className={link}>
                wireless headphones under $100
              </Link>{" "}
              list.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "What actually separates them",
        intro: "Forget the feature lists. These are the questions I'd ask before buying.",
        points: [
          { title: "iPhone or Android?", body: "The WH950NB has no AAC, so an iPhone falls back to SBC. The W830NB supports AAC and LDAC, which makes it the easier pick for iPhone owners." },
          { title: "Battery claims", body: "Maker figures are measured their own way. Edifier says it tested the W830NB with SBC at 80% volume, and reviewers who listened differently still saw slow drain. Treat the hours as a rough guide." },
          { title: "Sound signature", body: "Trusted Reviews and PCMag describe the WH950NB as balanced. The W830NB is leaner and brighter, and the QCY H3 is praised for balance at a low price." },
          { title: "Multipoint", body: "All three can hold two connections, but on the Edifier models it is switched on in the app, and LDAC turns off while it is on." },
        ],
      }}
      verdict={[
        "The Edifier WH950NB is my default if you want the most balanced sound and good call quality.",
        "Choose the Edifier W830NB for battery life or if you use an iPhone, and the QCY H3 if you want decent sound for less and can live without strong noise cancelling.",
      ]}
      faqTitle="Questions people ask before buying"
      faq={[
        { q: "Which one is best for an iPhone?", a: "The Edifier W830NB, because it supports AAC. The WH950NB does not, so an iPhone uses SBC." },
        { q: "How long does the battery last?", a: "Edifier rates the WH950NB at 55 hours (34 with noise cancelling) and the W830NB at 94 hours (54 with noise cancelling). QCY rates the H3 at over 60 hours with noise cancelling off." },
        { q: "Do these cancel noise as well as Sony or Bose?", a: "Probably not at the top end. PCMag says the WH950NB does not cut noise as effectively as a Bose QuietComfort 45. They are cheaper alternatives, not equals." },
        { q: "Can I use them wired?", a: "The WH950NB has a 3.5mm jack, the QCY H3 comes with a 3.5mm cable, and SoundGuys says the W830NB plays audio over USB." },
      ]}
      topics={["audio", "travel"]}
    />
  );
}
