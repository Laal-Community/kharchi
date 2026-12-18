import { BiTrash } from "react-icons/bi";
import { Link, useFetcher } from "react-router-dom";
import { formatCurrency, formatDate, getBudgets } from "../helper";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

interface Props {
  expenses: ExpenseType[];
  showBudget?: boolean;
}

const Row = ({ expense, budget, showBudget, i }: { expense: ExpenseType; budget?: BudgetType; showBudget: boolean; i: number }) => {
  const fetcher = useFetcher();
  const removing = fetcher.state !== "idle";
  return (
    <li className={`exp${removing ? " is-removing" : ""}`} style={{ "--accent": budget?.color ?? "158 64% 32%", "--i": i } as React.CSSProperties}>
      <span className="exp-dot" aria-hidden="true" />
      <div className="exp-main">
        <span className="exp-name">{expense.name}</span>
        <span className="exp-meta">
          {formatDate(expense.createdAt)}
          {showBudget && budget && (
            <>
              {" · "}
              <Link to={`/budget/${encodeURIComponent(budget.id)}`}>{budget.name}</Link>
            </>
          )}
        </span>
      </div>
      <span className="exp-amount">{formatCurrency(expense.amount)}</span>
      <fetcher.Form method="post">
        <input type="hidden" name="_action" value="deleteExpense" />
        <input type="hidden" name="expenseId" value={expense.id} />
        <button type="submit" className="icon-btn" aria-label={`${t("deleteExpenseAria")}: ${expense.name}`} disabled={removing}>
          <BiTrash size={18} />
        </button>
      </fetcher.Form>
    </li>
  );
};

/** Expenses as a list of rows (reads better than a table on phones). */
const Table = ({ expenses, showBudget = true }: Props) => {
  const budgets = new Map(getBudgets().map((b) => [b.id, b]));
  return (
    <ul className="exp-list" role="list">
      {expenses.map((expense, i) => (
        <Row key={expense.id} expense={expense} budget={budgets.get(expense.budgetId)} showBudget={showBudget} i={i} />
      ))}
    </ul>
  );
};
export default Table;
