import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-wireless-headphones-under-100";
const SEO_TITLE = "Best Wireless Headphones Under $100 in 2026";
const TITLE = "Best Wireless Headphones Under $100 in 2026";
const DESCRIPTION =
  "The best wireless headphones under $100 in 2026: JBL Tune 530BT for everyday on-ear listening, JLab JBuds Lux ANC for over-ear noise cancelling, and Soundcore P30i for compact ANC earbuds. Check today's price.";
const IMG = illustrationPath("headphones");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "headphones" });
}

const products: RoundupProduct[] = [
  {
    id: "jbl-tune-530bt",
    name: "JBL Tune 530BT (2026)",
    label: "Best overall",
    url: amz("B0GHY4PR3N"),
    why: "The cheap, light, long-battery pick, as long as you can live without noise cancelling.",
    specs: [
      ["Style", "Wireless on-ear"],
      ["Noise cancelling", "None"],
      ["Connection", "Bluetooth 6.0, multipoint"],
    ],
    body: [
      "This is the one I'd hand to most people who just want to stop untangling a cable. JBL lists up to 76 hours per charge, 33mm drivers, two mics on each earcup, and a five-minute quick charge that buys roughly five more hours. Those are maker numbers, so treat them as best case. Even half of 76 is a lot of commutes.",
      "The catch is right there in the spec sheet. There's no active noise cancelling at all. These are on-ear, so the pads rest on your ears instead of around them, and they let in plenty of bus engine. You get a JBL Headphones app with EQ presets (Default, Bass, Vocal), and JBL's Pure Bass tuning leans warm, so if you like a flat sound you'll probably end up in the app.",
      "They fold flat, which matters more than it sounds if your bag is already full. I'd pick these over the JLab only when ANC isn't on your list and a lighter, smaller headset is.",
    ],
    buy: "Commuters, students and desk workers who want a simple Bluetooth headset with a huge battery and don't care about blocking out noise.",
    pros: [
      "Up to 76 hours on a charge, per JBL",
      "Folds flat, light on the head",
      "Bluetooth 6.0 with multipoint, so phone and laptop both stay connected",
    ],
    cons: [
      "No noise cancelling",
      "On-ear pads can get warm and sore over a long session",
    ],
    skip: "you fly a lot or work in a noisy open office. Take the JLab over-ears or the Soundcore earbuds.",
    image: IMG,
  },
  {
    id: "jlab-jbuds-lux-anc",
    name: "JLab JBuds Lux ANC",
    label: "Best over-ear ANC",
    url: amz("B0H3QW8DF2"),
    why: "Over-ear cups with real ANC and a battery that outlasts a work week, for very little money.",
    specs: [
      ["Style", "Wireless over-ear"],
      ["Noise cancelling", "Active (ANC)"],
      ["Connection", "Bluetooth 5.3"],
      ["Color (this listing)", "Blush"],
    ],
    body: [
      "I used to assume budget ANC meant a hiss and not much else. The Lux ANC is the pair that makes me less sure. Tom's Guide lists 70 hours with ANC off and about 40 with it on, Bluetooth 5.3, and a weight of 8.2 ounces, and its reviewer called the ANC great for the money. I haven't worn them, so that's their call, not mine.",
      "What I like on paper is how much of the feature list isn't stripped out. There's a companion JLab app with EQ, Dolby Atmos and spatial audio compatibility, and three physical buttons on the right cup. What's missing is just as clear in the same review: no carry case, no wear detection (they won't pause when you lift them off), no LDAC, and no IP rating, so keep them away from rain and sweaty workouts.",
      "Against the JBL, you give up folding convenience and gain a proper seal. Against the Soundcore, you give up pocket space and gain a bigger battery and cups that don't depend on ear tips. The listing I linked is the Blush color, which is a taste thing.",
    ],
    buy: "Anyone who wants noise cancelling for trains, flights or an open office and prefers cups around the ears to buds in them.",
    pros: [
      "Tom's Guide calls it one of the cheapest over-ears with ANC it has seen",
      "Roughly 40 hours with ANC on, per Tom's Guide",
      "Dolby Atmos and spatial audio compatible, per Tom's Guide",
    ],
    cons: [
      "No case in the box",
      "No auto-pause",
      "No IP rating, so not a gym pair",
    ],
    skip: "you want something that fits in a coat pocket, or you'd rather not carry a bare headset loose in a backpack.",
    image: IMG,
  },
  {
    id: "soundcore-p30i",
    name: "soundcore P30i by Anker",
    label: "Best ANC earbuds",
    url: amz("B0CRTR3PMF"),
    why: "Small, cheap ANC earbuds with a case that carries about 45 hours of charge.",
    specs: [
      ["Style", "True wireless earbuds"],
      ["Noise cancelling", "Active (ANC)"],
      ["Connection", "Bluetooth 5.4, multipoint"],
    ],
    body: [
      "Of the three, this is the one I'd keep in a jacket pocket. SoundGuys lists about 10 hours in the buds (around 7 with ANC on), 45 hours with the case, IP54 dust and splash resistance, Bluetooth 5.4, and two-device multipoint. IP54 is the thing the JLab can't offer if you sweat.",
      "ANC in a bud is mostly about the seal, and the box includes small, medium and large silicone tips. If none of them sits right, the noise cancelling and the bass both drop off. That's true of every earbud, but it hurts more when you've bought them for ANC.",
      "One owner on SoundGuys's page called the tuning bassy and distorted and listed the battery as worse than expected. That's a single comment, so I'm not treating it as a verdict, but SoundGuys does file the sound signature as V-shaped. If you listen to a lot of acoustic music or vocals, I'd look at the JBL's EQ presets instead.",
    ],
    buy: "People who want ANC for commutes and the gym and don't want to carry a headset.",
    pros: [
      "IP54 rating, per SoundGuys",
      "Long case battery",
      "Small enough to forget in a pocket",
    ],
    cons: [
      "Fit-dependent ANC",
      "V-shaped, bass-heavy sound",
      "About 7 hours per charge with ANC on",
    ],
    skip: "you dislike anything in your ear canal, or you listen for a full workday without breaks.",
    image: IMG,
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
      answer="For most people the JBL Tune 530BT is the cheap, easy pick. If you need noise cancelling, the JLab JBuds Lux ANC is my over-ear choice and the Soundcore P30i is my earbud choice. All three are meant to sit under $100, but check the live price first."
      intro={[
        "Under $100 there are really only two questions. Do you need noise cancelling, and do you want something in your ears or on your head? Everything else is detail.",
        "I narrowed this to three models that answer those questions differently, instead of three near-identical pairs. Specs below come from the makers and from outlets like Tom's Guide and SoundGuys. I haven't worn any of them.",
      ]}
      hero={{ src: IMG, alt: "Wireless headphones under $100" }}
      tableTitle="The three side by side"
      tableColumns={["Style", "Noise cancelling", "Connection"]}
      products={products}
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
          I started from the question of noise cancelling and form factor, then kept one pair for each answer. The
          numbers come from JBL's product page, Tom's Guide's JLab review and SoundGuys's Soundcore listing, and I note
          where I'm quoting them. Nothing here is from my own listening. The longer explanation is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "related-audio",
          heading: "Past the $100 line",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              If you fly often, the jump to flagship ANC is real. My{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                noise-cancelling headphones guide
              </Link>{" "}
              covers those. And if what you actually need is a better microphone for calls or recording, a headset
              mic won't get you there. Start with the{" "}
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
          { title: "ANC or no ANC", body: "Noise cancelling at this price reduces steady rumble like engines and fans. It won't erase voices. If you mostly listen at home, skip it and spend nothing extra." },
          { title: "Battery, honestly", body: "The two headsets will outlast most of your week. The earbuds are different. The case number (45 hours) looks great, but you're listening to the buds, and those are rated around 10 hours, less with ANC on. Read the smaller number." },
          { title: "What you'll carry them in", body: "The JLab comes without a case, per Tom's Guide, and the JBL only folds flat. If either is going into a bag every day, a cheap pouch is worth buying. The earbuds already have one built in." },
        ],
      }}
      verdict={[
        "If I were buying one pair today and noise cancelling wasn't a must, I'd take the JBL Tune 530BT and stop thinking about it. The 76-hour claim alone means I'd rarely charge it.",
        "If ANC matters, it's the JLab for long sessions and the Soundcore for pockets and the gym. I wouldn't buy any of them expecting flagship ANC. That's what the next price tier is for.",
      ]}
      faqTitle="Quick questions"
      faq={[
        { q: "Does the JBL Tune 530BT have noise cancelling?", a: "No. It's a plain on-ear Bluetooth headset. If blocking noise is the point, look at the JLab JBuds Lux ANC or the Soundcore P30i." },
        { q: "Are earbuds or over-ears better at this price?", a: "It depends on whether you'll wear them. Over-ears seal without tips and last longer between charges. Earbuds win for pockets, the gym and travel bags." },
        { q: "Can any of these survive a workout?", a: "The Soundcore P30i is rated IP54 per SoundGuys. The JLab has no IP rating, according to Tom's Guide, and I can't find a rating for the JBL either, so I'd keep both away from sweat." },
        { q: "Is it worth paying more than $100?", a: "Only if you want much stronger noise cancelling, better call mics or a premium fit. For music and podcasts on a train, this tier is enough." },
      ]}
      topics={["audio", "deals"]}
    />
  );
}
