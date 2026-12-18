import { Link, useLoaderData } from "react-router-dom";
import AddBudgetForm from "../components/AddBudgetForm";
import AddExpenseForm from "../components/AddExpenseForm";
import BudgetItem from "../components/BudgetItem";
import Intro from "../components/Intro";
import Table from "../components/Table";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";
import "./Dashboard.scss";

const RECENT = 8;

const DashboardPage = () => {
  const { expenses, userName, budgets } = useLoaderData() as {
    userName: string | null;
    budgets: BudgetType[];
    expenses: ExpenseType[];
  };
  if (!userName) return <Intro />;

  const recent = [...expenses].sort((a, b) => b.createdAt - a.createdAt).slice(0, RECENT);

  return (
    <div className="dashboard">
      <h1>
        {t("welcome")} <span className="accent">{userName}</span>
      </h1>
      <div className="grid-sm">
        {budgets.length > 0 ? (
          <div className="grid-lg">
            <div className="flex-lg">
              <AddBudgetForm />
              <AddExpenseForm budgets={budgets} />
            </div>
            <h2>{t("existingBudgets")}</h2>
            <div className="budgets">
              {budgets.map((budget) => (
                <BudgetItem key={budget.id} budget={budget} />
              ))}
            </div>
            {recent.length > 0 && (
              <div className="grid-md">
                <h2>{t("recentExpenses")}</h2>
                <Table expenses={recent} />
                {expenses.length > RECENT && (
                  <Link to="expenses" className="btn btn--dark">
                    {t("viewAllExpenses")}
                  </Link>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="grid-sm">
            <p>{t("emptyBudgets1")}</p>
            <p>{t("emptyBudgets2")}</p>
            <AddBudgetForm />
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
