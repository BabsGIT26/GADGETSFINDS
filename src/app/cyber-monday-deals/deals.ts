import { SHORT_LINKS } from "./short-links";

export type DealCategory =
  | "Audio"
  | "TV & streaming"
  | "Smart home"
  | "Kitchen"
  | "Vacuums"
  | "Tools"
  | "Phone accessories"
  | "Computers"
  | "Tablets";

export type Deal = {
  asin: string;
  name: string;
  detail: string;
  category: DealCategory;
  note: string;
};

const TAG = "gadgetsfindswebsite-20";

export const DEALS: Deal[] = [
  { asin: "B0C8PT7DF5", name: "Beats Studio Pro", detail: "Deep Brown, 40-hour ANC", category: "Audio", note: "Over-ear headphones with active noise cancelling and a 40-hour battery." },
  { asin: "B0F7Z4QZTT", name: "Fire TV Stick 4K Plus", detail: "Wi-Fi 6, Alexa search", category: "TV & streaming", note: "4K streaming stick with Wi-Fi 6 and Alexa+ search." },
  { asin: "B0G4XRP464", name: "Fire TV Stick 4K", detail: "Newest model, new remote", category: "TV & streaming", note: "The current 4K streaming stick with a new Fire TV remote." },
  { asin: "B0HH1BM4D5", name: "Insignia 40\" Fire TV", detail: "1080p, Alexa remote", category: "TV & streaming", note: "40-inch 1080p smart TV with a Fire TV remote." },
  { asin: "B09BZZ3MM7", name: "Fire TV Cube", detail: "Hands-free Alexa, 4K", category: "TV & streaming", note: "A Fire TV streaming box with hands-free Alexa and AI-powered search." },
  { asin: "B0DHLTCYWH", name: "Blink Outdoor 4", detail: "Wire-free security camera", category: "Smart home", note: "Wire-free outdoor security camera." },
  { asin: "B0BTYCRJSS", name: "Soundcore P20i", detail: "Earbuds, 30-hour case", category: "Audio", note: "Anker Soundcore earbuds with big bass and a charging case." },
  { asin: "B0764HS4SL", name: "Fullstar Chopper", detail: "Chop and spiralize", category: "Kitchen", note: "Countertop chopper and spiralizer." },
  { asin: "B0F334DN9J", name: "Roborock Q7 L5", detail: "Vacuums and mops", category: "Vacuums", note: "Robot vacuum and mop." },
  { asin: "B015TKUPIC", name: "NOCO Boost GB40", detail: "1000A lithium jump starter", category: "Tools", note: "Portable jump starter for a car, truck, or motorcycle." },
  { asin: "B09B8V1LZ3", name: "Echo Dot, 5th gen", detail: "Alexa speaker, charcoal", category: "Smart home", note: "Small Alexa speaker for a bedroom or desk, in charcoal." },
  { asin: "B0H3QW8DF2", name: "JLab JBuds Lux", detail: "ANC over-ear headphones", category: "Audio", note: "Over-ear headphones with active noise cancelling." },
  { asin: "B0DJGDC3BD", name: "Fire TV Stick HD", detail: "Streaming stick, Alexa", category: "TV & streaming", note: "The current HD streaming stick with an Alexa remote." },
  { asin: "B0C6W3D4RM", name: "Fire TV Stick 4K Select", detail: "4K streaming stick", category: "TV & streaming", note: "A smaller 4K Fire TV stick for a bedroom TV." },
  { asin: "B0DXM9Y8J1", name: "Ring Indoor Cam", detail: "2K, plug-in, white", category: "Smart home", note: "Indoor security camera, newest model, in white." },
  { asin: "B0CNY1F31S", name: "Chefman Air Fryer", detail: "4 quarts, touch controls", category: "Kitchen", note: "Compact 4-quart air fryer with touch controls." },
  { asin: "B0FWDSZ6Q2", name: "Ring Outdoor Cam", detail: "2K battery, wide view", category: "Smart home", note: "Battery outdoor camera with a wide view." },
  { asin: "B0DX6KZR9T", name: "Roomba 105", detail: "Robot vacuum and dock", category: "Vacuums", note: "Robot vacuum with a charging base." },
  { asin: "B0BS1PRC4L", name: "Sony WH-CH520", detail: "On-ear, built-in mic", category: "Audio", note: "On-ear wireless headphones with a microphone." },
  { asin: "B0DC8ZMR1P", name: "Echo Show 8", detail: "8.7-inch display, graphite", category: "Smart home", note: "8.7-inch smart display, newest model, in graphite." },
  { asin: "B0D9B96TBX", name: "Astercook Knives", detail: "13-piece kitchen set", category: "Kitchen", note: "A 13-piece kitchen knife set." },
  { asin: "B08R9LK9K3", name: "Lefant Robot Vacuum", detail: "Small daily floor robot", category: "Vacuums", note: "A smaller robot vacuum for daily floor cleanup." },
  { asin: "B0GHY4PR3N", name: "JBL Tune 530BT", detail: "On-ear, 2026, black", category: "Audio", note: "On-ear wireless headphones, 2026 model, in black." },
  { asin: "B0BCR7M9KX", name: "Echo Hub", detail: "8-inch home controller", category: "Smart home", note: "8-inch smart-home control panel for lights and other devices." },
  { asin: "B0DZHR44J9", name: "Bose QuietComfort", detail: "ANC headphones, blue", category: "Audio", note: "Over-ear noise cancelling headphones, twilight blue." },
  { asin: "B0H6KDLQFL", name: "Echo Show 5 Bundle", detail: "Show 5 plus Ring doorbell", category: "Smart home", note: "A bundle: Echo Show 5 plus a Ring battery doorbell." },
  { asin: "B0D2XRXNGY", name: "Soundcore V20i", detail: "Open-ear earbuds", category: "Audio", note: "Open-ear wireless earbuds from Anker's Soundcore line." },
  { asin: "B0H42R2J7M", name: "Echo Show 8 Bundle", detail: "Show 8 plus Blink Mini", category: "Smart home", note: "A bundle: Echo Show 8 plus a Blink Mini camera." },
  { asin: "B0GXF7ZQPY", name: "Roborock Qrevo 2 Pro", detail: "Vacuum, mop, and dock", category: "Vacuums", note: "Robot vacuum and mop with a dock that empties, washes, and dries." },
  { asin: "B0FXG2BDTJ", name: "Roborock Qrevo Curv 2 Flow", detail: "Roller mop and dock", category: "Vacuums", note: "Robot vacuum and mop with a roller mop and a dock." },
  { asin: "B0GD1XTMFN", name: "eufy C10", detail: "Self-empty dock, vacuum only", category: "Vacuums", note: "Robot vacuum with a self-empty dock. Vacuum only, no mop." },
  { asin: "B0DWX69JVG", name: "Roborock Q7 M5+", detail: "Vacuum, mop, and dock", category: "Vacuums", note: "Robot vacuum and mop with a self-empty dock." },
  { asin: "B09H8CWFNK", name: "Shark AI Ultra", detail: "Self-empty base, pet hair", category: "Vacuums", note: "Robot vacuum with a self-empty base, aimed at pet hair." },
  { asin: "B0CYL7273B", name: "Lefant M210 Pro", detail: "Daily robot, no dock", category: "Vacuums", note: "A smaller robot vacuum for daily floor cleanup, without a dock." },
  { asin: "B091BGMKYS", name: "UGREEN Nexode 65W", detail: "3-port USB-C wall charger", category: "Phone accessories", note: "65W three-port USB-C wall charger." },
  { asin: "B0DX2DPJZ5", name: "Samsung 9100 PRO 2TB", detail: "PCIe 5.0 NVMe SSD", category: "Computers", note: "2TB PCIe 5.0 NVMe internal SSD." },
  { asin: "B0FLB1NJPY", name: "Amazon Kids Tablet 8", detail: "Newest model, ages 3 to 5", category: "Tablets", note: "8-inch kids tablet, newest model, with a year of Kids+ included." },
  { asin: "B0C54ZH8WW", name: "OLIGHT IMINI 2", detail: "Rechargeable keychain light", category: "Tools", note: "Rechargeable keychain flashlight." },
  { asin: "B0FQFB8FMG", name: "Apple AirPods Pro 3", detail: "Wireless earbuds", category: "Audio", note: "Apple AirPods Pro, 3rd generation." },
  { asin: "B0CRTR3PMF", name: "Soundcore P30i", detail: "Wireless earbuds", category: "Audio", note: "Anker Soundcore wireless earbuds." },
  { asin: "B0C1QWWZR4", name: "JBL Tune Buds", detail: "Wireless earbuds", category: "Audio", note: "JBL wireless earbuds." },
  { asin: "B0C2W1KLSS", name: "Beats Studio Buds +", detail: "Wireless earbuds", category: "Audio", note: "Beats Studio Buds+ wireless earbuds." },
  { asin: "B0CXZTT4MT", name: "Fire TV Soundbar Plus", detail: "Amazon soundbar", category: "TV & streaming", note: "Amazon Fire TV soundbar." },
  { asin: "B0DY1Z934F", name: "Samsung HW-B400F", detail: "B-Series soundbar", category: "TV & streaming", note: "Samsung B-Series soundbar." },
  { asin: "B0D1JNW26R", name: "TCL S45H", detail: "Soundbar", category: "TV & streaming", note: "TCL soundbar." },
  { asin: "B0BFC7WQ6R", name: "Echo Spot", detail: "Smart alarm clock, black", category: "Smart home", note: "Alexa smart alarm clock with a display, in black." },
  { asin: "B0CB9PF1N6", name: "Echo Pop Kids", detail: "Alexa speaker for kids", category: "Smart home", note: "A compact Alexa speaker made for kids." },
  { asin: "B09B2SRGXH", name: "Echo Show 5", detail: "5-inch display, cloud blue", category: "Smart home", note: "5-inch Alexa smart display, in cloud blue." },
  { asin: "B0FD44PTYN", name: "Echo Dot Kids", detail: "Alexa speaker for kids", category: "Smart home", note: "An Alexa speaker made for kids." },
  { asin: "B0CS3V8M9H", name: "Ninja Air Fryer XL", detail: "6.5 quarts, 6-in-1, AF181", category: "Kitchen", note: "6.5-quart air fryer that also roasts, bakes, reheats, and dehydrates." },
  { asin: "B0CNY1YVDD", name: "Chefman Air Fryer", detail: "6 quarts, Hi-Fry", category: "Kitchen", note: "6-quart compact air fryer with a higher-heat Hi-Fry setting." },
  { asin: "B00MVWGQX0", name: "Cuisinart Coffee Maker", detail: "14-cup, programmable", category: "Kitchen", note: "Programmable 14-cup drip coffee maker with a glass carafe." },
  { asin: "B09715G57M", name: "Keurig K-Express", detail: "Single-serve, black", category: "Kitchen", note: "Single-serve K-Cup coffee maker with three brew sizes." },
  { asin: "B0BRDJ28B7", name: "nutribullet Blender Combo", detail: "1200W, full-size, dark gray", category: "Kitchen", note: "1200-watt full-size blender combo." },
  { asin: "B08R6KMBQT", name: "Instant Pot Vortex Plus Mini", detail: "4-quart, 6-in-1 air fryer", category: "Kitchen", note: "4-quart 6-in-1 air fryer that also broils, roasts, and dehydrates." },
  { asin: "B01ALYD1WI", name: "Cuisinart Knife Set", detail: "15-piece block set", category: "Kitchen", note: "15-piece forged knife block set with steak knives." },
  { asin: "B00IJ0ALYS", name: "DEWALT 20V MAX Kit", detail: "Drill and impact driver", category: "Tools", note: "Cordless drill and impact driver kit with two batteries and a charger." },
  { asin: "B0D5TTKNZD", name: "CRAFTSMAN Tool Set", detail: "256-piece, 2-drawer", category: "Tools", note: "256-piece mechanics tool and socket set with a 2-drawer case." },
  { asin: "B0CB3W9FRD", name: "AstroAI S8 Ultra", detail: "Jump starter", category: "Tools", note: "Portable car jump starter." },
  { asin: "B07DLZXZV1", name: "Streamlight MicroStream USB", detail: "Rechargeable flashlight", category: "Tools", note: "USB-rechargeable flashlight." },
  { asin: "B0CS3B7MD8", name: "AstroAI L7", detail: "Portable tire inflator", category: "Tools", note: "Portable tire inflator." },
  { asin: "B0DCNKDS5B", name: "Anker Zolo Power Bank", detail: "10,000mAh, magnetic", category: "Phone accessories", note: "10,000mAh magnetic portable charger." },
  { asin: "B0DRC7PPFZ", name: "Anker Zolo Wireless Charger", detail: "Qi2, 15W, MagSafe-compatible", category: "Phone accessories", note: "15W MagSafe-compatible Qi2 wireless charger." },
  { asin: "B09YM3V7NX", name: "Anker USB-C Cable", detail: "240W, USB-C to USB-C", category: "Phone accessories", note: "240W USB-C charging cable." },
  { asin: "B08HNBHSQV", name: "ESR MagSafe Car Mount", detail: "Wireless charger", category: "Phone accessories", note: "MagSafe car mount charger." },
  { asin: "B0CW9249DK", name: "Anker Prime Dock", detail: "14-in-1, USB-C", category: "Computers", note: "14-in-1 USB-C docking station." },
  { asin: "B08Z6X4NK3", name: "Logitech G413 SE", detail: "Mechanical keyboard", category: "Computers", note: "Mechanical gaming keyboard." },
  { asin: "B0BXGFFSL1", name: "Logitech Brio 101", detail: "1080p webcam", category: "Computers", note: "1080p webcam." },
  { asin: "B0BHJJ9Y77", name: "Samsung 990 PRO 2TB", detail: "PCIe 4.0 NVMe SSD", category: "Computers", note: "2TB PCIe 4.0 NVMe internal SSD." },
  { asin: "B0FLB3D1M9", name: "Amazon Kids Tablet 8", detail: "Newest model, ages 6 to 12", category: "Tablets", note: "8-inch kids tablet, newest model, for ages 6 to 12." },
  { asin: "B0DN6YJH4S", name: "Amazon Alexa Tablet 11", detail: "8GB RAM, 128GB, 2.5K", category: "Tablets", note: "11-inch 2.5K Android tablet with 8GB of RAM, 128GB of storage, and all-day battery." },
  { asin: "B0F44PWZGD", name: "Amazon Alexa Tablet 8", detail: "8-inch Android tablet", category: "Tablets", note: "8-inch Android tablet with Alexa." },
  { asin: "B0HB9M388Y", name: "10-Inch Kids Tablet", detail: "Android 16, includes a case", category: "Tablets", note: "10-inch Android tablet for kids, sold with a case." },
];

export const CATEGORIES: DealCategory[] = [
  "Audio",
  "TV & streaming",
  "Smart home",
  "Kitchen",
  "Vacuums",
  "Tools",
  "Phone accessories",
  "Computers",
  "Tablets",
];

/** Notable price drops below the 40% line. Shown in a separate section, not in the main grid. */
export const MORE_SAVINGS: Deal[] = [
  { asin: "B0GR6FHGXX", name: "Apple MacBook Neo 13", detail: "A18 Pro, 8GB, 256GB, Indigo", category: "Computers", note: "13-inch MacBook Neo with an A18 Pro chip, 8GB of unified memory, and 256GB of storage, in Indigo." },
  { asin: "B0GR19X8DC", name: "Apple MacBook Air 13", detail: "M5, 16GB, 512GB, Silver", category: "Computers", note: "13.6-inch MacBook Air with an M5 chip, 16GB of unified memory, and 512GB of storage, in Silver." },
];

export function amazonUrl(asin: string) {
  return SHORT_LINKS[asin] ?? `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
}
