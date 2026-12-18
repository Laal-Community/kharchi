import { useLoaderData } from "react-router-dom";
import Table from "../components/Table";
import { t } from "../i18n";
import type { ExpenseType } from "../types";

const ExpensesPage = () => {
  const { expenses } = useLoaderData() as { expenses: ExpenseType[] };
  const sorted = [...expenses].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div className="grid-lg">
      <h1>{t("allExpenses")}</h1>
      {sorted.length > 0 ? <Table expenses={sorted} /> : <p>{t("noExpenses")}</p>}
    </div>
  );
};

export default ExpensesPage;
