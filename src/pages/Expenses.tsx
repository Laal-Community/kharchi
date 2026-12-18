import { BiRightArrowAlt } from "react-icons/bi";
import { Link, useLoaderData } from "react-router-dom";
import Table from "../components/Table";
import { t } from "../i18n";
import type { ExpenseType } from "../types";

const ExpensesPage = () => {
  const { expenses } = useLoaderData() as { expenses: ExpenseType[] };
  const sorted = [...expenses].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <section className="bento">
      <div className="page-head span-12">
        <Link to="/" className="back">
          <BiRightArrowAlt size={18} />
          <span>{t("backToDashboard")}</span>
        </Link>
        <h1>{t("allExpenses")}</h1>
      </div>
      <div className="tile span-12" style={{ "--i": 0 } as React.CSSProperties}>
        {sorted.length > 0 ? <Table expenses={sorted} /> : <p className="muted">{t("noExpenses")}</p>}
      </div>
    </section>
  );
};

export default ExpensesPage;
