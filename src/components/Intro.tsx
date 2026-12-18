import { BiCalendar, BiLockAlt, BiWorld } from "react-icons/bi";
import { FaArrowLeft } from "react-icons/fa6";
import { Form } from "react-router-dom";
import { MAX_NAME } from "../helper";
import { t } from "../i18n";

const Intro = () => (
  <section className="bento">
    <div className="tile tile--hero span-7 row-2" style={{ "--i": 0 } as React.CSSProperties}>
      <span className="chip">{t("tagline")}</span>
      <h1>
        {t("introTitle")} <span className="accent">{t("introAccent")}</span>
      </h1>
      <p className="lead">{t("introBody")}</p>
      <Form method="post" className="intro-form">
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
        <button type="submit" className="btn btn--primary">
          <span>{t("start")}</span>
          <FaArrowLeft size={14} />
        </button>
      </Form>
    </div>
    <div className="tile tile--art span-5 row-2" style={{ "--i": 1 } as React.CSSProperties}>
      <img src="/illustration.svg" alt="" width={360} height={360} />
    </div>
    <div className="tile span-4" style={{ "--i": 2 } as React.CSSProperties}>
      <span className="icon"><BiLockAlt size={22} /></span>
      <h3>{t("featPrivacyT")}</h3>
      <p className="muted">{t("featPrivacyB")}</p>
    </div>
    <div className="tile tile--gold span-4" style={{ "--i": 3 } as React.CSSProperties}>
      <span className="icon"><BiCalendar size={22} /></span>
      <h3>{t("featAfnT")}</h3>
      <p className="muted">{t("featAfnB")}</p>
    </div>
    <div className="tile span-4" style={{ "--i": 4 } as React.CSSProperties}>
      <span className="icon"><BiWorld size={22} /></span>
      <h3>{t("featLangT")}</h3>
      <p className="muted">{t("featLangB")}</p>
    </div>
  </section>
);
export default Intro;
