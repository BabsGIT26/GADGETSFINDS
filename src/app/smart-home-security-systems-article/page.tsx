import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { pageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/smart-home-security-systems-article";
const SEO_TITLE = "Best Smart Home Security Systems in 2026";
const TITLE = "Best Smart Home Security Systems in 2026: DIY vs Professional";
const DESCRIPTION =
  "The best smart home security systems in 2026: Ring Alarm Pro, SimpliSafe, Abode, ADT and Vivint compared on install, monitoring and contracts. Find your fit.";

export const metadata: Metadata = pageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "smart-home" });

const SYSTEMS: [string, string, string, string, string][] = [
  ["Ring Alarm Pro", "DIY", "Self or paid professional", "No", "Alexa homes"],
  ["SimpliSafe", "DIY", "Self or paid professional", "No", "Simple, flexible plans"],
  ["Abode", "DIY", "Self or paid professional", "No", "HomeKit and tinkerers"],
  ["ADT Command", "Professional", "Professional", "Usually", "Hands-off protection"],
  ["Vivint", "Professional", "Professional", "Depends on how you pay", "Whole-home automation"],
];

const cell = "p-3 text-muted-foreground";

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
      eyebrow="Smart home"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      topics={["home"]}
      topCta={false}
      disclosure={false}
      labels={{ why: "How I'm judging these", bestFor: "Helps with" }}
      answer="Most people should buy a DIY kit and skip the contract. Which one comes down to the phone and speaker you already own: Ring Alarm Pro if you live in Alexa and Ring, SimpliSafe if you want something you can set up on a Saturday morning, Abode if Apple Home is your world. ADT and Vivint make sense when you'd rather pay someone to do all of it."
      image={{ src: illustrationPath("smart-home"), asin: "B08HSTJPM5", alt: "Ring Alarm Pro security kit with keypad and sensors", caption: "Ring Alarm Pro, the kit I'd start with for Alexa households." }}
      bestFor="deciding between DIY and professionally installed alarms"
      why={[
        "I'm going off company documentation and what named reviewers have written, not off installing any of these. Prices and plan names move around, so I'm leaving dollar figures out. Check each brand's own site for current numbers. A couple of the reviews I lean on are a few years old, and I'll say so where it matters.",
      ]}
      sections={[
        {
          heading: "The five at a glance",
          body: [
            <div key="table" className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="bg-muted/50 text-left">
                    {["System", "Install", "Monitoring", "Long contract", "Best for"].map((h) => (
                      <th key={h} className="p-3 font-semibold text-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SYSTEMS.map((row) => (
                    <tr key={row[0]} className="border-t border-border align-top">
                      <td className="p-3 font-medium text-foreground">{row[0]}</td>
                      {row.slice(1).map((c, i) => (
                        <td key={i} className={cell}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>,
          ],
        },
        {
          id: "ring-alarm-pro",
          heading: "1. Ring Alarm Pro: the Alexa and Ring pick",
          sub: [
            { heading: "What's good on paper", body: ["The base station has an eero Wi-Fi 6 router inside it, plus battery backup and a 4G cellular fallback. Android Central's 2021 review pointed out that you can store Ring camera footage locally on it, but that part sits behind a paid Ring plan. If you already own Echo speakers or Ring cameras, it's the tidiest fit."] },
            { heading: "The catch", body: ["It doesn't support Google Home, per that same review, and you'll end up paying a Ring plan to unlock the best bits. Anyone not in Amazon's ecosystem should look at the next two."] },
          ],
        },
        {
          id: "simplisafe",
          heading: "2. SimpliSafe: the one you can set up in an afternoon",
          sub: [
            { heading: "Why it's here", body: ["Wireless sensors, and SimpliSafe's support pages say its monitoring plans are paid monthly with no contracts. It has several tiers, from self-monitoring with camera recordings up to plans with 24/7 outdoor camera monitoring."] },
            { heading: "Know before you buy", body: ["SimpliSafe says it doesn't work with Apple HomeKit. Alexa and Google can arm the system but can't disarm it by voice, on purpose, and integrations need a monitoring plan. If smart-home automation is the point of your purchase, Abode is the better choice."] },
          ],
        },
        {
          id: "abode",
          heading: "3. Abode: for Apple Home people and tinkerers",
          sub: [
            { heading: "What stands out", body: ["Abode supports Apple Home, Alexa and Google, and you can run it self-monitored with no contract. 9to5Mac's long-time owner wrote in February 2026 that it exposes the door, window and motion sensors to Apple Home, which is why he still recommends it."] },
            { heading: "The trap", body: ["Not every Abode kit does HomeKit. That same writer warned that only the iota All-in-One and the smart security gateway act as HomeKit bridges, and that the cheaper kit leaves you stuck in Abode's own app. Check the model name before you add anything to the cart."] },
          ],
        },
        {
          id: "adt-command",
          heading: "4. ADT Command: someone else does the work",
          sub: [
            { heading: "The appeal", body: ["Professional installation, professional monitoring and the biggest name in the business. If you don't want to think about sensors, this is the least homework."] },
            { heading: "The costs that aren't on the box", body: ["ADT's terms list a 36-month monitoring contract on its installed packages (24 months in California). Reviews.org's ADT Command write-up, dated 2022, noted smart-home integrations came only on the top monitoring tier. I'd read the current contract fully before signing, and I'd steer renters toward a DIY kit."] },
          ],
        },
        {
          id: "vivint",
          heading: "5. Vivint: security plus a smart home",
          sub: [
            { heading: "Why you'd pick it", body: ["Vivint's Smart Hub controls the alarm and the rest of the house, and installation is done by a technician. It's the most polished system here for people who want one panel and one app."] },
            { heading: "Check the money side", body: ["Vivint's financing page lists a month-to-month option if you pay for equipment upfront, and a financing option over 36 to 60 months. So there's more than one way to buy. Compare the total cost of each, and make sure you know whether you own the equipment."] },
          ],
        },
        {
          heading: "Four questions that settle most choices",
          sub: [
            { heading: "Own it or rent it?", body: ["A DIY kit moves with you. A professional system is built for one address, and it usually comes with a longer agreement."] },
            { heading: "Who responds?", body: ["Self-monitoring just pings your phone. Professional monitoring calls you, and sends help if you don't pick up. Most DIY brands let you add it later, so you don't have to decide on day one."] },
            { heading: "What's your ecosystem?", body: ["Alexa, Google Home or Apple Home decide this faster than any feature list. Abode and SimpliSafe differ on exactly this point."] },
            { heading: "What happens in an outage?", body: ["Look for battery backup plus cellular. Ring Alarm Pro's cellular fallback is the clearest example here."] },
          ],
        },
        {
          heading: "Pick by situation",
          body: [
            <Table
              key="situations"
              head={["If you", "Start with", "Reason"]}
              rows={[
                ["Rent or move often", "SimpliSafe", "Wireless, no contract, goes in a box when you leave"],
                ["Have Echo speakers and Ring cameras", "Ring Alarm Pro", "One app, and the base station doubles as a router"],
                ["Live in Apple Home", "Abode (right kit)", "Native HomeKit support, but only with certain hubs"],
                ["Want it all handled", "ADT Command", "Professional install and monitoring"],
                ["Want locks, lights and thermostat on one panel", "Vivint", "Professional install, whole-home control"],
              ]}
            />,
          ],
        },
        {
          heading: "If I were starting from zero",
          body: [
            "I'd buy the base station, a keypad, a contact sensor for every exterior door and one motion sensor on the main walkway. That's it for month one. Add ground-floor window sensors later, and put a camera only where you actually want video, usually the front door. Extra sensors are easy to add. Paying for ones you never needed isn't.",
          ],
        },
        {
          heading: "Video and privacy, briefly",
          bullets: [
            "Find out whether footage lives in the company's cloud, on a local hub, or both.",
            "Ask who can request it, and under what policy.",
            "See if indoor cameras switch off automatically when you're home.",
          ],
        },
      ]}
      faqTitle="Home security FAQ"
      faq={[
        { q: "Which of these has no contract?", a: "Ring, SimpliSafe and Abode are all sold without long contracts. ADT's terms list a 36-month contract on installed packages, and Vivint offers both month-to-month and financed options." },
        { q: "Does SimpliSafe work with Apple Home?", a: "SimpliSafe's support page says it does not integrate with HomeKit at this time." },
        { q: "Is professional monitoring worth paying for?", a: "If nobody's home to check the phone, yes. If you mostly want alerts and a camera feed, self-monitoring is plenty." },
        { q: "What if the internet goes down?", a: "Systems with cellular backup, like Ring Alarm Pro, can still reach the monitoring service. Check how each kit handles it before buying." },
      ]}
      products={["Ring Alarm Pro", "SimpliSafe", "Abode", "ADT Command", "Vivint"]}
    />
  );
}
