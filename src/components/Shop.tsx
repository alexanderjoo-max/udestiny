import { useEffect, useRef, useState } from "react";
import { BRAND } from "../brand";
import type { Lang } from "../i18n";
import { AISLES, ITEMS, baht, isItem, lowest, shopCopy, type ItemId } from "../shop";
import Aura from "./Aura";
import { Icon, SocialGlyph } from "./Icons";

/** Home page introduction to the shop. */
export function ShopTeaser({ lang, href }: { lang: Lang; href: string }) {
  const t = shopCopy[lang];
  return (
    <section className="teaser wrap" id="shop">
      <div>
        <h2>{t.title}</h2>
        <div className="rule" />
        <p className="lead">{t.lead}</p>
        <a className="btn" href={href}>
          {t.open}
        </a>
      </div>
      <ul className="teaser-list">
        {AISLES.map((aisle) => (
          <li key={aisle.id}>
            <a href={`${href}#${aisle.id}`}>
              <span>{t.aisles[aisle.id]}</span>
              <span>
                <small>{t.from}</small> {baht(lowest(aisle.items))}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The open item lives in the URL hash, so every reading has a link that can be shared. */
function useOpenItem() {
  const read = () => {
    const id = window.location.hash.slice(1);
    return isItem(id) ? id : null;
  };
  const [open, setOpen] = useState<ItemId | null>(read);
  useEffect(() => {
    const sync = () => setOpen(read());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const close = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setOpen(null);
  };
  return [open, close] as const;
}

export default function Shop({ lang }: { lang: Lang }) {
  const t = shopCopy[lang];
  const [open, close] = useOpenItem();

  // Aisles render after load, so a link straight to one has to be followed by hand.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (AISLES.some((a) => a.id === id)) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="shop wrap" id="top">
      <header className="shop-head">
        <h1>{t.title}</h1>
        <div className="rule" />
        <p className="lead">{t.lead}</p>
        <nav className="chips" aria-label={t.title}>
          {AISLES.map((a) => (
            <a key={a.id} href={`#${a.id}`}>
              {t.aisles[a.id]}
            </a>
          ))}
        </nav>
      </header>

      {AISLES.map((aisle) => (
        <section className="aisle" id={aisle.id} key={aisle.id}>
          <h2>{t.aisles[aisle.id]}</h2>
          <ul className={`goods goods-${aisle.items.length}`}>
            {aisle.items.map((id) => (
              <li key={id}>
                <a className={`good tint-${aisle.aura}`} href={`#${id}`}>
                  <Aura variant={aisle.aura} />
                  <span className="good-top">
                    <span className="ring">
                      <Icon id={id} />
                    </span>
                    <span className="price">{baht(ITEMS[id].price)}</span>
                  </span>
                  <h3>{t.items[id].title}</h3>
                  <p>{t.items[id].body}</p>
                  <span className="good-foot">
                    <Tags id={id} lang={lang} />
                    <span className="good-more">
                      {t.details}
                      <svg className="svc-arrow" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m9 5 7 7-7 7" />
                      </svg>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {open && <Detail key={open} id={open} lang={lang} onClose={close} />}
    </div>
  );
}

function Tags({ id, lang }: { id: ItemId; lang: Lang }) {
  const t = shopCopy[lang];
  return (
    <span className="tags">
      {ITEMS[id].needs.includes("partner") && <span>{t.forTwo}</span>}
      {ITEMS[id].pdf && <span>{t.pdf}</span>}
    </span>
  );
}

function Detail({ id, lang, onClose }: { id: ItemId; lang: Lang; onClose: () => void }) {
  const t = shopCopy[lang];
  const item = t.items[id];
  const aura = AISLES.find((a) => a.items.includes(id))!.aura;
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    document.documentElement.classList.add("locked");
    return () => document.documentElement.classList.remove("locked");
  }, []);

  return (
    <dialog
      ref={ref}
      className={`detail tint-${aura}`}
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="detail-body">
        <Aura variant={aura} />
        <button className="detail-close" type="button" aria-label={t.close} onClick={() => ref.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <span className="ring">
          <Icon id={id} />
        </span>
        <h2 id="detail-title">{item.title}</h2>
        <p className="lead">{item.body}</p>
        <Tags id={id} lang={lang} />

        <div className="detail-lists">
          <div>
            <h3>{t.includes}</h3>
            <ul>
              {item.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t.ready}</h3>
            <ul>
              {ITEMS[id].needs.map((need) => (
                <li key={need}>{t.needs[need]}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="detail-buy">
          <div>
            <span className="price">{baht(ITEMS[id].price)}</span>
            <span className="once">{t.once}</span>
          </div>
          <a className="btn" href={BRAND.serviceLine} target="_blank" rel="noopener noreferrer">
            <SocialGlyph id="line" />
            {t.order}
          </a>
        </div>
        <p className="order-note">{t.orderNote}</p>
      </div>
    </dialog>
  );
}
