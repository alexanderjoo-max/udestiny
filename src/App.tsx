import { useEffect, useState, type MouseEvent } from "react";
import Aura from "./components/Aura";
import { Icon, Logo, PoweredBy, SocialGlyph } from "./components/Icons";
import Phone from "./components/Phone";
import Shop, { ShopTeaser } from "./components/Shop";
import { BRAND } from "./brand";
import { shopCopy } from "./shop";
import {
  FEATURED,
  LANGS,
  PARTNERS,
  SERVICE_GROUPS,
  copy,
  freeQuestionUrl,
  loginUrl,
  onLine,
  serviceUrl,
  type Lang,
} from "./i18n";

const BASE = import.meta.env.BASE_URL;
const SECTIONS = ["about", "services", "shop", "partners", "contact"] as const;
type Section = (typeof SECTIONS)[number];

/** Each language has two real pages: home and shop/. */
const PATH = window.location.pathname.slice(BASE.length).split("/");
const isShop = PATH[1] === "shop";

/** /en/ and /th/ are real pages. The bare root follows the saved or browser language. */
function readLang(): Lang {
  const segment = window.location.pathname.slice(BASE.length).split("/")[0];
  if (segment === "en" || segment === "th") return segment;
  const saved = localStorage.getItem("ud-lang");
  if (saved === "en" || saved === "th") return saved;
  return navigator.language.toLowerCase().startsWith("th") ? "th" : "en";
}

