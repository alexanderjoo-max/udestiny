import type { Lang } from "./i18n";

export type ItemId =
  | "couple-report"
  | "ex-autopsy"
  | "opening-date"
  | "cofounder-report"
  | "power-days"
  | "wedding-date"
  | "car-pickup-date"
  | "phone-number"
  | "house-number"
  | "licence-plate"
  | "annual-forecast"
  | "ten-year-map"
  | "ten-questions"
  | "aura-pass";
export type AisleId = "love" | "work" | "dates" | "numbers" | "picture";
type Need = "birth" | "partner" | "window" | "phone" | "house" | "plate" | "year" | "photo";

/** Prices are in baht, charged once. */
export const ITEMS: Record<ItemId, { price: number; needs: Need[]; pdf?: true }> = {
  "couple-report": { price: 490, needs: ["birth", "partner"], pdf: true },
  "ex-autopsy": { price: 390, needs: ["birth", "partner"], pdf: true },
  "opening-date": { price: 790, needs: ["birth", "window"], pdf: true },
  "cofounder-report": { price: 690, needs: ["birth", "partner"], pdf: true },
  "power-days": { price: 999, needs: ["birth"] },
  "wedding-date": { price: 990, needs: ["birth", "partner", "window"], pdf: true },
  "car-pickup-date": { price: 390, needs: ["birth", "window"], pdf: true },
  "phone-number": { price: 199, needs: ["birth", "phone"], pdf: true },
  "house-number": { price: 199, needs: ["birth", "house"], pdf: true },
  "licence-plate": { price: 299, needs: ["birth", "plate"], pdf: true },
  "annual-forecast": { price: 590, needs: ["birth", "year"], pdf: true },
  "ten-year-map": { price: 990, needs: ["birth"], pdf: true },
  "ten-questions": { price: 149, needs: ["birth"] },
  "aura-pass": { price: 99, needs: ["birth", "photo"] },
};

export const AISLES: { id: AisleId; aura: "indigo" | "rose" | "gold"; items: ItemId[] }[] = [
  { id: "love", aura: "rose", items: ["couple-report", "ex-autopsy"] },
  { id: "work", aura: "gold", items: ["opening-date", "cofounder-report"] },
  { id: "dates", aura: "indigo", items: ["wedding-date", "car-pickup-date", "power-days"] },
  { id: "numbers", aura: "gold", items: ["phone-number", "house-number", "licence-plate"] },
  { id: "picture", aura: "indigo", items: ["annual-forecast", "ten-year-map", "ten-questions", "aura-pass"] },
];

export const isItem = (id: string): id is ItemId => id in ITEMS;
export const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;
export const lowest = (ids: ItemId[]) => Math.min(...ids.map((id) => ITEMS[id].price));

type ShopCopy = {
  pageTitle: string;
  description: string;
  title: string;
  lead: string;
  open: string;
  from: string;
  forTwo: string;
  pdf: string;
  details: string;
  includes: string;
  ready: string;
  once: string;
  order: string;
  orderNote: string;
  close: string;
  aisles: Record<AisleId, string>;
  needs: Record<Need, string>;
  items: Record<ItemId, { title: string; body: string; includes: string[] }>;
};

