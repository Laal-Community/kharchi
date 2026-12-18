import { BiRightArrowAlt, BiHome } from "react-icons/bi";
import { isRouteErrorResponse, Link, useNavigate, useRouteError } from "react-router-dom";
import { t } from "../i18n";

const ErrorPage = () => {
  const navigate = useNavigate();
  const error = useRouteError();
  // Show our own short messages only; never raw error details.
  const message = isRouteErrorResponse(error)
    ? error.status === 404 && typeof error.data === "string" && error.data
      ? error.data
      : t("notFound")
    : t("errGeneric");

  return (
    <section className="bento">
      <div className="tile tile--error span-12" style={{ "--i": 0 } as React.CSSProperties}>
      <h1>{t("errorTitle")}</h1>
      <p>{message}</p>
      <div className="row-actions">
        <button className="btn btn--soft" onClick={() => navigate(-1)}>
          <BiRightArrowAlt width={20} />
          <span>{t("goBack")}</span>
        </button>
        <Link to="/" className="btn btn--primary">
          <BiHome width={20} />
          <span>{t("goHome")}</span>
        </Link>
      </div>
      </div>
    </section>
  );
};
export default ErrorPage;
