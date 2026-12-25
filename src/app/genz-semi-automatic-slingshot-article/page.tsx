import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import CommentSection from "@/components/comments/CommentSection";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/genz-semi-automatic-slingshot-article";
const ASIN = "B0HB4HCB8L";
const URL = ali(ASIN);
const SEO_TITLE = "Semi-Automatic Slingshot: Is It Worth It?";
const TITLE = "Semi-Automatic Slingshot With a 12-Round Magazine: Is It Worth It?";
const DESCRIPTION =
  "A semi-automatic slingshot with a 12-round magazine, CNC aluminum frame and fiber optic sight for adult target practice. Who it suits, what to check. See price.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gadget" })), robots: { index: false, follow: true } };
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border my-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-card">
            {head.map((h) => (
              <th key={h} scope="col" className="text-left font-semibold text-foreground p-3 align-top">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-border last:border-0">
              {r.map((c, i) => (
                <td key={i} className={i === 0 ? "p-3 align-top font-semibold text-foreground" : "p-3 align-top text-foreground/80"}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Outdoor gadgets"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      topics={["deals"]}
      topCta={false}
      labels={{ why: "What you're paying for", skip: "I'd pass if", bestFor: "Suits" }}
      answer="Is it worth it? If you like backyard target practice and get bored picking up one steel ball at a time, yes, it's a fun toy. The magazine is the entire point. If you want power, accuracy you can count on, or a first slingshot to learn form, I'd buy a plain frame and spend the difference on ammo. And check your local law before ordering, because slingshot rules vary a lot."
      image={{ src: illustrationPath("gadget"), alt: "Semi-automatic slingshot with magazine" }}
      cta={{ href: URL, asin: ASIN, note: "The listing is by MPLERVEN. Check that it ships to your area and that steel balls are or aren't included." }}
      bestFor="adults who want quick strings of shots at a paper or can target"
      glance={[
        ["Frame", "CNC machined aluminum (listing says aircraft-grade)"],
        ["Feed", "Magazine with magnetic loading"],
        ["Capacity", "12 rounds per the listing"],
        ["Ammo", "8 mm steel balls"],
        ["Sight", "Adjustable fiber optic"],
        ["Box contents", "Spare bands and parts; steel balls may not be included"],
      ]}
      why={[
        "A classic slingshot makes you fiddle with every ball. This one holds twelve, and the next one drops into place after each pull. You still draw the bands every time, so it isn't a machine gun, whatever the listing title implies with its \"rapid fire\" wording. It's a faster rhythm for target practice.",
        "Because the frame is machined aluminum and comes apart for cleaning, it should be easier to look after than a one-piece plastic frame. That's from the listing's description, not from my own handling.",
      ]}
      skip={[
        "You want a hunting tool or raw power. The listing calls it recreational and for outdoor target practice, and that's how I'd treat it. I'd also skip it if you've never shot a slingshot. Learn form on a simple frame first.",
        "You live somewhere that restricts slingshots. See the legal section below.",
      ]}
      sections={[
        {
          heading: "Magazine or classic frame",
          body: [
            "I think this is the real question, so here's how I'd split it.",
            <Table
              key="vs"
              head={["", "This one", "A simple classic frame"]}
              rows={[
                ["Loading", "Magazine, magnetic reload", "One ball at a time, by hand"],
                ["Rhythm", "Faster strings", "Slow and deliberate"],
                ["Ammo", "Locked to 8 mm steel", "Flexible"],
                ["Maintenance", "More parts to clean and keep in order", "Almost none"],
              ]}
            />,
            "A magazine only helps once you can already hit what you aim at. Before then, it just lets you miss twelve times faster.",
          ],
        },
        {
          heading: "Odd things in the listing",
          bullets: [
            "The title and description mention a \"dual magazine\" while the bullets say a built-in 12-round magazine. I couldn't tell how those fit together from the page.",
            "Steel balls are described as a free bonus that may be left out of some orders. Budget for ammo.",
            "Shipping to some regions is restricted for items like this, so confirm the listing delivers to your address before you plan around it.",
          ],
        },
        {
          heading: "Video",
          body: [
            <div key="video" className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/JFYSGrot8qI"
                title="Semi-automatic magazine slingshot video"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>,
          ],
        },
        {
          heading: "Law and safety, in that order",
          body: [
            "Per U.S. LawShield, slingshot rules differ by state and city. It notes that wrist-braced slingshots are illegal in New York under Penal Law 265.01 and that New Jersey treats slingshots as dangerous weapons without an explainable lawful purpose, plus a list of cities that ban wrist-rocket types. I haven't confirmed whether this model has a wrist brace, so check the product photos and your local rules.",
          ],
          bullets: [
            "Eye protection for you and anyone standing near. Steel can bounce off hard targets.",
            "A proper backstop: a catch box with a heavy hanging curtain or layers of fabric, so balls stop instead of rebounding.",
            "Nothing valuable or alive behind the target. Not windows, cars, pets, a neighbor's yard.",
            "Check the bands before each session. Latex nicks and thins, and a snapped band can hit your hand or face.",
            "Pick the balls up afterwards. They're hard on lawnmowers and pets.",
            "Keep it and the ammo away from kids.",
          ],
        },
      ]}
      faqTitle="Slingshot FAQ"
      faq={[
        { q: "Does it fire by itself?", a: "No. You pull the bands for every shot. The magazine only handles the loading." },
        { q: "What size balls does it take?", a: "8 mm steel, according to the listing. Don't try marbles or clay in the magazine." },
        { q: "Can I hunt with it?", a: "That isn't what the listing sells it for, and hunting rules vary by place. I'd treat it as a target toy." },
      ]}
      products={["Semi-automatic slingshot"]}
      dealBox={{ productName: "Semi-Automatic Slingshot", href: URL }}
      after={<CommentSection articleSlug="genz-semi-automatic-slingshot-article" />}
    />
  );
}
