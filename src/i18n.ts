import { BRAND, type FeatureId } from "./brand";

export type Lang = "en" | "th";

export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: "en", label: "EN", name: "English" },
  { id: "th", label: "ไทย", name: "ภาษาไทย" },
];

export const loginUrl = (lang: Lang) => `${BRAND.site}/${lang}/login`;
export const freeQuestionUrl = (lang: Lang) => `${BRAND.site}/${lang}/packages/free-1-question`;

export type ServiceId =
  | "face"
  | "secret"
  | "weekly"
  | "love"
  | "questions"
  | "quote"
  | "day"
  | "content"
  | "number"
  | "wallpaper"
  | "bazi"
  | "amulet";

/** `service` opens that service on the U Destiny app. Services without one are booked on LINE. */
const SERVICE_PARAM: Partial<Record<ServiceId, string>> = {
  face: "Face Reading",
  secret: "Secret Character",
  weekly: "Weekly Character",
  love: "Love Horoscope",
  questions: "Daily Mood",
  quote: "Daily Quote",
  number: "Lucky Number",
  wallpaper: "Lucky Wallpaper",
};

export const onLine = (id: ServiceId) => !SERVICE_PARAM[id];
export const serviceUrl = (id: ServiceId, lang: Lang) => {
  const param = SERVICE_PARAM[id];
  return param ? `${BRAND.site}/${lang}/packages?service=${encodeURIComponent(param)}` : BRAND.serviceLine;
};

export const SERVICE_GROUPS: { id: "know" | "guide" | "fortune"; aura: "indigo" | "gold" | "rose"; items: ServiceId[] }[] = [
  { id: "know", aura: "indigo", items: ["face", "secret", "weekly", "love"] },
  { id: "guide", aura: "gold", items: ["questions", "quote", "day", "content"] },
  { id: "fortune", aura: "rose", items: ["number", "wallpaper", "bazi", "amulet"] },
];

type Entry = { title: string; body: string };

export type Copy = {
  title: string;
  description: string;
  skip: string;
  nav: { about: string; services: string; partners: string; contact: string; login: string; menu: string; language: string };
  hero: { title: [string, string]; lead: string };
  companion: Entry;
  energy: Entry;
  chart: { title: string; features: Record<FeatureId, { label: string; value: string }>; cta: string };
  phone: {
    alt: string;
    tabs: [string, string, string];
    pillars: string;
    balance: string;
    year: string;
    month: string;
    day: string;
    hour: string;
    animals: Record<"rabbit" | "rat" | "horse", string>;
    dayMaster: string;
    dayMasterValue: string;
    elements: Record<"wood" | "fire" | "earth" | "metal" | "water", string>;
  };
  about: { statement: string; tagline: string };
  services: {
    title: string;
    groups: Record<"know" | "guide" | "fortune", string>;
    items: Record<ServiceId, Entry>;
    line: string;
  };
  free: Entry & { cta: string };
  partners: string;
  contact: { title: string; lead: string; line: string; email: string };
  footer: { note: string; copy: string };
};