function useActiveSection() {
  const [active, setActive] = useState<Section | null>(null);
  useEffect(() => {
    if (isShop) return setActive("shop");
    const update = () => {
      const line = window.innerHeight * 0.4;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const passed = SECTIONS.filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= line;
      });
      setActive(atEnd ? "contact" : (passed[passed.length - 1] ?? null));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = isShop ? shopCopy[lang].pageTitle : t.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", isShop ? shopCopy[lang].description : t.description);
  }, [lang, t]);

  useEffect(() => {
    const onPop = () => setLang(readLang());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const switchLang = (e: MouseEvent, next: Lang) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    localStorage.setItem("ud-lang", next);
    window.history.replaceState(null, "", `${BASE}${next}/${isShop ? "shop/" : ""}${window.location.hash}`);
    setLang(next);
  };

  const home = `${BASE}${lang}/`;
  const shop = `${home}shop/`;
  const linkTo = (id: Section) => (id === "shop" ? shop : isShop ? `${home}#${id}` : `#${id}`);

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <div className="backdrop">
        <Aura variant="page" animate />
      </div>

      <header className={`nav ${menuOpen ? "open" : ""}`}>
        <a className="nav-home" href={isShop ? home : "#top"} aria-label={BRAND.name} onClick={() => setMenuOpen(false)}>
          <Logo />
        </a>
        <nav className="nav-links" id="menu" aria-label={t.nav.menu}>
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={linkTo(id)}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav[id]}
            </a>
          ))}
          <a className="nav-login" href={loginUrl(lang)}>
            {t.nav.login}
          </a>
        </nav>
        <div className="lang" role="group" aria-label={t.nav.language}>
          {LANGS.map((l) => (
            <a
              key={l.id}
              href={`${BASE}${l.id}/${isShop ? "shop/" : ""}`}
              hrefLang={l.id}
              lang={l.id}
              aria-label={l.name}
              aria-current={lang === l.id ? "true" : undefined}
              onClick={(e) => switchLang(e, l.id)}
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          className="nav-toggle"
          type="button"
          aria-label={t.nav.menu}
          aria-controls="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
        </button>
      </header>

      <main id="main">
        {isShop ? <Shop lang={lang} /> : <Home lang={lang} shop={shop} />}

        <section className="contact wrap" id="contact">
          <div className="contact-card tint-gold">
            <Aura variant="gold" />
            <div>
              <h2>{t.contact.title}</h2>
              <div className="rule" />
              <p className="lead">{t.contact.lead}</p>
            </div>
            <div className="contact-ways">
              <a className="btn" href={BRAND.line}>
                <SocialGlyph id="line" />
                {t.contact.line}
              </a>
              <a className="mail" href={`mailto:${BRAND.email}`}>
                <span className="caps">{t.contact.email}</span>
                <span>{BRAND.email}</span>
              </a>
              <ul className="socials">
                {BRAND.socials.map((s) => (
                  <li key={s.id}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>
                      <SocialGlyph id={s.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-brand">
          <Logo />
          <PoweredBy />
        </div>
        <p className="note">{t.footer.note}</p>
        <p className="legal">{t.footer.copy}</p>
      </footer>
    </>
  );
}

function Home({ lang, shop }: { lang: Lang; shop: string }) {
  const t = copy[lang];
  return (
    <>
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <h1 lang="en">
            {t.hero.title[0]}
            <br />
            {t.hero.title[1]}
          </h1>
          <div className="rule" />
          <p className="lead">{t.hero.lead}</p>
        </div>

        <article className="portrait">
          <Aura variant="portrait" animate />
          <Phone t={t.phone} />
          <div className="portrait-info">
            <p className="flanked">{t.oneOff.kicker}</p>
            <h2>{t.oneOff.title}</h2>
            <dl className="facts">
              {FEATURED.map(({ group, id }) => (
                <div key={id}>
                  <dt>{t.services.groups[group]}</dt>
                  <dd>
                    <a href={serviceUrl(id, lang)}>{t.services.items[id].title}</a>
                  </dd>
                </div>
              ))}
            </dl>
            <a className="btn" href="#services">
              {t.oneOff.cta}
            </a>
            <PoweredBy />
          </div>
        </article>

        <div className="rings">
          <RingCard aura="indigo" icon="companion" {...t.companion} />
          <RingCard aura="rose" icon="energy" {...t.energy} />
        </div>
      </section>

      <section className="about wrap" id="about">
        <p className="statement">{t.about.statement}</p>
        <p className="flanked">{t.about.tagline}</p>
      </section>

      <section className="services wrap" id="services">
        <h2>{t.services.title}</h2>
        <div className="rule" />
        <p className="lead">{t.services.lead}</p>
        <div className="panels">
          {SERVICE_GROUPS.map((group) => (
            <section className={`panel tint-${group.aura}`} key={group.id}>
              <Aura variant={group.aura} />
              <h3>{t.services.groups[group.id]}</h3>
              <ul>
                {group.items.map((id) => (
                  <li key={id}>
                    <a href={serviceUrl(id, lang)}>
                      <span className="ring ring-sm">
                        <Icon id={id} />
                      </span>
                      <span className="svc">
                        <span className="svc-title">{t.services.items[id].title}</span>
                        <span className="svc-body">{t.services.items[id].body}</span>
                      </span>
                      {onLine(id) ? (
                        <span className="svc-line">{t.services.line}</span>
                      ) : (
                        <svg className="svc-arrow" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="m9 5 7 7-7 7" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="free tint-indigo">
          <Aura variant="indigo" />
          <div>
            <h3>{t.free.title}</h3>
            <p>{t.free.body}</p>
          </div>
          <a className="btn" href={freeQuestionUrl(lang)}>
            {t.free.cta}
          </a>
        </div>
      </section>

      <ShopTeaser lang={lang} href={shop} />

      <section className="partners" id="partners">
        <h2 className="wrap">{t.partners}</h2>
        <div className="ticker">
          {[false, true].map((copyOf) => (
            <ul key={String(copyOf)} aria-hidden={copyOf || undefined}>
              {PARTNERS.map((p) => (
                <li key={p.file}>
                  <img src={`${BASE}partners/${p.file}.jpg`} alt={copyOf ? "" : p.name} width={320} height={79} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>
    </>
  );
}

function RingCard({
  aura,
  icon,
  title,
  body,
}: {
  aura: "indigo" | "rose";
  icon: "companion" | "energy";
  title: string;
  body: string;
}) {
  return (
    <article className={`ring-card tint-${aura}`}>
      <Aura variant={aura} />
      <span className="ring">
        <Icon id={icon} />
      </span>
      <div>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </article>
  );
}
