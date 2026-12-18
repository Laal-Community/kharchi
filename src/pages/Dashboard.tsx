import { BiListUl } from "react-icons/bi";
import { Link, useLoaderData } from "react-router-dom";
import AddBudgetForm from "../components/AddBudgetForm";
import AddExpenseForm from "../components/AddExpenseForm";
import BudgetItem from "../components/BudgetItem";
import Intro from "../components/Intro";
import Progress from "../components/Progress";
import Ring from "../components/Ring";
import Table from "../components/Table";
import { formatCurrency } from "../helper";
import { locale, t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const RECENT = 6;
const n = (x: number) => x.toLocaleString(locale());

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
  let i = 0;

  return (
    <section className="bento">
      <div className="tile tile--hero span-8" style={{ "--i": i++ } as React.CSSProperties}>
        <p className="muted">{t("welcome")}</p>
        <h1 className="hello">{userName}</h1>
        {budgets.length > 0 ? (
          <>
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
          </>
        ) : (
          <p className="lead">
            {t("emptyBudgets1")} {t("emptyBudgets2")}
          </p>
        )}
      </div>

      <div className="tile tile--ring span-4" style={{ "--i": i++ } as React.CSSProperties}>
        <Ring ratio={total > 0 ? spent / total : 0} label={t("spentShare")} />
        <div className="counts">
          <span>
            <b>{n(budgets.length)}</b> {t("budgetsCount")}
          </span>
          <span>
            <b>{n(live.length)}</b> {t("expensesCount")}
          </span>
        </div>
      </div>

      <AddBudgetForm className={budgets.length > 0 ? "span-5" : "span-12"} i={i++} />
      {budgets.length > 0 && <AddExpenseForm budgets={budgets} className="span-7" i={i++} />}

      {budgets.length > 0 && <h2 className="section-title span-12">{t("existingBudgets")}</h2>}
      {budgets.map((budget) => (
        <BudgetItem key={budget.id} budget={budget} className="span-4" i={i++} />
      ))}

      {recent.length > 0 && (
        <div className="tile span-12" style={{ "--i": i++ } as React.CSSProperties}>
          <div className="tile-head">
            <h2 className="tile-title">{t("recentExpenses")}</h2>
            {live.length > RECENT && (
              <Link to="/expenses" className="btn btn--soft">
                <BiListUl size={18} />
                <span>{t("viewAllExpenses")}</span>
              </Link>
            )}
          </div>
          <Table expenses={recent} />
        </div>
      )}
    </section>
  );
};

export default DashboardPage;
