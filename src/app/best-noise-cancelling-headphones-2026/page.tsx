import type { Metadata } from "next";
import Link from "next/link";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-noise-cancelling-headphones-2026";
const SEO_TITLE = "Best ANC Headphones 2026: Sony XM6 vs Bose";
const TITLE = "Best Noise-Cancelling Headphones in 2026";
const DESCRIPTION =
  "The best noise-cancelling headphones in 2026: Sony WH-1000XM6 vs Bose QuietComfort Ultra (2nd Gen), plus a budget Sony pair, by battery and comfort. Shop now.";
const IMG = illustrationPath("headphones");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "headphones" });
}

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

const products: RoundupProduct[] = [
  {
    id: "sony-wh-1000xm6",
    name: "Sony WH-1000XM6",
    label: "Best overall",
    url: amz("B0F3PT1VBL"),
    why: "The one with the strongest noise cancelling on paper and the best app, now with a hinge that folds again.",
    specs: [
      ["Battery (maker rating)", "Up to 30 hours with noise cancelling"],
      ["Noise cancelling", "QN3 processor, 12 microphones"],
      ["Design", "Over-ear, folds"],
      ["Launched", "May 2025"],
    ],
    body: [
      "Sony's own spec page credits the QN3 chip, which it says is seven times faster than the QN1 in the XM5, and 12 microphones working together. Marketing aside, Rtings reached a similar conclusion in its review: it describes the XM6 as a refinement of the XM5 rather than a redesign, and it measured 31.75 hours of continuous playback with ANC on. That's slightly above Sony's 30-hour claim, which is the right direction for a discrepancy.",
      "The folding hinge is the change I'd care about most. The XM5's cups didn't fold flat, so its case was bulky. Rtings lists a redesigned folding hinge on the XM6 and a magnetic closure on the case. It's a small thing until you're wedging a bag under a seat.",
      "There's one flag in that same review: Rtings lists audio delivery consistency issues among the cons, which I read as sound that can shift with how they sit on your head. That's a reason to check the return window and wear them for a full day before deciding.",
      "Also, the name. Sony sells this as the WH-1000XM6. Searches for a WH-2000XM6 lead nowhere because that model doesn't exist.",
    ],
    skip: "you care about price over everything. Sony's own WH-CH720N does the basics for far less, and the Bose is the better choice if clamp force bothers you.",
  },
  {
    id: "bose-quietcomfort-ultra-2nd-gen",
    name: "Bose QuietComfort Ultra Headphones (2nd Gen)",
    label: "Best for comfort",
    url: amz("B0FWMM4R8Q"),
    why: "Bose's flagship, and the one most reviewers point to when long flights and light weight come up.",
    specs: [
      ["Battery (maker rating)", "Up to 30 hours"],
      ["Noise cancelling", "Bose CustomTune, adjustable modes"],
      ["Design", "Over-ear, folds"],
      ["Launched", "2025"],
    ],
    body: [
      "Rtings is blunt about this one: remarkable noise isolation, very comfortable, and a measured 37-hour battery life. That's well above the 30 hours listed here, and it beats the Sony's measured number by roughly five hours. If I were choosing purely on endurance, this is where I'd look.",
      "It also connects to more things. Rtings notes Bluetooth, a 3.5 mm analog cable and USB-C audio, and ANC still works over the wired connections, which is useful on in-flight entertainment ports. The catch: the mic doesn't work when wired.",
      "On sound, Rtings found bass and mids can vary person to person, and describes the default tuning as full in the low end with a slightly darker top end. I'd treat that as a mild warning for anyone who likes bright, detailed sound. The Bose app lets you change EQ and modes, but it's simpler than Sony's.",
      "One buying note. The listing I linked is a bundle that includes a 20W wall charger, and price varies by color and bundle, so compare the exact version you're looking at.",
    ],
    skip: "you want the deepest app controls or codec options, since Sony gives you more to adjust.",
  },
  {
    id: "sony-wh-ch720n",
    name: "Sony WH-CH720N",
    label: "Best budget",
    url: amz("B0BS1QCFHX"),
    why: "A light, long-lasting pair that handles commutes and desk work, with noise cancelling that has clear limits.",
    specs: [
      ["Battery (maker rating)", "Up to 35 hours"],
      ["Noise cancelling", "Dual Noise Sensor"],
      ["Design", "Over-ear, lightweight"],
      ["Launched", "2023"],
    ],
    body: [
      "I like this pair as a sensible choice, not an exciting one. Rtings measured over 38 hours of continuous playback and says it supports multi-device pairing, so a phone and a work laptop can both stay connected. For a bus or an office, that's most of what you need.",
      "But Rtings is specific about the weakness: the ANC struggles with bass-range noise and handles shrill sounds like brakes better than rumbling engines. That's the exact noise on a plane. It also doesn't fold smaller and doesn't come with a case, so it's less travel-ready than the numbers suggest.",
      "For a student or a commuter I'd go with this over the flagships without hesitation. If you fly more than a couple of times a year, spend more.",
    ],
    skip: "you fly often. Engine rumble is the thing it handles worst.",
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
      answer="For most people I'd get the Sony WH-1000XM6: strong noise cancelling, the deepest app and a hinge that folds again. The Bose QuietComfort Ultra (2nd Gen) is the better choice if comfort and battery matter most. The Sony WH-CH720N is the sensible budget pair for a commute, though it handles engine rumble poorly."
      intro={[
        "The two flagships are close enough that no spec sheet will settle it. What separates them is fit, battery and how much you like fiddling with an app.",
        "I haven't worn any of these. What follows is the maker data plus what Rtings measured, because a lab number is more trustworthy than adjectives, and then my own read on which one I'd buy.",
      ]}
      hero={{ src: IMG, alt: "Noise-cancelling headphones buying guide" }}
      tableTitle="Sony XM6, Bose QC Ultra and the budget Sony compared"
      tableColumns={["Battery (maker rating)", "Noise cancelling", "Launched"]}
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
          Battery and feature claims come from Sony's and Bose's spec pages. Measured numbers and comfort remarks come
          from Rtings, which I name each time. All of it is desk research, and I haven't handled the headphones. More on
          the process is on the{" "}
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
              is the better place to spend. And if your budget is closer to $100, the{" "}
              <Link href="/best-wireless-headphones-under-100" className={link}>
                wireless headphones under $100
              </Link>{" "}
              list has cheaper options.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "What actually separates them",
        intro: "Forget the feature lists. These are the questions I'd ask before buying.",
        points: [
          { title: "Flights or commutes?", body: "ANC performance varies by noise type. Rtings found the cheap CH720N handles shrill noise better than low rumble, and low rumble is exactly what a plane makes. If you fly, that's the reason to pay for a flagship." },
          { title: "Clamp force and weight", body: "Long-session comfort comes down to pressure on your head and the depth of the cups. Rtings calls the Sony's clamp low and the Bose very comfortable. Both of those are lab-style judgments from reviewers, so a return window is worth more than either." },
          { title: "Battery you can trust", body: "Look for a measured figure, not just the maker claim. Rtings' numbers (31.75 hours Sony, 37 hours Bose, over 38 hours CH720N) are all above each maker's rating, which is the right way round." },
          { title: "Wired and multipoint", body: "If you use in-flight entertainment, check the Bose's wired options. If you switch between laptop and phone constantly, make sure multipoint is on the spec sheet. All three here support it." },
        ],
      }}
      verdict={[
        "The Sony WH-1000XM6 is my default for anyone who flies and wants the most polished app. The Bose QuietComfort Ultra (2nd Gen) is what I'd choose if I had a sensitive head or wanted the longest battery.",
        "The Sony WH-CH720N is the one I'd tell a student or commuter to buy, with the clear warning that its ANC won't tame engine noise.",
      ]}
      faqTitle="Questions people ask before buying"
      faq={[
        { q: "Sony or Bose?", a: "Sony if you want app control and a hinge that folds small. Bose if long-session comfort and battery come first. If you can try both in a store, do." },
        { q: "Do cheaper ANC headphones work on planes?", a: "Partly. Rtings found the CH720N is better at high-pitched noise than at low rumble, and engine noise is mostly low rumble. They help, but a flagship does more." },
        { q: "Is there a Sony WH-2000XM6?", a: "No. The current flagship is the WH-1000XM6. If a listing says otherwise, it's wrong or it's not Sony's." },
        { q: "Can I use these wired on a plane?", a: "The Bose can, over analog or USB-C, and ANC stays on. The mic won't work in wired mode. The CH720N also loses its mic when wired, according to Rtings." },
      ]}
      topics={["audio", "travel"]}
    />
  );
}
