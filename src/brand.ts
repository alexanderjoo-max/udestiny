/**
 * Everything that makes this a U Destiny product rather than a WoBazi one.
 * WoBazi is the engine. It appears only as the "Powered by" credit and is never linked.
 */
const SITE = "https://www.udestinyglobal.com";
const LINE = "https://lin.ee/iI4t8Bj";

export const BRAND = {
  name: "U Destiny",
  site: SITE,
  email: "info@udestinyglobal.com",
  line: LINE,
  /** LINE account that takes bookings for services not yet on the site */
  serviceLine: "https://lin.ee/RZBTgBc",
  poweredBy: { name: "WoBazi", logo: "wobazi-logo.png" },
  socials: [
    { id: "facebook", name: "Facebook", href: "https://www.facebook.com/UdestinyAi" },
    { id: "instagram", name: "Instagram", href: "https://www.instagram.com/udestinyai/" },
    { id: "line", name: "LINE", href: LINE },
    { id: "whatsapp", name: "WhatsApp", href: "https://chat.whatsapp.com/CqiLt1JMmPA98qyM1nzE29" },
    { id: "telegram", name: "Telegram", href: "https://t.me/+OxWWwoXC_8AwZjk1" },
    { id: "tiktok", name: "TikTok", href: "https://www.tiktok.com/@udestinyai" },
    { id: "youtube", name: "YouTube", href: "https://www.youtube.com/@UDestiny" },
  ],
} as const;

export type SocialId = (typeof BRAND.socials)[number]["id"];

/** WoBazi features offered under the U Destiny name, in the order the hero lists them. */
export const FEATURES = ["pillars", "elements", "luck"] as const;
export type FeatureId = (typeof FEATURES)[number];
