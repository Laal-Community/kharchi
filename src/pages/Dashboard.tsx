import { BiPlus } from "react-icons/bi";
import { Link, useLoaderData } from "react-router-dom";
import AddExpenseForm from "../components/AddExpenseForm";
import Intro from "../components/Intro";
import Ring from "../components/Ring";
import Table from "../components/Table";
import { computeStats, formatCurrency, formatNumber, formatPercentage } from "../helper";
import { locale, t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const RECENT = 5;

const DashboardPage = () => {
  const { expenses, userName, budgets } = useLoaderData() as {
    userName: string | null;
    budgets: BudgetType[];
    expenses: ExpenseType[];
  };
  if (!userName) return <Intro />;

  const s = computeStats(budgets, expenses);
  const ids = new Set(budgets.map((b) => b.id));
  const recent = expenses
    .filter((e) => ids.has(e.budgetId))
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, RECENT);
  const left = s.total - s.spent;
  const change = s.lastMonth > 0 ? (s.thisMonth - s.lastMonth) / s.lastMonth : null;
  const maxBudget = Math.max(1, ...s.byBudget.map((x) => Math.max(x.spent, x.budget.amount)));
  const maxMonth = Math.max(1, ...s.byMonth.map((x) => x.spent));
  let i = 0;
  const tile = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <section className="bento">
      <header className="page-head span-12">
        <p className="muted">{t("welcome")}</p>
        <h1>{userName}</h1>
      </header>

      {budgets.length === 0 ? (
        <div className="tile tile--empty span-12" style={tile()}>
          <p className="lead">
            {t("emptyBudgets1")} {t("emptyBudgets2")}
          </p>
          <Link to="/budgets" className="btn btn--primary">
            <BiPlus size={18} />
            <span>{t("goBudgets")}</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="tile kpi span-3" style={tile()}>
            <small>{t("thisMonth")}</small>
            <strong>{formatCurrency(s.thisMonth)}</strong>
            {change !== null && (
              <span className={`delta ${change > 0 ? "up" : "down"}`}>
                {change > 0 ? "▲" : "▼"} {formatPercentage(Math.abs(change))} {t("vsLastMonth")}
              </span>
            )}
          </div>
          <div className="tile kpi span-3" style={tile()}>
            <small>{t("totalBudget")}</small>
            <strong>{formatCurrency(s.total)}</strong>
            <span className="muted">
              {formatNumber(budgets.length)} {t("budgetsCount")}
            </span>
          </div>
          <div className="tile kpi span-3" style={tile()}>
            <small>{t("totalSpent")}</small>
            <strong>{formatCurrency(s.spent)}</strong>
            <span className="muted">
              {formatNumber(s.count)} {t("expensesCount")}
            </span>
          </div>
          <div className={`tile kpi span-3${left < 0 ? " over" : ""}`} style={tile()}>
            <small>{left < 0 ? t("over") : t("totalLeft")}</small>
            <strong>{formatCurrency(Math.abs(left))}</strong>
            {s.largest && (
              <span className="muted ellipsis">
                {t("largestExpense")}: {formatCurrency(s.largest.amount)}
              </span>
            )}
          </div>

          <AddExpenseForm budgets={budgets} className="span-5" i={i++} title={t("newExpense")} />
          <div className="tile span-7" style={tile()}>
            <div className="tile-head">
              <h2 className="tile-title">{t("recentExpenses")}</h2>
              {s.count > 0 && (
                <Link to="/expenses" className="text-link">
                  {t("seeAll")}
                </Link>
              )}
            </div>
            {recent.length > 0 ? <Table expenses={recent} /> : <p className="muted">{t("noExpenses")}</p>}
          </div>

          <div className="tile tile--center span-4" style={tile()}>
            <Ring ratio={s.total > 0 ? s.spent / s.total : 0} label={t("spentShare")} />
          </div>
          <div className="tile span-8" style={tile()}>
            <h2 className="tile-title">{t("byBudget")}</h2>
            <ul className="hbars" role="list">
              {s.byBudget.map(({ budget, spent }, k) => (
                <li key={budget.id} style={{ "--accent": budget.color, "--k": k } as React.CSSProperties}>
                  <Link to={`/budget/${encodeURIComponent(budget.id)}`} className="hbar-label">
                    <span>{budget.name}</span>
                    <span className="muted">
                      {formatNumber(spent)} / {formatCurrency(budget.amount)}
                    </span>
                  </Link>
                  <div className="hbar">
                    <span className="hbar-limit" style={{ "--w": budget.amount / maxBudget } as React.CSSProperties} />
                    <span className={`hbar-fill${spent > budget.amount ? " is-over" : ""}`} style={{ "--w": spent / maxBudget } as React.CSSProperties} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {s.count > 0 && (
            <div className="tile span-12" style={tile()}>
              <h2 className="tile-title">{t("byMonth")}</h2>
              <div className="cols" role="img" aria-label={t("byMonth")}>
                {s.byMonth.map((m, k) => (
                  <div key={m.key} className="col" style={{ "--h": m.spent / maxMonth, "--k": k } as React.CSSProperties}>
                    <span className="col-value">{m.spent ? m.spent.toLocaleString(locale(), { notation: "compact" }) : ""}</span>
                    <span className="col-bar" />
                    <span className="col-label">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default DashboardPage;
