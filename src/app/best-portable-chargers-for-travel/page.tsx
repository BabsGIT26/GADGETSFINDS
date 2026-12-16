import type { Metadata } from "next";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-portable-chargers-for-travel";
const SEO_TITLE = "Best Portable Chargers for Travel in 2026";
const TITLE = "Best Portable Chargers for Travel in 2026";
const DESCRIPTION =
  "Portable chargers for travel in 2026: the realme TechLife 45W 20,000mAh cabled power bank and the ORICO Kada magnetic power bank, compared by capacity, output and airline carry-on limits. Check today's price.";
const IMG = illustrationPath("powerbank");

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "powerbank" });
}

const products: RoundupProduct[] = [
  {
    id: "realme-techlife-20000",
    name: "realme TechLife 45W 20,000mAh Cabled Power Bank",
    label: "Best overall",
    asin: "AE-REALME-POWERBANK-20000",
    url: ali("AE-REALME-POWERBANK-20000"),
    why: "A 20,000mAh bank with a built-in USB-C cable, 45W output and a battery display.",
    specs: [
      ["Capacity", "20,000mAh"],
      ["Top output", "45W"],
      ["Carry-on", "realme calls it airline compliant; check the Wh label"],
      ["Size / weight", "119.6 x 70.8 x 30.8 mm, 359g"],
    ],
    body: [
      "FoneArena's report on the launch lists a 20,000mAh capacity, up to 45W charging, a built-in dual-sided USB-C cable that works for both input and output, and a display that shows the remaining battery. There are three outputs, one USB-A and two USB-C, so three devices can charge at once, and a low-current mode for small devices like earbuds and watches.",
      "realme says it can charge an iPhone 16 over four times and reach 50% in 26 minutes, which is a maker claim. It weighs 359g, so it belongs in a bag rather than a pocket.",
      "realme describes it as suitable for air travel. Airlines count watt-hours, so read the figure printed on the pack.",
    ],
    skip: "you only ever charge a phone and want something light. The magnetic bank below is smaller.",
    image: IMG,
  },
  {
    id: "orico-kada-magnetic",
    name: "ORICO Kada Magnetic Power Bank",
    label: "Best pocket magnetic bank",
    asin: "AE-ORICO-KADA-MAGNETIC-PB",
    url: ali("AE-ORICO-KADA-MAGNETIC-PB"),
    why: "A slim 5,000mAh magnetic bank in an aluminium shell that snaps onto a compatible iPhone.",
    specs: [
      ["Capacity", "5,000mAh"],
      ["Top output", "15W wireless, PD 20W USB-C"],
      ["Carry-on", "Yes, well under 100Wh"],
      ["Thickness", "0.37 inch"],
    ],
    body: [
      "9to5Toys describes an aluminium shell just 0.37 inches thick, with battery indicators along the side. It lists 5,000mAh, magnetic wireless charging up to 15W for iPhone 12 and later, and USB-C output up to PD 20W, and says it can charge two devices at once.",
      "The magnetic hold works best with a MagSafe case or no case. It comes with a short USB-C cable.",
      "5,000mAh is roughly one phone charge, so this is a top-up bank, not a weekend bank.",
    ],
    skip: "you need several charges between outlets, or your phone does not support magnetic charging and you dislike cables.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Travel tech"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most travelers the realme TechLife 45W 20,000mAh power bank is the portable charger to look at: several phone charges, a built-in cable and three outputs. The ORICO Kada magnetic bank is the light option for a single top-up."
      intro={[
        "This guide used to compare four Anker power banks. I found no Anker power bank sold by an official Anker store on AliExpress, so it now covers power banks sold by realme's and ORICO's own stores there.",
        "Cheap no-name banks with huge capacities printed on a tiny pack are a red flag, not a bargain. Both picks here come from the brand's own store.",
      ]}
      hero={{ src: IMG, alt: "Portable chargers for travel" }}
      tableTitle="Travel power banks compared"
      tableColumns={["Capacity", "Top output", "Carry-on"]}
      products={products}
      labels={{
        quick: "What to buy",
        why: "Why I picked it",
        buy: "Who it fits",
        skip: "Why you might not want it",
        verdict: "Bottom line",
        method: "Where this comes from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          Capacity, output and size come from FoneArena's launch report for the realme bank and from 9to5Toys for the ORICO bank. The airline rules come from the FAA. I didn't run discharge tests. If you want the longer version of how I work, it's on{" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">how we research</a>.
        </p>
      }
      extra={[
        {
          id: "airline-rules",
          heading: "Flying with a power bank",
          body: [
            "Power banks go in carry-on only. The FAA says spare lithium-ion batteries, power banks included, must travel in the cabin, with terminals protected from short circuits. Rechargeable batteries are limited to 100 watt hours each. With airline approval you can bring up to two larger ones in the 101 to 160Wh range.",
            "Airlines count watt-hours, not mAh. As a rough guide, 10,000mAh is about 36Wh and 20,000mAh is about 72Wh. Read the number printed on the pack. The FAA also warns that many airlines set stricter limits on how many banks you can bring, and several limit using one during the flight, so check your carrier before you pack.",
          ],
        },
      ]}
      buyingGuide={{
        heading: "Picking a size: capacity, watts, weight",
        points: [
          { title: "Capacity", body: "5,000mAh is about one phone top-up. 20,000mAh handles a full travel day with a phone and a tablet." },
          { title: "Output", body: "45W is plenty for phones and tablets and can charge a thin laptop slowly. Check the output of a single port if you plan to charge a laptop." },
          { title: "Cable", body: "A cable that's attached is a cable you can't forget, but check there's a spare port for a second device." },
          { title: "Weight", body: "The realme bank weighs 359g. On a weekend trip with only a phone, the slim magnetic bank is easier to carry." },
        ],
      }}
      verdict={[
        "The realme TechLife 20,000mAh is my pick for most trips. If you only need a phone topped up, the ORICO Kada is lighter and snaps on magnetically.",
      ]}
      faqTitle="Packing a power bank: quick answers"
      faq={[
        { q: "Can I take a power bank on a plane?", a: "Yes, in your carry-on only. Under 100Wh needs no approval. Most 5,000mAh and 20,000mAh banks fall under that. They aren't allowed in checked bags." },
        { q: "How many mAh do I need?", a: "About 5,000 to 10,000 for a phone on a short trip, and 20,000 for a full day with a phone and tablet." },
        { q: "Can the realme bank charge a laptop?", a: "It delivers up to 45W, which can charge a thin USB-C laptop slowly. Larger laptops need more." },
      ]}
      topics={["travel", "mobile"]}
    />
  );
}
