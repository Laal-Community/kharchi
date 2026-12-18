import { BiCog, BiGridAlt, BiReceipt, BiWallet } from "react-icons/bi";
import { NavLink } from "react-router-dom";
import { getLang, setLang, t, type Lang, type MsgKey } from "../i18n";
import { toggleTheme, useTheme } from "../theme";

const LANGS: { id: Lang; label: string; full: string }[] = [
  { id: "fa", label: "فا", full: "فارسی" },
  { id: "ps", label: "پښ", full: "پښتو" },
];

const LINKS: { to: string; label: MsgKey; Icon: typeof BiGridAlt }[] = [
  { to: "/", label: "navDashboard", Icon: BiGridAlt },
  { to: "/budgets", label: "navBudgets", Icon: BiWallet },
  { to: "/expenses", label: "navExpenses", Icon: BiReceipt },
  { to: "/settings", label: "navSettings", Icon: BiCog },
];

const Links = ({ className }: { className: string }) => (
  <div className={className}>
    {LINKS.map(({ to, label, Icon }) => (
      <NavLink key={to} to={to} end={to === "/"} className="nav-link">
        <Icon size={20} aria-hidden="true" />
        <span>{t(label)}</span>
      </NavLink>
    ))}
  </div>
);

/** One capsule in the header: a sliding language switch and a sun that turns into a moon. */
const HeaderControl = () => {
  const lang = getLang();
  const theme = useTheme();
  const dark = theme === "dark";
  return (
    <div className="hdr-ctrl">
      <div className="lang-pill" role="group" aria-label={t("langAria")} data-lang={lang}>
        {LANGS.map((l) => (
          <button key={l.id} type="button" aria-pressed={lang === l.id} aria-label={l.full} title={l.full} onClick={() => setLang(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <span className="hdr-sep" aria-hidden="true" />
      <button
        type="button"
        className="theme-btn"
        onClick={toggleTheme}
        aria-pressed={dark}
        aria-label={dark ? t("themeLight") : t("themeDark")}
        title={dark ? t("themeLight") : t("themeDark")}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <mask id="moon-cut">
            <rect width="24" height="24" fill="#fff" />
            <circle className="cut" cx="17" cy="7" r="7" fill="#000" />
          </mask>
          <circle className="core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#moon-cut)" />
          <g className="rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
          </g>
        </svg>
      </button>
    </div>
  );
};

const Nav = ({ userName }: { userName: string | null }) => (
  <>
    <header className="topbar">
      <nav className="container topbar-inner" aria-label={t("appName")}>
        <NavLink to="/" aria-label={t("homeAria")} className="brand">
          <img src="/logo-mark.svg" alt="" height={32} width={32} />
          <span>{t("appName")}</span>
        </NavLink>
        {userName && <Links className="nav-links" />}
        <HeaderControl />
      </nav>
    </header>
    {userName && <Links className="tabbar" />}
  </>
);
export default Nav;