export const copy: Record<Lang, Copy> = {
  en: {
    title: "U Destiny | Your daily guide to a better you",
    description:
      "An AI-powered self-understanding platform, guided by wisdom to help you understand yourself, feel empowered, and live with greater happiness.",
    skip: "Skip to content",
    nav: {
      about: "About",
      services: "Services",
      partners: "Partners",
      contact: "Contact",
      login: "Log in",
      menu: "Menu",
      language: "Language",
    },
    hero: {
      title: ["Decode Inner,", "Perform Outer"],
      lead: "Understand yourself from within so you can bring your full potential into the outside world.",
    },
    companion: {
      title: "The Companion",
      body: "A thoughtful companion by your side every day, offering guidance and staying with you through every moment.",
    },
    energy: {
      title: "Positive Energy",
      body: "Feel positive energy every day, living with more confidence, balance, and happiness.",
    },
    chart: {
      title: "Your BaZi chart",
      features: {
        pillars: { label: "Character", value: "Four Pillars" },
        elements: { label: "Balance", value: "Five Elements" },
        luck: { label: "Timing", value: "Luck Cycle" },
      },
      cta: "Try 1 question free",
    },
    phone: {
      alt: "U Destiny on a phone, showing a sample Four Pillars chart and its five-element balance",
      tabs: ["Your chart", "Luck cycle", "Today"],
      pillars: "Four Pillars",
      balance: "Five Elements",
      year: "Year",
      month: "Month",
      day: "Day",
      hour: "Hour",
      animals: { rabbit: "Rabbit", rat: "Rat", horse: "Horse" },
      dayMaster: "Day Master",
      dayMasterValue: "Yang Earth",
      elements: { wood: "Wood", fire: "Fire", earth: "Earth", metal: "Metal", water: "Water" },
    },
    about: {
      statement:
        "An AI-powered self-understanding platform, guided by wisdom to help you understand yourself, feel empowered, and live with greater happiness.",
      tagline: "Your daily guide to a better you",
    },
    services: {
      title: "Our services",
      groups: { know: "Know yourself", guide: "Guide your days", fortune: "Invite good fortune" },
      line: "On LINE",
      items: {
        face: { title: "Face Reading", body: "What your features say about money, work, and love." },
        secret: { title: "Secret Character", body: "The hidden character of the month, and the energy it asks you to use." },
        weekly: { title: "Weekly Character", body: "What you will meet this week, and who carries you through it." },
        love: { title: "Love Horoscope", body: "Monthly love fortune, with practices to keep love fresh." },
        questions: { title: "5 Fortune Questions", body: "A daily horoscope for career, finance, love, tips, and advice." },
        quote: { title: "Daily Quote", body: "A few words each day to keep you close to what matters." },
        day: { title: "Lucky Day", body: "The right day for a new job, business, car, or contract." },
        content: { title: "Mutelulu Content", body: "Articles for the spiritually curious." },
        number: { title: "Lucky Number", body: "Personal numbers for phones, plates, and LINE IDs." },
        wallpaper: { title: "Lucky Wallpaper", body: "Matched to your element for work, popularity, and fortune." },
        bazi: { title: "Bazi", body: "Feng shui advice for home, office, factory, and company." },
        amulet: { title: "Mutelulu Amulet", body: "Scented candles, stones, and lucky bracelets." },
      },
    },
    free: {
      title: "Try one question for free",
      body: "See what a U Destiny reading feels like before you choose a service.",
      cta: "Try it free",
    },
    partners: "Our partners",
    contact: {
      title: "Contact us",
      lead: "Send an email, chat on LINE, or find U Destiny on the channels you already use.",
      line: "Chat on LINE",
      email: "Email",
    },
    footer: {
      note: "BaZi-inspired reflection • Not a scientific measurement",
      copy: "Copyright by UDestiny. All rights reserved.",
    },
  },
  th: {
    title: "U Destiny | ไกด์ประจำวันสู่ตัวคุณที่ดีกว่า",
    description:
      "แพลตฟอร์มที่ใช้ AI และศาสตร์การเข้าใจตัวเองเป็นแนวทาง เพื่อให้คุณเข้าใจตัวเอง มีพลัง และมีความสุข",
    skip: "ข้ามไปยังเนื้อหา",
    nav: {
      about: "เกี่ยวกับเรา",
      services: "บริการ",
      partners: "พาร์ทเนอร์",
      contact: "ติดต่อเรา",
      login: "เข้าสู่ระบบ",
      menu: "เมนู",
      language: "ภาษา",
    },
    hero: {
      title: ["Decode Inner,", "Perform Outer"],
      lead: "เข้าใจตัวเองจากข้างใน เพื่อแสดงศักยภาพออกมาอย่างเต็มที่ในโลกภายนอก",
    },
    companion: {
      title: "เพื่อนคู่คิด",
      body: "อยู่กับคุณทุกวัน ให้คำแนะนำ เข้าใจคุณ และอยู่เคียงข้างในทุกช่วงเวลา",
    },
    energy: {
      title: "พลังบวก",
      body: "มีพลังบวกทุกวัน ใช้ชีวิตอย่างมั่นใจ สมดุล และมีความสุขมากขึ้น",
    },
    chart: {
      title: "ผังปาจื้อของคุณ",
      features: {
        pillars: { label: "ตัวตน", value: "สี่เสา" },
        elements: { label: "สมดุล", value: "ห้าธาตุ" },
        luck: { label: "จังหวะชีวิต", value: "วัยจร" },
      },
      cta: "ทดลองฟรี 1 คำถาม",
    },
    phone: {
      alt: "U Destiny บนโทรศัพท์ แสดงตัวอย่างผังสี่เสาและสมดุลห้าธาตุ",
      tabs: ["ผังของคุณ", "วัยจร", "วันนี้"],
      pillars: "สี่เสา",
      balance: "ห้าธาตุ",
      year: "ปี",
      month: "เดือน",
      day: "วัน",
      hour: "ยาม",
      animals: { rabbit: "เถาะ", rat: "ชวด", horse: "มะเมีย" },
      dayMaster: "ธาตุประจำตัว",
      dayMasterValue: "ดินหยาง",
      elements: { wood: "ไม้", fire: "ไฟ", earth: "ดิน", metal: "ทอง", water: "น้ำ" },
    },
    about: {
      statement:
        "แพลตฟอร์มที่ใช้ AI และศาสตร์การเข้าใจตัวเองเป็นแนวทาง เพื่อให้คุณเข้าใจตัวเอง มีพลัง และมีความสุข",
      tagline: "ไกด์ประจำวันสู่ตัวคุณที่ดีกว่า",
    },
    services: {
      title: "บริการของเรา",
      groups: { know: "รู้จักตัวเอง", guide: "นำทางทุกวัน", fortune: "เสริมสิริมงคล" },
      line: "ทาง LINE",
      items: {
        face: { title: "โหงวเฮ้ง", body: "ใบหน้าบอกวาสนา ทั้งการเงิน การงาน และความรัก" },
        secret: { title: "คาแรกเตอร์ที่ซ่อนในตัวคุณ", body: "พบตัวตนที่ซ่อนอยู่ และพลังบวกที่พร้อมผลักดันคุณ" },
        weekly: { title: "คาแรกเตอร์ประจำสัปดาห์", body: "ดวงรายสัปดาห์ คุณจะพบอะไรบ้างในสัปดาห์นี้" },
        love: { title: "ดวงความรัก", body: "ดวงความรักประจำเดือน พร้อมเคล็ดเสริมรัก" },
        questions: { title: "คำถามดวง 5 คำถาม", body: "ดวงประจำวัน ทั้งการงาน การเงิน ความรัก และเคล็ดเสริมดวง" },
        quote: { title: "คำพลังบวกประจำวัน", body: "คำแนะนำประจำวัน ให้คุณใกล้ชิดกับสิ่งที่สำคัญ" },
        day: { title: "ฤกษ์ดี", body: "วันเริ่มงานใหม่ เริ่มธุรกิจ ออกรถ หรือเซ็นสัญญา" },
        content: { title: "บทความสายมู", body: "เสริมเคล็ดลับปังสำหรับสายมู" },
        number: { title: "เลขมงคลประจำตัว", body: "เลขดีเฉพาะคุณ สำหรับเบอร์โทร ทะเบียนรถ และไอดีไลน์" },
        wallpaper: { title: "วอลเปเปอร์มงคล", body: "เสริมมงคลตามธาตุ ทั้งการงาน เมตตา และโชคลาภ" },
        bazi: { title: "เคล็ดลับฮวงจุ้ย", body: "คำแนะนำสำหรับบ้าน ออฟฟิศ โรงงาน และบริษัท" },
        amulet: { title: "สินค้าและบริการ", body: "เทียนหอม หิน และกำไลมงคล" },
      },
    },
    free: {
      title: "ทดลองฟรี 1 คำถาม",
      body: "ลองสัมผัสคำทำนายจาก U Destiny ก่อนเลือกบริการ",
      cta: "ทดลองฟรี",
    },
    partners: "พาร์ทเนอร์ของเรา",
    contact: {
      title: "ติดต่อเรา",
      lead: "ส่งอีเมล แชททาง LINE หรือติดตาม U Destiny ในช่องทางที่คุณใช้อยู่",
      line: "แชททาง LINE",
      email: "อีเมล",
    },
    footer: {
      note: "ภาพสะท้อนตัวตนตามแนวปาจื้อ • ไม่ใช่การวัดผลทางวิทยาศาสตร์",
      copy: "สงวนลิขสิทธิ์โดย UDestiny",
    },
  },
};

export const PARTNERS = [
  { name: "Vanapan", file: "vanapan" },
  { name: "Tops Care", file: "tops-care" },
  { name: "Smart Me for Success", file: "smart-me" },
  { name: "Tops Vita", file: "tops-vita" },
  { name: "Pet'n Me", file: "petnme" },
  { name: "Lukfook Jewellery", file: "lukfook" },
  { name: "AIS", file: "ais" },
  { name: "Spark", file: "spark" },
  { name: "Syncs", file: "syncs" },
  { name: "Mandala Essential Souls", file: "mandala" },
];
