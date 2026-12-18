import { useLoaderData } from "react-router-dom";
import AddExpenseForm from "../components/AddExpenseForm";
import BudgetItem from "../components/BudgetItem";
import Table from "../components/Table";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const BudgetPage = () => {
  const { budget, expenses } = useLoaderData() as { budget: BudgetType; expenses: ExpenseType[] };
  const sorted = [...expenses].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div className="grid-lg" style={{ "--accent": budget.color } as React.CSSProperties}>
      <h1 className="h2">
        {t("overview")} <span className="accent">{budget.name}</span>
      </h1>
      <div className="flex-lg">
        <BudgetItem budget={budget} showDelete />
        <AddExpenseForm budgets={[budget]} />
      </div>
      {sorted.length > 0 && (
        <div className="grid-md">
          <h2>
            {t("expensesOf")} <span className="accent">{budget.name}</span>
          </h2>
          <Table expenses={sorted} showBudget={false} />
        </div>
      )}
    </div>
  );
};

export default BudgetPage;
