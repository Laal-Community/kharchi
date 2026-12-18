import { useState } from "react";
import { BiPlus } from "react-icons/bi";
import { Link, useLoaderData } from "react-router-dom";
import AddExpenseForm from "../components/AddExpenseForm";
import Table from "../components/Table";
import { formatCurrency } from "../helper";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const ExpensesPage = () => {
  const { budgets, expenses } = useLoaderData() as { budgets: BudgetType[]; expenses: ExpenseType[] };
  const [filter, setFilter] = useState("all");
  const ids = new Set(budgets.map((b) => b.id));
  const shown = expenses
    .filter((e) => ids.has(e.budgetId) && (filter === "all" || e.budgetId === filter))
    .sort((a, b) => b.createdAt - a.createdAt);
  const sum = shown.reduce((a, e) => a + e.amount, 0);

  return (
    <section className="bento">
      <header className="page-head span-12">
        <h1>{t("allExpenses")}</h1>
      </header>

      {budgets.length === 0 ? (
        <div className="tile tile--empty span-12" style={{ "--i": 0 } as React.CSSProperties}>
          <p className="muted">{t("noBudgetsYet")}</p>
          <Link to="/budgets" className="btn btn--primary">
            <BiPlus size={18} />
            <span>{t("goBudgets")}</span>
          </Link>
        </div>
      ) : (
        <>
          <AddExpenseForm budgets={budgets} className="span-4" i={0} title={t("newExpense")} />
          <div className="tile span-8" style={{ "--i": 1 } as React.CSSProperties}>
            <div className="tile-head">
              <label className="filter">
                <span className="muted">{t("filterLabel")}</span>
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="all">{t("filterAll")}</option>
                  {budgets.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </label>
              <strong className="sum">{formatCurrency(sum)}</strong>
            </div>
            {shown.length > 0 ? <Table expenses={shown} showBudget={filter === "all"} /> : <p className="muted">{t("noExpenses")}</p>}
          </div>
        </>
      )}
    </section>
  );
};

export default ExpensesPage;
