import { Outlet, useLoaderData, useNavigation } from "react-router-dom";
import Nav from "../components/Nav";
import { t } from "../i18n";

const MainPage = () => {
  const { userName } = useLoaderData() as { userName: string | null };
  const busy = useNavigation().state !== "idle";
  return (
    <div className="layout">
      <div className={`route-bar${busy ? " is-busy" : ""}`} aria-hidden="true" />
      <Nav userName={userName} />
      <main className="container">
        <Outlet />
      </main>
      <footer className="site-foot">
        <a href="https://github.com/Laal-Community" target="_blank" rel="noopener noreferrer">
          {t("footer")}
        </a>
      </footer>
    </div>
  );
};

export default MainPage;
