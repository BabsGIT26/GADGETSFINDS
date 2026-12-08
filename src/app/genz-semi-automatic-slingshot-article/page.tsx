import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import CommentSection from "@/components/comments/CommentSection";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/genz-semi-automatic-slingshot-article";
const AMAZON = "https://www.amazon.com/dp/B0HB4HCB8L?tag=00linktree-pinterest-20";
const SEO_TITLE = "Semi-Automatic Slingshot: Is It Worth It?";
const TITLE = "Semi-Automatic Slingshot With a 12-Round Magazine: Is It Worth It?";
const DESCRIPTION =
  "A semi-automatic slingshot with a 12-round magazine, CNC aluminum frame and fiber optic sight for adult target practice. Who it suits, what to check. See price.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gadget" });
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
      updated="December 8, 2026"
      topics={["deals"]}
      answer="This semi-automatic slingshot is worth it if you want faster target practice than a classic slingshot: a 12-round magazine feeds 8mm steel balls so you can shoot repeatedly without loading each one by hand. It has a CNC aluminum frame and a fiber optic sight. It is a practice tool for adults, not a hunting slingshot."
      image={{ src: illustrationPath("gadget"), alt: "Semi-automatic slingshot with magazine" }}
      cta={{ href: AMAZON, note: "In stock when we checked on November 22, 2026. Price and contents change on Amazon." }}
      bestFor="Adults doing backyard or range target practice"
      glance={[
        ["Frame", "CNC aircraft-grade aluminum"],
        ["Loading", "Magazine-fed, magnetic reload"],
        ["Magazine", "12 rounds"],
        ["Ammo", "8mm steel balls"],
        ["Sight", "Adjustable fiber optic"],
        ["In the box", "Spare bands and parts; steel balls may not be included"],
      ]}
      why={[
        "The magazine is the reason to buy it: you shoot a full string of targets, then reload in one go. The aluminum frame is light and comes apart for cleaning, and spare bands and parts are included.",
      ]}
      skip={[
        "Skip it if you want maximum power or a classic single-shot frame, or if slingshots are restricted where you live. It is for adult target practice only.",
      ]}
      sections={[
        {
          heading: "What a semi-automatic slingshot is",
          body: [
            "A semi-automatic or auto-loading slingshot holds several steel balls in a magazine and loads the next one after each shot. You still draw the bands for every shot, but you skip picking up and seating each ball by hand.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "What is in the box: the seller says steel balls are a bonus and may not ship with every order.",
            "Ammo size: it takes 8mm steel balls; check before reusing ammo you already own.",
            "Local laws and a safe backstop for target practice.",
            "Eye protection for you and anyone nearby.",
          ],
        },
        {
          heading: "Semi-automatic slingshot video",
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
          heading: "Magazine-fed or classic slingshot?",
          body: [
            <Table
              key="vs"
              head={["", "Magazine-fed (this one)", "Classic single-shot"]}
              rows={[
                ["Loading", "12 balls feed automatically", "One ball seated by hand each time"],
                ["Pace", "Faster strings of shots", "Slower, more deliberate"],
                ["Ammo", "Must match the magazine (8mm steel)", "More flexible"],
                ["Moving parts", "More to clean and maintain", "Almost none"],
                ["Best for", "Rapid target practice", "Learning form and accuracy"],
              ]}
            />,
            "If you have never used a slingshot, a classic frame teaches form more simply. The magazine earns its place once you want to shoot a full string of targets without stopping.",
          ],
        },
        {
          heading: "Safety and the law",
          bullets: [
            "Check your local rules first. Some places restrict slingshots, especially wrist-braced or high-powered ones, or limit where you can shoot them.",
            "Wear impact-rated eye protection, and make sure anyone nearby does too. Steel balls can rebound from hard targets.",
            "Shoot only at targets with a safe backstop, such as a catch box or a heavy curtain trap, and never toward people, animals, windows or roads.",
            "Store it and the ammunition out of reach of children.",
          ],
        },
        {
          heading: "Ammo and band care",
          body: [
            "Use the 8mm steel balls the magazine is designed for. Glass marbles, clay balls or a different size can jam the feed or break inside the mechanism.",
            "Latex bands wear out. Check them before each session for nicks or thinning near the pouch and replace them as soon as you see damage; a band that snaps can hit your hand or face. Spare bands are included, according to the seller.",
            "Start close to the target, around 10 metres, and move back as your groupings tighten.",
          ],
        },
        {
          heading: "Setting up a safe practice area",
          body: [
            "A catch box is the simplest backstop: a sturdy box with a heavy hanging curtain or several layers of old fabric inside, so balls lose their speed and drop to the bottom instead of bouncing back. Hang paper targets or cans in front of it.",
            "Pick a spot where nothing behind the target can be hit if you miss: no windows, cars, paths or neighbours' gardens. Shoot downward slightly if you can, toward the ground behind the target.",
            "Collect the steel balls after each session. Left in grass, they can damage a lawnmower and are a risk to pets.",
          ],
        },
      ]}
      faqTitle="Semi-automatic slingshot questions"
      faq={[
        { q: "How does a semi-automatic slingshot work?", a: "A magazine holds several steel balls and feeds the next one after each shot, so you do not load each ball by hand. You still pull the bands for every shot." },
        { q: "What ammo does this slingshot use?", a: "8mm steel balls. The seller says they may not be included in every order." },
        { q: "Is a semi-automatic slingshot good for hunting?", a: "No. It is built for rapid target practice, not maximum power." },
      ]}
      products={["Semi-automatic slingshot"]}
      dealBox={{ productName: "Semi-Automatic Slingshot", href: AMAZON }}
      after={<CommentSection articleSlug="genz-semi-automatic-slingshot-article" />}
    />
  );
}
