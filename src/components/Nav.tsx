import { BiCog, BiGridAlt, BiReceipt, BiWallet } from "react-icons/bi";
import { NavLink } from "react-router-dom";
import { getLang, setLang, t, type Lang, type MsgKey } from "../i18n";

const LANGS: { id: Lang; label: string }[] = [
  { id: "fa", label: "فارسی" },
  { id: "ps", label: "پښتو" },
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

export const LangSwitch = () => {
  const lang = getLang();
  return (
    <div className="seg" role="group" aria-label={t("langAria")}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
          {l.label}
        </button>
      ))}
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
        {/* Before sign-up the language switch sits in the header; after, it lives in Settings. */}
        {!userName && <LangSwitch />}
      </nav>
    </header>
    {userName && <Links className="tabbar" />}
  </>
);
export default Nav;
