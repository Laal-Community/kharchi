import { BiPlus } from "react-icons/bi";
import { Link, useLoaderData } from "react-router-dom";
import AddExpenseForm from "../components/AddExpenseForm";
import Intro from "../components/Intro";
import Progress from "../components/Progress";
import Table from "../components/Table";
import { formatCurrency } from "../helper";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const RECENT = 5;

const DashboardPage = () => {
  const { expenses, userName, budgets } = useLoaderData() as {
    userName: string | null;
    budgets: BudgetType[];
    expenses: ExpenseType[];
  };
  if (!userName) return <Intro />;

  const ids = new Set(budgets.map((b) => b.id));
  const live = expenses.filter((e) => ids.has(e.budgetId));
  const total = budgets.reduce((a, b) => a + b.amount, 0);
  const spent = live.reduce((a, e) => a + e.amount, 0);
  const left = total - spent;
  const recent = [...live].sort((a, b) => b.createdAt - a.createdAt).slice(0, RECENT);

  return (
    <section className="bento">
      <header className="page-head span-12">
        <p className="muted">{t("welcome")}</p>
        <h1>{userName}</h1>
      </header>

      {budgets.length === 0 ? (
        <div className="tile tile--empty span-12" style={{ "--i": 0 } as React.CSSProperties}>
          <p className="lead">{t("emptyBudgets1")} {t("emptyBudgets2")}</p>
          <Link to="/budgets" className="btn btn--primary">
            <BiPlus size={18} />
            <span>{t("goBudgets")}</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="tile span-12" style={{ "--i": 0 } as React.CSSProperties}>
            <div className="stats">
              <div>
                <small>{t("totalBudget")}</small>
                <strong>{formatCurrency(total)}</strong>
              </div>
              <div>
                <small>{t("totalSpent")}</small>
                <strong>{formatCurrency(spent)}</strong>
              </div>
              <div className={left < 0 ? "over" : undefined}>
                <small>{left < 0 ? t("over") : t("totalLeft")}</small>
                <strong>{formatCurrency(Math.abs(left))}</strong>
              </div>
            </div>
            <Progress value={spent} max={total} />
          </div>

          <AddExpenseForm budgets={budgets} className="span-5" i={1} title={t("newExpense")} />

          <div className="tile span-7" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="tile-head">
              <h2 className="tile-title">{t("recentExpenses")}</h2>
              {live.length > 0 && (
                <Link to="/expenses" className="text-link">
                  {t("seeAll")}
                </Link>
              )}
            </div>
            {recent.length > 0 ? <Table expenses={recent} /> : <p className="muted">{t("noExpenses")}</p>}
          </div>
        </>
      )}
    </section>
  );
};

export default DashboardPage;
