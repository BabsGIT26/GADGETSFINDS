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
  ["Vivint", "Professional", "Professional", "Usually", "Whole-home automation"],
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
      updated="December 8, 2026"
      topics={["home"]}
      disclosure={false}
      answer="The best smart home security system for most people is a DIY kit you install yourself: Ring Alarm Pro if your home runs on Alexa, SimpliSafe if you want the simplest setup and flexible monitoring, or Abode if you use Apple HomeKit. Choose ADT or Vivint only if you want professional installation and monitoring and accept a contract."
      image={{ src: illustrationPath("smart-home"), asin: "B08HSTJPM5", alt: "Ring Alarm Pro security kit with keypad and sensors", caption: "Ring Alarm Pro, the top pick in this comparison." }}
      bestFor="Choosing between DIY and professionally installed alarms"
      why={[
        "We compare the five systems most people shortlist, using each company's published features. Prices and plans change often, so we do not quote them here: check the brand's site for current kit and monitoring prices before you decide.",
      ]}
      sections={[
        {
          heading: "Smart home security systems compared",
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
          heading: "1. Ring Alarm Pro: best for Alexa homes",
          sub: [
            { heading: "Why we picked it", body: ["The base station doubles as an eero Wi-Fi 6 router, so the alarm and your Wi-Fi live in one box. Installation is DIY, professional monitoring is optional, and it works closely with Echo devices and Ring cameras and doorbells."] },
            { heading: "Who should skip it", body: ["Google Home and Apple HomeKit users, and anyone who does not want a subscription for video history and backup internet."] },
          ],
        },
        {
          id: "simplisafe",
          heading: "2. SimpliSafe: best for easy setup",
          sub: [
            { heading: "Why we picked it", body: ["Fully wireless sensors, no long-term contract, and monitoring plans you can change month to month. It works with Alexa and Google Assistant."] },
            { heading: "Who should skip it", body: ["People who want deep smart home automation. Cameras are sold separately and the app is simpler than Ring's or Abode's."] },
          ],
        },
        {
          id: "abode",
          heading: "3. Abode: best for HomeKit and DIY fans",
          sub: [
            { heading: "Why we picked it", body: ["The widest smart home support of the DIY kits, including Apple HomeKit, Alexa and Google, plus a free self-monitoring option and automations you can build yourself."] },
            { heading: "Who should skip it", body: ["Anyone who wants plug-and-forget simplicity: there are more settings to learn."] },
          ],
        },
        {
          id: "adt-command",
          heading: "4. ADT Command: best professional monitoring",
          sub: [
            { heading: "Why we picked it", body: ["Professional installation, professional 24/7 monitoring and a touchscreen panel, from the largest US alarm company. It works with Alexa and Google Assistant."] },
            { heading: "Who should skip it", body: ["Renters and budget buyers: installation fees, higher monthly costs and multi-year contracts are common. Read the terms before signing."] },
          ],
        },
        {
          id: "vivint",
          heading: "5. Vivint: best for whole-home automation",
          sub: [
            { heading: "Why we picked it", body: ["Professionally installed security that also controls locks, lights, thermostats and cameras from one panel and app."] },
            { heading: "Who should skip it", body: ["Anyone who wants to own the equipment outright or avoid financing and long agreements."] },
          ],
        },
        {
          heading: "How to choose a home security system",
          sub: [
            { heading: "DIY or professional", body: ["DIY kits cost less and move with you. Professional systems handle installation and response for you, usually with a contract."] },
            { heading: "Monitoring", body: ["Self-monitoring sends alerts to your phone. Professional monitoring calls you and dispatches help. Most DIY kits let you add it later."] },
            { heading: "Smart home platform", body: ["Pick the system that works with what you already use: Alexa, Google Home or Apple HomeKit."] },
            { heading: "Backup", body: ["Look for cellular and battery backup so the alarm still works during an internet or power outage."] },
            { heading: "Privacy", body: ["Check where video is stored, whether it can stay local, and who can access it."] },
          ],
        },
        {
          heading: "Pick by situation",
          body: [
            <Table
              key="situations"
              head={["Your situation", "Start with", "Why"]}
              rows={[
                ["You rent or move often", "SimpliSafe", "Wireless, no long contract, packs up when you move"],
                ["Your home runs on Alexa and Ring cameras", "Ring Alarm Pro", "One app, and the base station is also a Wi-Fi router"],
                ["You use Apple Home", "Abode", "The DIY option with HomeKit support"],
                ["You want someone else to handle everything", "ADT Command", "Professional install and monitoring"],
                ["You want locks, lights and thermostat in one system", "Vivint", "Professional install with whole-home automation"],
              ]}
            />,
          ],
        },
        {
          heading: "What to compare besides the kit price",
          bullets: [
            "Monitoring: self-monitoring is often free; professional monitoring is a monthly plan.",
            "Video history: many camera systems need a paid plan to save and review recordings.",
            "Installation: DIY is free; professional installation can carry a fee.",
            "Contract length and cancellation terms: read these before signing with ADT or Vivint.",
            "Backup: cellular and battery backup keep the alarm working during an outage, and may need a plan.",
          ],
        },
        {
          heading: "A sensible starter setup",
          body: [
            "For a typical apartment or small house, start with a base station, a keypad, a contact sensor on every exterior door, and one motion sensor covering the main path through the home. Add window sensors on ground-floor windows, then cameras only where you actually want to see video, such as the front door. It is cheaper to add sensors later than to pay for ones you do not need.",
          ],
        },
        {
          heading: "Privacy questions to ask before you buy",
          bullets: [
            "Where is video stored: in the company's cloud, on a local hub, or both? Local storage keeps footage in your home.",
            "Does the system support end-to-end encryption for video, and is it on by default?",
            "Who can request your footage, and what is the company's policy on sharing it?",
            "Can you turn indoor cameras off automatically when you are home? Many systems link this to the alarm mode.",
          ],
        },
      ]}
      faqTitle="Home security system questions"
      faq={[
        { q: "What is the best smart home security system?", a: "For most people, a DIY system: Ring Alarm Pro for Alexa homes, SimpliSafe for easy setup, or Abode for HomeKit. ADT and Vivint suit people who want professional installation." },
        { q: "Is professional monitoring worth it?", a: "If you want someone to respond when you cannot check your phone, yes. If you mainly want alerts and video, self-monitoring is enough." },
        { q: "Do smart security systems work without Wi-Fi?", a: "Many keep working locally, and systems with cellular backup can still send alarms during an internet outage. Check each system's backup options." },
        { q: "Which home security systems have no contract?", a: "Ring, SimpliSafe and Abode can be used without long-term contracts. Professionally installed systems like ADT and Vivint usually require one." },
      ]}
      products={["Ring Alarm Pro", "SimpliSafe", "Abode", "ADT Command", "Vivint"]}
    />
  );
}
