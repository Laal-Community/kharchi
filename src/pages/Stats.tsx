import { useLoaderData } from "react-router-dom";
import Ring from "../components/Ring";
import { computeStats, formatCurrency, formatNumber, formatPercentage } from "../helper";
import { locale, t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const StatsPage = () => {
  const { budgets, expenses } = useLoaderData() as { budgets: BudgetType[]; expenses: ExpenseType[] };
  const s = computeStats(budgets, expenses);
  const maxBudget = Math.max(1, ...s.byBudget.map((x) => Math.max(x.spent, x.budget.amount)));
  const maxMonth = Math.max(1, ...s.byMonth.map((x) => x.spent));
  const change = s.lastMonth > 0 ? (s.thisMonth - s.lastMonth) / s.lastMonth : null;
  let i = 0;
  const tile = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <section className="bento">
      <header className="page-head span-12">
        <h1>{t("statsTitle")}</h1>
        <p className="muted">{t("statsHint")}</p>
      </header>

      {s.count === 0 ? (
        <div className="tile tile--empty span-12" style={tile()}>
          <p className="muted">{t("noStats")}</p>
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
            <small>{t("totalSpent")}</small>
            <strong>{formatCurrency(s.spent)}</strong>
            <span className="muted">
              {formatNumber(s.count)} {t("expensesCount")}
            </span>
          </div>
          <div className="tile kpi span-3" style={tile()}>
            <small>{t("avgExpense")}</small>
            <strong>{formatCurrency(Math.round(s.average))}</strong>
          </div>
          <div className="tile kpi span-3" style={tile()}>
            <small>{t("largestExpense")}</small>
            <strong>{s.largest ? formatCurrency(s.largest.amount) : "—"}</strong>
            {s.largest && <span className="muted ellipsis">{s.largest.name}</span>}
          </div>

          <div className="tile tile--center span-4" style={tile()}>
            <Ring ratio={s.total > 0 ? s.spent / s.total : 0} label={t("spentShare")} />
          </div>

          <div className="tile span-8" style={tile()}>
            <h2 className="tile-title">{t("byBudget")}</h2>
            <ul className="hbars" role="list">
              {s.byBudget.map(({ budget, spent }, k) => (
                <li key={budget.id} style={{ "--accent": budget.color, "--k": k } as React.CSSProperties}>
                  <div className="hbar-label">
                    <span>{budget.name}</span>
                    <span className="muted">
                      {formatNumber(spent)} / {formatCurrency(budget.amount)}
                    </span>
                  </div>
                  <div className="hbar">
                    <span className="hbar-limit" style={{ "--w": budget.amount / maxBudget } as React.CSSProperties} />
                    <span
                      className={`hbar-fill${spent > budget.amount ? " is-over" : ""}`}
                      style={{ "--w": spent / maxBudget } as React.CSSProperties}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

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
        </>
      )}
    </section>
  );
};

export default StatsPage;
