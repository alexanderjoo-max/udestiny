import type { Copy } from "../i18n";
import Aura from "./Aura";
import { Crescent } from "./Icons";

/** A lock screen wearing a Lucky Wallpaper, one of the one-off items U Destiny sells. */
export default function Phone({ t }: { t: Copy["phone"] }) {
  return (
    <div className="phone" role="img" aria-label={t.alt}>
      <div className="phone-screen" aria-hidden="true">
        <Aura variant="wallpaper" animate />
        <span className="phone-island" />
        <p className="phone-date">{t.date}</p>
        <p className="phone-time">9:41</p>
        <Crescent />
        <div className="phone-chip">
          <strong>{t.name}</strong>
          <span>{t.note}</span>
        </div>
        <span className="phone-home" />
      </div>
    </div>
  );
}
