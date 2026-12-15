import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/outlet-extender-stick";
const AMAZON = "https://www.amazon.com/Extender-Stick-360%C2%B0-Rotating-Adjustable-Protection/dp/B0H3P79YX2?tag=gadgetsfindswebsmediavid-20";
const SEO_TITLE = "Outlet Extender Stick for Behind a Couch";
const TITLE = "Outlet Extender Stick for Behind a Couch: Reach Hidden Outlets";
const DESCRIPTION =
  "An outlet extender stick brings outlets behind a couch, bed or desk within reach: 23 to 35 inches, 6 AC outlets plus USB and a rotating head. Check the price.";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "outlet" });
  return { ...metadata, robots: { index: false, follow: true } };
}

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Home"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      topics={["home", "deals"]}
      topCta={false}
      labels={{ why: "Why it's handy", skip: "Don't use one for", bestFor: "Good for" }}
      answer="You know the outlet: dead center behind the sofa, or pinned under a bed frame, and you've been unplugging the lamp to charge your phone because you can't be bothered to shove the furniture. An extender stick fixes that for not much money. This one telescopes from about 23 to 35 inches and puts six AC sockets and four USB ports within reach."
      image={{ src: illustrationPath("outlet"), alt: "Outlet extender stick behind a couch" }}
      cta={{ href: AMAZON, note: "Brand on the listing is ITOFOLK. Check the seller and current stock before you order." }}
      bestFor="a hidden wall outlet behind a sofa, bed or heavy desk"
      glance={[
        ["Reach", "23 to 34.8 in, adjustable (listing)"],
        ["Sockets", "6 AC, plus 2 USB-A and 2 USB-C"],
        ["Head", "Rotates 360 degrees"],
        ["Protection", "Overload switch with reset (listing)"],
        ["Wattage", "Not stated clearly in the listing I read"],
      ]}
      why={[
        "It's a low-effort fix for renters. You can't cut a new outlet in a wall you don't own, and moving a loaded bookcase every time is silly. The pole sits flat against the wall, the head swivels, and the sockets end up at about armrest height.",
      ]}
      skip={[
        "Space heaters, hair dryers, air fryers and anything else that pulls a lot of power. A six-socket stick is for lamps, chargers and a router, not for heating elements.",
      ]}
      sections={[
        {
          heading: "The part I'd read twice: safety",
          body: [
            "This is a power strip on a stick, and the same rules apply. A wall outlet in a typical US home is on a 15 or 20 amp circuit, and everything you plug into the stick shares that one outlet. The US Consumer Product Safety Commission's guidance on extension cords says overheating usually comes from overloading, and that anything running hot is a warning sign.",
            "The listing says it has an overload switch with a reset, which is a good sign. It doesn't give me a clear wattage rating. I'd want that number printed on the product, and a UL, ETL or CSA mark, before I bought. If I couldn't find either, I'd pass.",
            "One practical thing: don't bury it. If the sofa cushions press against warm sockets all evening, that's the wrong place for a loaded device. Leave air around it.",
          ],
        },
        {
          heading: "Measure before you click",
          bullets: [
            "Outlet to top of the sofa back or headboard. Add a few inches so the sockets clear the top.",
            "How you'll use it. Phone chargers and a lamp are fine. A TV, console and sound system on the floor is a job for a surge protector.",
            "Orientation of the outlet. If it's sideways or in a corner, the swivel head helps, though I'd still check that the plug fits flush against the wall.",
          ],
        },
        {
          heading: "Quick video look",
          body: [
            <div key="video" className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/RGU_XLSoH9A"
                title="Outlet extender stick video"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>,
          ],
        },
      ]}
      faqTitle="Before you buy"
      faq={[
        { q: "Will it work behind a bed?", a: "Yes, if it's tall enough. Measure from the outlet to the top of the headboard, and compare that with the 23 to 35 inch range on the listing." },
        { q: "Can I run a space heater through it?", a: "No. Heaters draw a lot of power and the CPSC specifically warns about overloading cords. Plug those straight into the wall." },
        { q: "Does it replace a surge protector?", a: "Not necessarily. The listing mentions overload protection, which is a different thing. If you're protecting a TV or computer, buy a proper surge protector." },
      ]}
      products={["Outlet extender stick"]}
      dealBox={{ productName: "Outlet Extender Stick for Behind Couch", href: AMAZON }}
    />
  );
}
