import { BiTrash } from "react-icons/bi";
import { Link, useFetcher } from "react-router-dom";
import { formatCurrency, formatDate } from "../helper";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

interface Props {
  expense: ExpenseType;
  budget?: BudgetType;
  showBudget?: boolean;
}

const ExpenseItem = ({ expense, budget, showBudget }: Props) => {
  const fetcher = useFetcher();
  return (
    <>
      <td>{expense.name}</td>
      <td>{formatCurrency(expense.amount)}</td>
      <td>{formatDate(expense.createdAt)}</td>
      {showBudget && (
        <td>
          {budget ? (
            <Link to={`/budget/${encodeURIComponent(budget.id)}`} style={{ "--accent": budget.color } as React.CSSProperties}>
              {budget.name}
            </Link>
          ) : (
            "—"
          )}
        </td>
      )}
      <td>
        <fetcher.Form method="post">
          <input type="hidden" name="_action" value="deleteExpense" />
          <input type="hidden" name="expenseId" value={expense.id} />
          <button type="submit" className="btn btn--warning" aria-label={`${t("deleteExpenseAria")}: ${expense.name}`}>
            <BiTrash width={20} />
          </button>
        </fetcher.Form>
      </td>
    </>
  );
};
export default ExpenseItem;
