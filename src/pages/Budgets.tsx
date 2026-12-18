import { useLoaderData } from "react-router-dom";
import AddBudgetForm from "../components/AddBudgetForm";
import BudgetItem from "../components/BudgetItem";
import { t } from "../i18n";
import type { BudgetType } from "../types";

const BudgetsPage = () => {
  const { budgets } = useLoaderData() as { budgets: BudgetType[] };
  const sorted = [...budgets].sort((a, b) => a.createdAt - b.createdAt);
  return (
    <section className="bento">
      <header className="page-head span-12">
        <h1>{t("allBudgets")}</h1>
      </header>
      <AddBudgetForm className="span-4" i={0} />
      {sorted.length === 0 && (
        <div className="tile tile--empty span-8" style={{ "--i": 1 } as React.CSSProperties}>
          <p className="muted">{t("noBudgetsYet")}</p>
        </div>
      )}
      {sorted.map((budget, i) => (
        <BudgetItem key={budget.id} budget={budget} className="span-4" i={i + 1} />
      ))}
    </section>
  );
};

export default BudgetsPage;
