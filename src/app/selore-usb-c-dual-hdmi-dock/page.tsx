import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Header from "@/components/common/Header";
import { ProductPhoto } from "@/components/common/AmazonMedia";
import Footer from "@/app/homepage/components/Footer";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import CommentSection from "@/components/comments/CommentSection";
import { FaqJsonLd } from "@/components/common/GuideFaq";

const PATH = "/selore-usb-c-dual-hdmi-dock";
const AMAZON = "https://www.amazon.com/dp/B0BTD871Y3?tag=gadgetsfindswebsite-20";

const TITLE = "Selore USB-C Dual HDMI Dock: Windows vs Mac";
const DESCRIPTION =
  "Selore 8-in-1 USB-C hub with dual 4K 60 Hz HDMI, 100W charging, USB, and SD. Windows can extend two monitors; Macs only mirror. Check today's price on Amazon.";

const FAQ = [
  {
    q: "Can I run two different screens from a Mac?",
    a: "Not as two separate desktops. Selore says in the listing that the dock doesn't support MST on macOS, so both HDMI monitors show the same image. The listing calls it a macOS limitation, not a defect.",
  },
  {
    q: "What does the Windows laptop need?",
    a: "A full-featured USB-C or Thunderbolt port that carries video, and DisplayPort 1.4 for the full dual-extend mode. Selore's chart says DP 1.2 ports are limited to 4K at 30 Hz on a single screen, or two 1080p screens at 60 Hz.",
  },
  {
    q: "Will it charge my laptop?",
    a: "Yes, through the USB-C port beside the card slots. Selore lists 100 W in and 85 W out to the laptop. The charger and cable aren't included, so you need to bring your own. The other USB-C port is data only.",
  },
  {
    q: "Is there Ethernet?",
    a: "No. If you need wired networking, this isn't the hub.",
  },
  {
    q: "Is it a Thunderbolt dock?",
    a: "No. You can plug it into a Thunderbolt port, but its USB data ports are listed at up to 5 Gbps.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "Selore USB-C Dual HDMI Dock: Windows vs Mac",
    description: "Selore 8-in-1 USB-C hub with dual 4K 60 Hz HDMI, 100W charging, USB, and SD. Windows can extend two monitors; Macs only mirror. Check today's price on Amazon.",
    kind: "hub",
  });
}

export default function Page() {
  return (
    <>
      <Header />
      <article className="min-h-screen bg-background site-pad-top">
        <div className="container mx-auto px-4 pb-10 max-w-3xl">
          <p className="text-xs md:text-sm text-foreground mb-6">
            Disclosure: As an Amazon Associate, Gadgets Finds earns from qualifying
            purchases if you buy through links on this page, at no extra cost to you.
          </p>

          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Laptops</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-2">
            Selore USB-C Dual HDMI Dock: Windows vs Mac
          </h1>
          <p className="text-sm text-muted-foreground mb-8">By <a href="/about-us#author" className="underline">Babacar Diop</a></p>

          <p className="text-muted-foreground mb-4">
            Check your operating system before anything else. This little Selore hub puts two HDMI
            monitors on one USB-C cable, and on Windows they can show two separate desktops. On a
            Mac they can't. Both screens get the same picture.
          </p>

          <div className="w-full flex justify-center py-6 mb-10">
            <ProductPhoto
              url={AMAZON}
              fallback={illustrationPath("hub")}
              alt="Selore USB-C docking station with two HDMI ports, USB ports, and SD card slots"
            />
          </div>

          <p className="text-muted-foreground mb-6">
            The part I find honest about Selore's listing is that it says so up front. A note for Mac
            users warns that the adapter only mirrors, and a chart spells out which display layouts
            work on which system. Plenty of hubs hide that in the last bullet.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">What's on it</h2>
          <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
            <li>Two HDMI ports, each listed at 4K and 60 Hz.</li>
            <li>One USB-C power-delivery port, which takes up to 100 W in and passes about 85 W to the laptop.</li>
            <li>Two USB-A 3.0 ports and one USB-C data port, all at up to 5 Gbps. The USB-C data port doesn't carry video or charge the laptop.</li>
            <li>SD and microSD slots, up to 104 MB/s per the listing. (One line on the listing writes it as Mbps, so I'd treat that as a typo.)</li>
          </ul>
          <p className="text-muted-foreground mb-6">
            There's no Ethernet, and the charger and charging cable aren't in the box. Selore's model
            number on the listing is SEUC0422, and it describes the hub as plug-and-play with a
            two-year refund or replacement for defective units.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Windows: it depends on the port</h2>
          <p className="text-muted-foreground mb-4">
            To extend across both monitors, the laptop's USB-C port needs DisplayPort 1.4. Selore's chart
            says a DP 1.2 port drops to 4K at 30 Hz on one screen, or 1080p at 60 Hz on two. That's the
            single biggest thing to look up before buying: open your laptop's spec page and find out what
            its USB-C port actually supports. The marketing line "has USB-C" doesn't tell you.
          </p>
          <p className="text-muted-foreground mb-6">
            Once connected, set Windows display settings to extend instead of duplicate. If a monitor
            stays black or the picture looks soft, I'd suspect the laptop's port before the HDMI cable.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Mac: mirror only</h2>
          <p className="text-muted-foreground mb-6">
            Selore's listing says macOS gets single-stream (SST) output, and the chart's layout for Macs
            reads as the laptop screen plus two externals that show the same image. So if you're hoping
            to put email on one monitor and a document on the other, this is the wrong dock. If you just
            want a bigger mirrored picture, say for presenting, plus charging and a card reader, it'll do
            that. Mac buyers who need two independent displays should look for a dock built for that, usually
            a Thunderbolt model.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-3">Where it falls short</h2>
          <ul className="list-disc pl-6 text-muted-foreground mb-8 space-y-2">
            <li>Macs can't extend two different screens.</li>
            <li>No Ethernet, so it's not a full desk dock.</li>
            <li>5 Gbps data ports are fine for a mouse or flash drive, but slow for a fast external SSD.</li>
            <li>You must supply a 100 W-capable USB-C charger if you want to power a work laptop and two displays. A phone charger won't cut it.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-3">Questions people ask</h2>
          <FaqJsonLd items={FAQ} />
          <div className="mb-8 space-y-6">
            {FAQ.map((item) => (
              <div key={item.q}>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-3">My take</h2>
          <p className="text-muted-foreground mb-8">
            I'd buy this for a Windows laptop with a DP 1.4 USB-C port and two HDMI monitors on a desk,
            and for nothing else. Skip it if you're on a Mac and want two separate screens, if you need
            Ethernet, or if your laptop's only USB-C port is charge-only.
          </p>

          <AmazonDealBox productName="Selore USB-C dual HDMI dock" href={AMAZON} />

          <CommentSection articleSlug="selore-usb-c-dual-hdmi-dock" />
        </div>
      </article>
      <Footer />
    </>
  );
}
