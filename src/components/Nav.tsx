import { BiTrash } from "react-icons/bi";
import { Form, NavLink } from "react-router-dom";
import { getLang, setLang, t, type Lang } from "../i18n";

const LANGS: { id: Lang; label: string }[] = [
  { id: "fa", label: "فارسی" },
  { id: "ps", label: "پښتو" },
];

const Nav = ({ userName }: { userName: string | null }) => {
  const lang = getLang();
  return (
    <header className="topbar">
      <nav className="container topbar-inner">
        <NavLink to="/" aria-label={t("homeAria")} className="brand">
          <img src="/logo-mark.svg" alt="" height={36} width={36} />
          <span>{t("appName")}</span>
        </NavLink>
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
              <button type="submit" className="btn btn--ghost-danger" aria-label={t("deleteUser")} title={t("deleteUser")}>
                <BiTrash size={18} />
                <span className="hide-sm">{t("deleteUser")}</span>
              </button>
            </Form>
          )}
        </div>
      </nav>
    </header>
  );
};
export default Nav;
