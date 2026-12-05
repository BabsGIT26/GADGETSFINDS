import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/sensibo-sky";
const URL = "https://link.amazon/B02QDCL35";
const ASIN = "B07MTGD3D9";
const SEO_TITLE = "Sensibo Sky: Make Any Remote AC Smart";
const TITLE = "Sensibo Sky smart AC controller";
const DESCRIPTION =
  "Sensibo Sky turns an air conditioner that has a remote into a Wi-Fi thermostat, with Alexa, Google Home, and Siri Shortcuts. See which ACs it works with.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "gadget",
    asin: ASIN,
  });
}


const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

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
      skip={[
        "Skip it if your air conditioner has no infrared remote. Sky works by repeating the remote's commands, so a unit that is controlled only by buttons on its body, or by a wired wall thermostat, is not what this box is built for.",
        "Skip it if you want a native Apple HomeKit device. Sensibo says Sky does not support HomeKit and points HomeKit buyers to its Sensibo Air model. Siri works on Sky only through Shortcuts.",
        "Skip it if your only Wi-Fi is 5 GHz, or if the only spot with a view of the air conditioner is too far away. Sky needs 2.4 GHz Wi-Fi and a clear line of sight to the indoor unit.",
      ]}
      sections={[
        {
          heading: "Who the Sensibo Sky is really for",
          body: [
            "Sensibo Sky is for people who already own an air conditioner or heat pump with an infrared remote and wish it were smart. Think of a window unit in a bedroom, a ductless mini-split in a living room, or a portable unit with a remote that keeps going missing. Sky does not replace any of that equipment. It learns what your remote does, then repeats those commands from an app, a schedule, or a voice assistant.",
            "It is also a natural fit for renters. Nothing is wired into the wall or the air conditioner. The box runs on a USB adapter and sticks to the wall with adhesive, so it can come down when you move. An early review from The Ambient, written after three weeks on a mini-split during a hot South Carolina summer, described the main win in simple terms: no more hunting for the remote, and the option to ask Alexa or use the phone in the middle of the night instead.",
          ],
        },
        {
          heading: "What it does once it is set up",
          body: [
            "The basics are the ones the remote already had, now reachable from anywhere you have an internet connection: power, mode, target temperature, fan speed, and swing. The extras are what make people keep it.",
          ],
          sub: [
            {
              heading: "Schedules",
              body: [
                "Many window units and mini-splits have clumsy timers, or none. Reviewers highlight Sky's weekly schedule as the feature that fixes this. You can have the bedroom cool down before you get home or shut off after you leave, without touching the original remote.",
              ],
            },
            {
              heading: "Geofencing",
              body: [
                "The app can use your phone's location to turn the air conditioner off when you leave and back on as you return. The Ambient called schedules and geofencing the key features, because it saves the unit from running in an empty house without making you come home to a hot one.",
              ],
            },
            {
              heading: "Climate React",
              body: [
                "Sky has its own temperature and humidity sensors. Climate React uses them to act like a basic thermostat: when the room passes a limit you set, the app sends a command to turn the unit on, off, or to a different setting. The Ambient noted that, at the time of its review, only one Climate React scenario could be saved. That review is several years old, so check the current app before you count on a more complex setup.",
              ],
            },
          ],
        },
        {
          heading: "What reviewers like",
          bullets: [
            "It makes almost any remote-controlled air conditioner smart without wiring or a new unit.",
            "Setup is quick. Sensibo says about a minute, and reviewers describe a few minutes.",
            "Alexa and Google Assistant both work, Siri works through Shortcuts, and Sensibo also lists SmartThings, IFTTT, and an API for people who like to build their own routines.",
            "It stays in sync with the physical remote, so the old remote still works.",
            "It is small and light, so it fits on a shelf or wall without much fuss.",
          ],
        },
        {
          heading: "Where it falls short",
          body: [
            "Sky is a translator, and that creates real limits. It can only send commands your remote could send, and it cannot read the state back from the air conditioner. If the unit misses an infrared signal, the app and the unit can disagree until the next command. A review summary from HomeScouty, which did not test the unit itself but pulled together other reviews and owner reports, lists the main complaints that come up again and again.",
          ],
          bullets: [
            "No screen or buttons on the device. If your phone is dead or the Wi-Fi is down, you use the original remote.",
            "2.4 GHz Wi-Fi only. Some owners report trouble during pairing, and some report the connection dropping now and then.",
            "Some owners say the temperature the unit holds differs slightly from the remote's setting, and a few found that Sky did not learn every function on their remote.",
            "It does not reach into the unit. Features the remote does not have, such as a smarter fan curve, are not unlocked.",
            "HomeScouty also notes that some advanced add-ons need an optional paid plan, so check Sensibo's current offer before you buy.",
            "The Ambient called it pricey for what is essentially a box that translates infrared signals, and said it is best when bought on a deal. Check the live price on the listing, not a number copied from a review.",
          ],
        },
        {
          heading: "How it compares with the alternatives",
          sub: [
            {
              heading: "Sensibo Air",
              body: [
                "This is the closest alternative. Sensibo states that Air supports Apple HomeKit natively and Sky does not. A buyer's guide that compares the two also lists support for Sensibo room sensors on Air. If your household lives in the Apple Home app, Air is the safer choice. If you use Alexa or Google, Sky already covers what you need.",
              ],
            },
            {
              heading: "Cielo Breez",
              body: [
                "Cielo's Breez Plus is another remote-repeating controller, and its advantage is on-device controls for temperature, mode, fan, and swing. One 2026 buyer's guide lists the Breez Plus as discontinued, so confirm availability before you plan around it. Like Sky, it supports Siri through Shortcuts and not native HomeKit.",
              ],
            },
            {
              heading: "A smart plug, or an air conditioner with Wi-Fi built in",
              body: [
                "A smart plug can switch some basic window units on and off if the unit restarts when power returns. It cannot change temperature or mode. If you are already shopping for a new air conditioner, a model with Wi-Fi built in removes the need for a separate box, though you give up the option of keeping the unit you own.",
              ],
            },
          ],
        },
        {
          heading: "Setup and placement tips",
          bullets: [
            "Check compatibility first on Sensibo's site. A remote with a display that shows the unit's current mode, temperature, and fan setting is the easiest kind for Sky to copy.",
            "Place Sky where it can see the indoor unit's infrared window, and keep curtains, plants, and furniture out of the line. Sensibo lists the range at up to about 20 feet.",
            "Use your 2.4 GHz network during setup. If your router combines 2.4 and 5 GHz under one name, temporarily switching your phone to 2.4 GHz often fixes pairing trouble.",
            "Give the router a fixed address for Sky if it drops often. Sky supports DHCP or a static IP.",
            "Test every button you care about, such as swing, sleep, or eco, right after setup. Sky only knows what it learned.",
            "Set one schedule and turn on geofencing first, then add Climate React once you know how fast the room cools.",
          ],
        },
        {
          heading: "The specs, in plain words",
          body: [
            "Sky is 82.5 by 57 by 20 mm, about 3.25 by 2.25 by 0.8 inches, and runs on a 5V, 1A micro-USB adapter rated for 110V to 240V. The temperature sensor reads from 0°C to 55°C (32°F to 130°F) within about half a degree Celsius, and humidity from 5% to 95% within about 5 points. Wi-Fi is 802.11 b/g/n at 2.4 GHz, with SSL encryption, and Sensibo lists data use at roughly 300KB to 2MB a month. Apps are iOS 10 or later, Android 12 or later, and a web app. The spec sheet lists a one-year warranty and, in the box, the controller, the power adapter, and double-sided adhesive.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says Sensibo Sky, sold new, and that your air conditioner has a remote.",
            "The router has to offer 2.4 GHz Wi-Fi. Sky does not join a 5 GHz-only network.",
            "One Sky faces one indoor unit, in line of sight. A second air conditioner needs a second Sky, which you can manage in the same app.",
            "Siri is Shortcuts. Sensibo says this is not HomeKit.",
          ],
        },
        {
          heading: "The verdict",
          body: [
            "Buy the Sensibo Sky if you have a remote-controlled air conditioner, 2.4 GHz Wi-Fi, a clear line to the unit, and you use Alexa, Google, or just your phone. Its schedules, geofencing, and Climate React are the practical reasons to own one, and the no-wiring install is ideal for renters.",
            <>
              Pick the Sensibo Air instead if you want native HomeKit, and skip both if your air conditioner has no remote. If your Wi-Fi is the weak link, our guide to the{" "}
              <a href="/best-mesh-wifi-systems-2026" className={link}>best mesh Wi-Fi systems</a>{" "}
              covers that first. More small upgrades like this are in{" "}
              <a href="/best-mini-gadgets-under-30" className={link}>the best tech gadgets under $30</a>.
            </>,
          ],
        },
        {
          heading: "Where this information comes from",
          body: [
            <>
              This page is built from Sensibo&apos;s own product and support pages and from published reviews. We did not test the unit ourselves. For how we research, see{" "}
              <a href="/how-we-research" className={link}>how we research</a>. Sources we read:
            </>,
          ],
          bullets: [
            <><a href="https://support.sensibo.com/products/sky/" className={link} target="_blank" rel="nofollow noopener noreferrer">Sensibo Sky support page</a>: specifications and voice assistant list.</>,
            <><a href="https://www.the-ambient.com/reviews/sensibo-sky-smart-ac-review-1779/" className={link} target="_blank" rel="nofollow noopener noreferrer">The Ambient</a>: a three-week review on a mini-split, published in 2019.</>,
            <><a href="https://homescouty.com/sensibo-sky-review/" className={link} target="_blank" rel="nofollow noopener noreferrer">HomeScouty</a>: a roundup of reviews and owner reports.</>,
            <><a href="https://sensibo.com/pages/smart-ac" className={link} target="_blank" rel="nofollow noopener noreferrer">Sensibo&apos;s comparison page</a>: Air, Sky, and HomeKit support.</>,
          ],
        },
      ]}
      faqTitle="Sensibo Sky questions"
      faq={[
        { q: "Will it work with any air conditioner?", a: "Sensibo says it works with an air conditioner or heat pump that already has a remote: window, split, cassette, portable, or central. It will not help a unit that has no infrared remote. Check Sensibo's compatibility list for your model before you buy." },
        { q: "Does it need 5 GHz Wi-Fi?", a: "No. It uses 2.4 GHz Wi-Fi only, 802.11 b/g/n. A network that only offers 5 GHz will not work." },
        { q: "Does Siri mean HomeKit?", a: "No. Sensibo lists Alexa, Google Home, and Siri Shortcuts. The company says Sky does not support Apple HomeKit and recommends the Sensibo Air for that." },
        { q: "How far can it sit from the AC?", a: "Line of sight, up to about 6 meters, or 20 feet. It has to see the indoor unit, because infrared does not pass through walls or furniture." },
        { q: "Can one Sensibo Sky control two air conditioners?", a: "No. Each Sky faces one indoor unit. You can manage several units in the same app, with one Sky for each air conditioner." },
        { q: "What happens if the internet or my phone is down?", a: "Sky has no buttons or screen, so use the original remote. The original remote keeps working because Sky only repeats its commands." },
        { q: "Does it work like a smart thermostat?", a: "Partly. Climate React uses Sky's temperature and humidity sensors to turn the unit on, off, or to a different setting when the room passes a limit you set. It cannot read the air conditioner's own state, so it is not a full thermostat." },
        { q: "Does it need a subscription?", a: "The features described here are the ones Sensibo lists for the product. Reviews note that some advanced add-ons need an optional paid plan, so check Sensibo's current plan page before you buy." },
      ]}
      products={["Sensibo Sky smart air conditioner controller"]}
      dealBox={{ productName: "Sensibo Sky", href: URL }}
    />
  );
}
