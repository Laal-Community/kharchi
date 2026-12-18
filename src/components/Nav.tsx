import { BiBarChartAlt2, BiGridAlt, BiReceipt, BiTrash, BiWallet } from "react-icons/bi";
import { Form, NavLink } from "react-router-dom";
import { getLang, setLang, t, type Lang, type MsgKey } from "../i18n";

const LANGS: { id: Lang; label: string }[] = [
  { id: "fa", label: "فارسی" },
  { id: "ps", label: "پښتو" },
];

const LINKS: { to: string; label: MsgKey; Icon: typeof BiGridAlt }[] = [
  { to: "/", label: "navDashboard", Icon: BiGridAlt },
  { to: "/budgets", label: "navBudgets", Icon: BiWallet },
  { to: "/expenses", label: "navExpenses", Icon: BiReceipt },
  { to: "/stats", label: "navStats", Icon: BiBarChartAlt2 },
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

const Nav = ({ userName }: { userName: string | null }) => {
  const lang = getLang();
  return (
    <>
      <header className="topbar">
        <nav className="container topbar-inner" aria-label={t("appName")}>
          <NavLink to="/" aria-label={t("homeAria")} className="brand">
            <img src="/logo-mark.svg" alt="" height={32} width={32} />
            <span>{t("appName")}</span>
          </NavLink>
          {userName && <Links className="nav-links" />}
          <div className="nav-actions">
            <div className="seg" role="group" aria-label={t("langAria")}>
              {LANGS.map((l) => (
                <button key={l.id} type="button" aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
                  {l.label}
                </button>
              ))}
            </div>
            {userName && (
              <Form
                method="post"
                action="/logout"
                onSubmit={(event) => {
                  if (!confirm(t("confirmDeleteUser"))) event.preventDefault();
                }}
              >
                <button type="submit" className="icon-btn" aria-label={t("deleteUser")} title={t("deleteUser")}>
                  <BiTrash size={18} />
                </button>
              </Form>
            )}
          </div>
        </nav>
      </header>
      {userName && <Links className="tabbar" />}
    </>
  );
};
export default Nav;
