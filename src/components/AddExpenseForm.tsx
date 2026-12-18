import { useEffect, useRef } from "react";
import { BiReceipt } from "react-icons/bi";
import { useFetcher } from "react-router-dom";
import { MAX_NAME } from "../helper";
import { t } from "../i18n";
import type { BudgetType } from "../types";

interface Props {
  budgets: BudgetType[];
  className?: string;
  i?: number;
  title?: string;
}

const AddExpenseForm = ({ budgets, className = "span-6", i = 0, title }: Props) => {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state !== "idle";
  const formRef = useRef<HTMLFormElement>(null);
  const focusRef = useRef<HTMLInputElement>(null);
  const single = budgets.length === 1 ? budgets[0] : null;
  const sorted = [...budgets].sort((a, b) => a.createdAt - b.createdAt);

  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data?.ok && formRef.current) {
      formRef.current.reset();
      focusRef.current?.focus();
    }
  }, [fetcher.state, fetcher.data]);

  return (
    <div className={`tile tile--form ${className}`} style={{ "--i": i } as React.CSSProperties}>
      <h2 className="tile-title">
        {title ?? t("addExpenseA")} {!title && single && <span className="accent">{single.name}</span>}
      </h2>
      <fetcher.Form method="post" className="form" ref={formRef}>
        <div className="form-row">
          <div className="field">
            <label htmlFor="newExpense">{t("expenseName")}</label>
            <input type="text" name="newExpense" id="newExpense" placeholder={t("expenseNamePh")} ref={focusRef} required maxLength={MAX_NAME} />
          </div>
          <div className="field">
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
              dir="auto"
            />
          </div>
        </div>
        {single ? (
          <input type="hidden" name="newExpenseBudget" value={single.id} />
        ) : (
          <div className="field">
            <label htmlFor="newExpenseBudget">{t("budgetCategory")}</label>
            <select name="newExpenseBudget" id="newExpenseBudget" required>
              {sorted.map((budget) => (
                <option key={budget.id} value={budget.id}>
                  {budget.name}
                </option>
              ))}
            </select>
          </div>
        )}
        <input type="hidden" name="_action" value="createExpense" />
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          <BiReceipt size={18} />
          <span>{isSubmitting ? t("submitting") : t("addExpense")}</span>
        </button>
      </fetcher.Form>
    </div>
  );
};
export default AddExpenseForm;
