import { BiArrowBack, BiHome } from "react-icons/bi";
import { isRouteErrorResponse, Link, useNavigate, useRouteError } from "react-router-dom";
import { t } from "../i18n";
import "./Error.scss";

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
    <div className="error">
      <h1>{t("errorTitle")}</h1>
      <p>{message}</p>
      <div className="flex-md">
        <button className="btn btn--dark" onClick={() => navigate(-1)}>
          <BiArrowBack width={20} />
          <span>{t("goBack")}</span>
        </button>
        <Link to="/" className="btn btn--dark">
          <BiHome width={20} />
          <span>{t("goHome")}</span>
        </Link>
      </div>
    </div>
  );
};
export default ErrorPage;
