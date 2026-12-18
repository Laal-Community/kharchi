import { useEffect, useRef } from "react";
import { FaCirclePlus } from "react-icons/fa6";
import { useFetcher } from "react-router-dom";
import { MAX_NAME } from "../helper";
import { t } from "../i18n";
import type { BudgetType } from "../types";

const AddExpenseForm = ({ budgets }: { budgets: BudgetType[] }) => {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state === "submitting";
  const formRef = useRef<HTMLFormElement>(null);
  const focusRef = useRef<HTMLInputElement>(null);
  const single = budgets.length === 1 ? budgets[0] : null;
  const sorted = [...budgets].sort((a, b) => a.createdAt - b.createdAt);

  useEffect(() => {
    if (!isSubmitting && formRef.current && focusRef.current) {
      formRef.current.reset();
      focusRef.current.focus();
    }
  }, [isSubmitting]);

  return (
    <div className="form-wrapper">
      <h2 className="h3">
        {t("addExpenseA")} {single && <span className="accent">{single.name}</span>}
      </h2>
      <fetcher.Form method="post" className="grid-sm" ref={formRef}>
        <div className="expense-inputs">
          <div className="grid-xs">
            <label htmlFor="newExpense">{t("expenseName")}</label>
            <input type="text" name="newExpense" id="newExpense" placeholder={t("expenseNamePh")} ref={focusRef} required maxLength={MAX_NAME} />
          </div>
          <div className="grid-xs">
            <label htmlFor="newExpenseAmount">{t("amount")}</label>
            <input
              type="text"
              inputMode="decimal"
              name="newExpenseAmount"
              id="newExpenseAmount"
              placeholder={t("expenseAmountPh")}
              required
              maxLength={20}
              autoComplete="off"
            />
          </div>
        </div>
        <div className="grid-xs" hidden={!!single}>
          <label htmlFor="newExpenseBudget">{t("budgetCategory")}</label>
          <select name="newExpenseBudget" id="newExpenseBudget" required>
            {sorted.map((budget) => (
              <option key={budget.id} value={budget.id}>
                {budget.name}
              </option>
            ))}
          </select>
        </div>
        <input type="hidden" name="_action" value="createExpense" />
        <button type="submit" className="btn btn--dark" disabled={isSubmitting}>
          {isSubmitting ? (
            <span>{t("submitting")}</span>
          ) : (
            <>
              <span>{t("addExpense")}</span>
              <FaCirclePlus width={20} />
            </>
          )}
        </button>
      </fetcher.Form>
    </div>
  );
};
export default AddExpenseForm;
