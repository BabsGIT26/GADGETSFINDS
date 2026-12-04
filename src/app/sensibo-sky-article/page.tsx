import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/sensibo-sky-article";
const URL = "https://link.amazon/B02QDCL35";
const ASIN = "B07MTGD3D9";
const SEO_TITLE = "Sensibo Sky AC Controller";
const TITLE = "Sensibo Sky";
const DESCRIPTION =
  "Sensibo Sky turns an air conditioner with a remote into a Wi-Fi thermostat. Alexa, Google, and Siri Shortcuts. Check today's price on Amazon.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "gadget",
    asin: ASIN,
  });
}


export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Smart home"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["home"]}
      answer="The Sensibo Sky is a small Wi-Fi box that sends your air conditioner's remote commands. It adds an app, a schedule, and voice control if the AC already has a remote."
      image={{ src: illustrationPath("gadget"), alt: "Sensibo Sky smart air conditioner controller", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="A window, split, or portable air conditioner that already has a remote, and a 2.4 GHz Wi-Fi network"
      glance={[
        ["Job", "Sends the remote's infrared commands to one AC"],
        ["Works with", "Window, split, cassette, portable, or central with a remote"],
        ["Wi-Fi", "2.4 GHz only. 802.11 b/g/n"],
        ["Sensors", "Temperature and humidity, plus two infrared receivers"],
        ["Range", "Line of sight, up to about 20 feet (6 m)"],
        ["Voice", "Alexa, Google, and Siri Shortcuts. Not HomeKit"],
        ["Power", "5V micro-USB adapter, 110–240V"],
        ["Size", "About 3.25 × 2.25 × 0.8 inches"],
      ]}
      why={[
        "Sky does not replace the air conditioner. It sits where it can see the indoor unit and repeats the remote. Sensibo says that covers any AC or heat pump that already has a wireless remote, including window, split, cassette, portable, and central units that use a remote.",
        "The app can set a schedule, use geofencing, and run Climate React, which uses the temperature and humidity sensors to hold a setpoint. Voice control is Alexa, Google Home, and Siri Shortcuts. Sensibo says it is not an Apple HomeKit device.",
      ]}
      sections={[
        {
          heading: "What has to be true in the room",
          body: [
            "The AC needs a remote. A unit with only a panel on the wall, and no infrared remote, is not what this box is built for. Sky needs a clear line of sight. Sensibo lists the range at up to 6 meters, about 20 feet.",
            "Wi-Fi is 2.4 GHz only, 802.11 b/g/n. A 5 GHz-only network will not set it up. It can use DHCP or a static IP, and the connection is SSL encrypted. Sensibo lists data use at about 300KB to 2MB a month.",
          ],
        },
        {
          heading: "The sensors and the apps",
          body: [
            "The temperature sensor reads from 0°C to 55°C (32°F to 130°F), within about half a degree Celsius. Humidity reads from 5% to 95%, within about 5 points. There are two infrared receivers.",
            "Apps are iOS 10 or later, Android 12 or later, and a web app. Sensibo's product page also lists SmartThings, IFTTT, and an API. The spec sheet lists a 1-year warranty.",
          ],
        },
        {
          heading: "Power and size",
          body: [
            "Power is a 5V, 1A micro-USB adapter, rated for 110V to 240V. Sensibo's spec sheet lists the controller, that adapter, and double-sided adhesive in the box.",
            "The support page lists the body at 82.5 by 57 by 20 mm, about 3.25 by 2.25 by 0.8 inches. It sticks on the wall across from the indoor unit.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says Sensibo Sky, sold new, and that your air conditioner has a remote.",
            "The router has to offer 2.4 GHz Wi-Fi. Sky does not join a 5 GHz-only network.",
            "One Sky faces one indoor unit, in line of sight, within about 20 feet.",
            "Siri is Shortcuts. Sensibo says this is not HomeKit.",
          ],
        },
      ]}
      faqTitle="Sensibo Sky questions"
      faq={[
        { q: "Will it work with any air conditioner?", a: "Sensibo says it works with an air conditioner or heat pump that already has a remote: window, split, cassette, portable, or central. It will not help a unit that has no infrared remote." },
        { q: "Does it need 5 GHz Wi-Fi?", a: "No. It uses 2.4 GHz Wi-Fi only, 802.11 b/g/n." },
        { q: "Does Siri mean HomeKit?", a: "No. Sensibo lists Alexa, Google Home, and Siri Shortcuts. The company says Sky does not support Apple HomeKit." },
        { q: "How far can it sit from the AC?", a: "Line of sight, up to about 6 meters, or 20 feet. It has to see the indoor unit." },
      ]}
      products={["Sensibo Sky smart air conditioner controller"]}
      dealBox={{ productName: "Sensibo Sky", href: URL }}
    />
  );
}
