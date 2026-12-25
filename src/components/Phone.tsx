import type { Copy } from "../i18n";
import { Logo } from "./Icons";

type Element = "wood" | "fire" | "earth" | "metal" | "water";

/** Sample chart for noon on 1 January 2000. Not a real person's reading. */
const PILLARS: { key: "year" | "month" | "day" | "hour"; stem: [string, Element]; branch: [string, Element]; animal: "rabbit" | "rat" | "horse" }[] = [
  { key: "year", stem: ["己", "earth"], branch: ["卯", "wood"], animal: "rabbit" },
  { key: "month", stem: ["丙", "fire"], branch: ["子", "water"], animal: "rat" },
  { key: "day", stem: ["戊", "earth"], branch: ["午", "fire"], animal: "horse" },
  { key: "hour", stem: ["戊", "earth"], branch: ["午", "fire"], animal: "horse" },
];
const ELEMENTS: Element[] = ["wood", "fire", "earth", "metal", "water"];

const count = (el: Element) => PILLARS.flatMap((p) => [p.stem[1], p.branch[1]]).filter((e) => e === el).length;
const point = (i: number, radius: number) => {
  const angle = ((i * 72 - 90) * Math.PI) / 180;
  return [100 + radius * Math.cos(angle), 74 + radius * Math.sin(angle)] as const;
};
const pentagon = (radius: (i: number) => number) => ELEMENTS.map((_, i) => point(i, radius(i)).join(",")).join(" ");

export default function Phone({ t }: { t: Copy["phone"] }) {
  const max = Math.max(...ELEMENTS.map(count));
  return (
    <div className="phone" role="img" aria-label={t.alt}>
      <div className="phone-screen" aria-hidden="true">
        <span className="phone-island" />
        <div className="phone-bar">
          <Logo />
          <span className="phone-menu" />
        </div>
        <div className="phone-tabs">
          {t.tabs.map((tab) => (
            <span key={tab}>{tab}</span>
          ))}
        </div>

        <p className="phone-h">{t.pillars}</p>
        <div className="phone-pillars">
          {PILLARS.map((p) => (
            <div key={p.key}>
              <span>{t[p.key]}</span>
              <b className={`el-${p.stem[1]}`}>{p.stem[0]}</b>
              <b className={`el-${p.branch[1]}`}>{p.branch[0]}</b>
              <span>{t.animals[p.animal]}</span>
            </div>
          ))}
        </div>

        <div className="phone-master">
          <b>戊</b>
          <div>
            <span>{t.dayMaster}</span>
            <strong>{t.dayMasterValue}</strong>
          </div>
        </div>

        <p className="phone-h">{t.balance}</p>
        <svg className="phone-radar" viewBox="0 0 200 142">
          {[56, 37, 18].map((r) => (
            <polygon key={r} points={pentagon(() => r)} />
          ))}
          <polygon className="shape" points={pentagon((i) => 6 + (50 * count(ELEMENTS[i])) / max)} />
          {ELEMENTS.map((el, i) => {
            const [x, y] = point(i, 64);
            return (
              <text
                key={el}
                className={`el-${el}`}
                x={x}
                y={y + (i === 0 ? 0 : i === 2 || i === 3 ? 8 : 3)}
                textAnchor={i === 0 ? "middle" : i < 3 ? "start" : "end"}
              >
                {t.elements[el]}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
