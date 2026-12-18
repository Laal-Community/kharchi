import { getBudgets } from "../helper";
import { t } from "../i18n";
import type { ExpenseType } from "../types";
import ExpenseItem from "./ExpenseItem";

interface Props {
  expenses: ExpenseType[];
  showBudget?: boolean;
}

const Table = ({ expenses, showBudget = true }: Props) => {
  const budgets = new Map(getBudgets().map((b) => [b.id, b]));
  const heads = [t("colName"), t("colAmount"), t("colDate"), ...(showBudget ? [t("colBudget")] : []), ""];
  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            {heads.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <ExpenseItem expense={expense} budget={budgets.get(expense.budgetId)} showBudget={showBudget} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Table;