export const shopCopy: Record<Lang, ShopCopy> = {
  en: {
    pageTitle: "Shop | U Destiny",
    description: "One-off readings from U Destiny: wedding dates, lucky numbers, couple reports, and your year ahead. One payment, no subscription.",
    title: "One question, one reading",
    lead: "A wedding date, a lucky number, your year ahead. Each reading is made from your own birth chart and paid for once.",
    open: "Open the shop",
    from: "from",
    forTwo: "For two people",
    pdf: "PDF to keep",
    details: "Details",
    includes: "What you get",
    ready: "Have this ready",
    once: "One payment, no subscription",
    order: "Order on LINE",
    orderNote: "Send us the name of the reading and we will take it from there.",
    close: "Close",
    aisles: { love: "Love", work: "Work and money", dates: "Dates", numbers: "Numbers", picture: "The big picture" },
    needs: {
      birth: "Your birth date, and the time if you know it",
      partner: "The other person's birth date, and the time if they know it",
      window: "The dates you want to choose between",
      phone: "The phone number",
      house: "The house or unit number",
      plate: "The licence plate",
      year: "The year you want to read",
      photo: "One photo of you",
    },
    items: {
      "couple-report": {
        title: "Couple report",
        body: "A full reading of the two of you: rhythm, money, conflict, and the year ahead.",
        includes: [
          "Eight sections written for your two charts",
          "How you each handle money, conflict, and making up",
          "The next twelve months for the two of you, month by month",
        ],
      },
      "ex-autopsy": {
        title: "Ex autopsy",
        body: "What drew you together, what wore it down, and the pattern to watch for.",
        includes: [
          "A plain reading of both charts side by side",
          "Where the pull came from and where the friction was built in",
          "What to look for next time",
        ],
      },
      "opening-date": {
        title: "Business opening date",
        body: "Choose the day to open, launch, or sign, with the hours to do it.",
        includes: [
          "The five best opening dates in a window of up to six months",
          "The best hours for the opening itself",
          "Why each date works for your chart, and which dates to avoid",
        ],
      },
      "cofounder-report": {
        title: "Co-founder report",
        body: "Who should own what, where you will disagree, and how to decide.",
        includes: [
          "Roles that fit each chart, and the gap neither of you covers",
          "How each of you treats risk, money, and deadlines",
          "Timing for the next twelve months: when to push and when to hold",
        ],
      },
      "power-days": {
        title: "Power Days calendar",
        body: "A full year of your best days, in Google, Apple, or Outlook Calendar.",
        includes: [
          "Every Power Day, Good day, and Avoid day for 12 months, scored for your chart",
          "The reasons for every date",
          "Reminders the morning of, or the evening before",
          "Your choice of 12 months: from today, a calendar year, or a Chinese year",
        ],
      },
      "wedding-date": {
        title: "Wedding date",
        body: "The best wedding dates for both of your charts, not just one.",
        includes: [
          "The five best dates in a window of up to a year, scored for both of you",
          "Any date that clashes with either of you is ruled out",
          "The best hours for the ceremony, and the reasons behind each date",
        ],
      },
      "car-pickup-date": {
        title: "Car pickup date",
        body: "The best days to collect your new car, picked for your chart.",
        includes: [
          "The five best dates in the window you choose",
          "The best hours on each date, and the reasons",
          "The dates in your window to avoid",
        ],
      },
      "phone-number": {
        title: "Phone number check",
        body: "See whether your number works with your chart, digit by digit.",
        includes: [
          "A score for the number against your chart's helpful elements",
          "Which digits help, which work against you, and why",
          "Good alternatives: the best last-four-digit endings, each with its score",
        ],
      },
      "house-number": {
        title: "House number check",
        body: "Find out how your address number sits with your chart.",
        includes: [
          "A score for the house or unit number against your chart",
          "The element each digit brings into the home",
          "Simple ways to balance a number that works against you",
          "Good house and unit numbers for the next time you choose a home",
        ],
      },
      "licence-plate": {
        title: "Licence plate check",
        body: "Check a plate against your chart before you choose it.",
        includes: [
          "A score for the plate's digits against your chart",
          "Digit-by-digit reasons, with the pairs that matter most",
          "Good four-digit plate numbers for your chart, each with its score",
        ],
      },
      "annual-forecast": {
        title: "Annual forecast",
        body: "Your year, month by month: where to push, where to wait.",
        includes: [
          "What the year means for your chart",
          "All twelve months, each with its focus and its caution",
          "The strongest and the hardest months, named",
        ],
      },
      "ten-year-map": {
        title: "Ten-year map",
        body: "The next ten years laid out, with your luck cycle and each year in it.",
        includes: [
          "Your current 10-year luck cycle and the next one, explained",
          "Each of the next ten years scored against your chart",
          "The years to build, the years to move, the years to rest",
        ],
      },
      "ten-questions": {
        title: "10 questions",
        body: "Ten questions about anything on your mind, used whenever you like.",
        includes: ["Ten answers, each read from your own chart", "They never expire"],
      },
      "aura-pass": {
        title: "Aura Pass",
        body: "A fresh aura reading every two hours for 30 days, with a new card to share each time.",
        includes: [
          "Up to 12 readings a day for 30 days",
          "Your seven chakra scores, aura colours, and today's glow",
          "A story-size aura card for every reading, with or without your photo",
          "Your aura history, to watch how it shifts",
        ],
      },
    },
  },
  th: {
    pageTitle: "ร้านค้า | U Destiny",
    description: "คำทำนายแบบรายครั้งจาก U Destiny ทั้งฤกษ์แต่งงาน เลขมงคล รายงานคู่รัก และดวงประจำปี จ่ายครั้งเดียว ไม่ต้องสมัครสมาชิก",
    title: "หนึ่งคำถาม หนึ่งคำทำนาย",
    lead: "ฤกษ์แต่งงาน เลขมงคล ดวงปีหน้า ทุกคำทำนายจัดทำจากดวงของคุณ และจ่ายเพียงครั้งเดียว",
    open: "เข้าสู่ร้านค้า",
    from: "เริ่มต้น",
    forTwo: "สำหรับสองคน",
    pdf: "ไฟล์ PDF เก็บไว้ได้",
    details: "รายละเอียด",
    includes: "สิ่งที่คุณจะได้รับ",
    ready: "ข้อมูลที่ต้องเตรียม",
    once: "จ่ายครั้งเดียว ไม่ต้องสมัครสมาชิก",
    order: "สั่งซื้อทาง LINE",
    orderNote: "ส่งชื่อคำทำนายที่ต้องการมาให้เรา แล้วเราจะดูแลขั้นตอนต่อไป",
    close: "ปิด",
    aisles: { love: "ความรัก", work: "งานและการเงิน", dates: "ฤกษ์วัน", numbers: "ตัวเลข", picture: "ภาพรวมชีวิต" },
    needs: {
      birth: "วันเกิดของคุณ และเวลาเกิดหากทราบ",
      partner: "วันเกิดของอีกคน และเวลาเกิดหากทราบ",
      window: "ช่วงวันที่ที่คุณต้องการเลือก",
      phone: "เบอร์โทรศัพท์",
      house: "เลขที่บ้านหรือเลขห้อง",
      plate: "ทะเบียนรถ",
      year: "ปีที่ต้องการดูดวง",
      photo: "รูปถ่ายของคุณหนึ่งรูป",
    },
    items: {
      "couple-report": {
        title: "รายงานคู่รัก",
        body: "การอ่านดวงคู่แบบเต็ม จังหวะชีวิต การเงิน ความขัดแย้ง และปีข้างหน้า",
        includes: [
          "แปดหัวข้อที่เขียนจากดวงของคุณทั้งสอง",
          "แต่ละคนรับมือกับเงิน ความขัดแย้ง และการคืนดีอย่างไร",
          "สิบสองเดือนข้างหน้าของคุณทั้งคู่ เดือนต่อเดือน",
        ],
      },
      "ex-autopsy": {
        title: "ถอดรหัสรักเก่า",
        body: "อะไรดึงดูดกัน อะไรทำให้สึกหรอ และรูปแบบที่ควรระวังครั้งต่อไป",
        includes: [
          "การอ่านดวงทั้งสองคนเคียงกันแบบตรงไปตรงมา",
          "อะไรดึงดูดกัน และเรื่องอะไรที่มักขัดกัน",
          "ครั้งหน้าควรมองหาอะไร",
        ],
      },
      "opening-date": {
        title: "ฤกษ์เปิดกิจการ",
        body: "เลือกวันเปิดร้าน เปิดตัว หรือเซ็นสัญญา พร้อมฤกษ์เวลา",
        includes: [
          "ห้าวันที่ดีที่สุดสำหรับเปิดกิจการ ในช่วงเวลาไม่เกินหกเดือน",
          "ช่วงเวลาที่ดีที่สุดสำหรับพิธีเปิด",
          "เหตุผลที่แต่ละวันเข้ากับดวงคุณ และวันที่ควรเลี่ยง",
        ],
      },
      "cofounder-report": {
        title: "รายงานหุ้นส่วนธุรกิจ",
        body: "ใครควรดูแลอะไร จะเห็นต่างกันตรงไหน และควรตัดสินใจอย่างไร",
        includes: [
          "บทบาทที่เหมาะกับดวงแต่ละคน และช่องว่างที่ไม่มีใครดูแล",
          "แต่ละคนมองความเสี่ยง เงิน และกำหนดเวลาอย่างไร",
          "จังหวะสิบสองเดือนข้างหน้า ช่วงไหนควรเร่ง ช่วงไหนควรรอ",
        ],
      },
      "power-days": {
        title: "ปฏิทินวันมงคล",
        body: "วันมงคลครบหนึ่งปี ดูได้ในปฏิทิน Google, Apple หรือ Outlook",
        includes: [
          "วันมงคล วันดี และวันที่ควรเลี่ยงครบ 12 เดือน คำนวณจากดวงของคุณ",
          "เหตุผลของทุกวัน",
          "แจ้งเตือนในเช้าวันนั้น หรือเย็นวันก่อนหน้า",
          "เลือกช่วง 12 เดือนได้เอง เริ่มจากวันนี้ ตามปีปฏิทิน หรือตามปีจีน",
        ],
      },
      "wedding-date": {
        title: "ฤกษ์แต่งงาน",
        body: "ฤกษ์แต่งงานที่ดีที่สุดสำหรับดวงของคุณทั้งคู่",
        includes: [
          "ห้าวันที่ดีที่สุดในช่วงเวลาไม่เกินหนึ่งปี คำนวณจากดวงทั้งสองคน",
          "วันใดที่ชงกับคนใดคนหนึ่งจะถูกตัดออก",
          "ฤกษ์เวลาสำหรับพิธี และเหตุผลของแต่ละวัน",
        ],
      },
      "car-pickup-date": {
        title: "ฤกษ์ออกรถ",
        body: "วันที่ดีที่สุดสำหรับออกรถใหม่ เลือกจากดวงของคุณ",
        includes: [
          "ห้าวันที่ดีที่สุดในช่วงเวลาที่คุณเลือก",
          "ช่วงเวลาที่ดีที่สุดของแต่ละวัน พร้อมเหตุผล",
          "วันที่ควรเลี่ยงในช่วงเวลานั้น",
        ],
      },
      "phone-number": {
        title: "วิเคราะห์เบอร์โทรศัพท์",
        body: "ดูว่าเบอร์ของคุณเข้ากับดวงหรือไม่ ที\u2060ละหลัก",
        includes: [
          "คะแนนของเบอร์เทียบกับธาตุที่ส่งเสริมดวงคุณ",
          "หลักไหนช่วย หลักไหนขัด และเพราะอะไร",
          "เลขท้ายสี่หลักที่ดีที่สุดสำหรับดวงของคุณ พร้อมคะแนน",
        ],
      },
      "house-number": {
        title: "วิเคราะห์เลขที่บ้าน",
        body: "ดูว่าเลขที่บ้านของคุณเข้ากับดวงแค่ไหน",
        includes: [
          "คะแนนของเลขที่บ้านหรือเลขห้องเทียบกับดวงคุณ",
          "ธาตุที่แต่ละหลักนำเข้ามาในบ้าน",
          "วิธีง่าย ๆ ในการปรับสมดุลหากเลขไม่ส่งเสริม",
          "บ้านเลขที่และเลขห้องที่ดี สำหรับครั้งต่อไปที่เลือกบ้าน",
        ],
      },
      "licence-plate": {
        title: "วิเคราะห์ทะเบียนรถ",
        body: "เช็กทะเบียนกับดวงของคุณก่อนตัดสินใจเลือก",
        includes: [
          "คะแนนของตัวเลขทะเบียนเทียบกับดวงคุณ",
          "เหตุผลทีละหลัก พร้อมคู่เลขที่สำคัญที่สุด",
          "เลขทะเบียนสี่หลักที่ดีสำหรับดวงของคุณ พร้อมคะแนน",
        ],
      },
      "annual-forecast": {
        title: "ดวงประจำปี",
        body: "ปีของคุณ เดือนต่อเดือน ช่วงไหนควรรุก ช่วงไหนควรรอ",
        includes: [
          "ปีนั้นมีความหมายต่อดวงของคุณอย่างไร",
          "ครบสิบสองเดือน แต่ละเดือนมีจุดเน้นและข้อควรระวัง",
          "ระบุเดือนที่แข็งแรงที่สุดและเดือนที่ต้องระวังที่สุด",
        ],
      },
      "ten-year-map": {
        title: "แผนที่ชีวิตสิบปี",
        body: "สิบปีข้างหน้าแบบเห็นภาพรวม ทั้งวัยจรและแต่ละปี",
        includes: [
          "คำอธิบายวัยจรสิบปีปัจจุบันและช่วงถัดไป",
          "คะแนนของแต่ละปีในสิบปีข้างหน้าเทียบกับดวงคุณ",
          "ปีไหนควรสร้าง ปีไหนควรเปลี่ยน ปีไหนควรพัก",
        ],
      },
      "ten-questions": {
        title: "ถามดวง 10 ข้อ",
        body: "ถามได้สิบข้อในเรื่องที่คุณอยากรู้ ใช้เมื่อไหร่ก็ได้",
        includes: ["สิบคำตอบ อ่านจากดวงของคุณเอง", "ไม่มีวันหมดอายุ"],
      },
      "aura-pass": {
        title: "ออร่าพาส",
        body: "อ่านออร่าใหม่ได้ทุกสองชั่วโมงตลอด 30 วัน พร้อมการ์ดใหม่ไว้แชร์ทุกครั้ง",
        includes: [
          "อ่านออร่าได้สูงสุดวันละ 12 ครั้ง ตลอด 30 วัน",
          "คะแนนจักระทั้งเจ็ด สีออร่า และประกายของวันนี้",
          "การ์ดออร่าขนาดสตอรี่ทุกครั้ง เลือกใส่รูปของคุณหรือไม่ก็ได้",
          "ประวัติออร่า เพื่อดูว่าเปลี่ยนไปอย่างไร",
        ],
      },
    },
  },
};
