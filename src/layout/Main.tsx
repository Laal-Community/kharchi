import { Outlet, useLoaderData } from "react-router-dom";
import Nav from "../components/Nav";
import { t } from "../i18n";
import "./Main.scss";

const MainPage = () => {
  const { userName } = useLoaderData() as { userName: string | null };
  return (
    <div className="layout">
      <Nav userName={userName} />
      <main>
        <Outlet />
      </main>
      <footer className="site-foot">
        <img className="wave-img" src="/wave.svg" alt="" />
        <p>
          <a href="https://github.com/Laal-Community" target="_blank" rel="noopener noreferrer">
            {t("footer")}
          </a>
        </p>
      </footer>
    </div>
  );
};

export default MainPage;
