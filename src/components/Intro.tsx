import { FaArrowLeft } from "react-icons/fa6";
import { Form } from "react-router-dom";
import { MAX_NAME } from "../helper";
import { t } from "../i18n";
import "./Intro.scss";

const Intro = () => (
  <div className="intro">
    <div className="mainGrid">
      <h1>
        {t("introTitle")} <span className="accent">{t("introAccent")}</span>
      </h1>
      <p>{t("introBody")}</p>
      <Form method="post">
        <input
          type="text"
          name="userName"
          required
          maxLength={MAX_NAME}
          placeholder={t("namePlaceholder")}
          aria-label={t("nameLabel")}
          autoComplete="given-name"
        />
        <input type="hidden" name="_action" value="newUser" />
        <button type="submit" className="btn btn--dark">
          <span>{t("start")}</span>
          <FaArrowLeft width={20} />
        </button>
      </Form>
      <p className="muted small">{t("privacyNote")}</p>
    </div>
    <img className="illustration-img" src="/illustration.svg" alt="" width={420} height={420} />
  </div>
);
export default Intro;
