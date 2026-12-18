import { useEffect, useRef } from "react";
import { HiCurrencyDollar } from "react-icons/hi";
import { useFetcher } from "react-router-dom";
import { MAX_NAME } from "../helper";
import { t } from "../i18n";

const AddBudgetForm = () => {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state === "submitting";
  const formRef = useRef<HTMLFormElement>(null);
  const focusRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSubmitting && formRef.current && focusRef.current) {
      formRef.current.reset();
      focusRef.current.focus();
    }
  }, [isSubmitting]);

  return (
    <div className="form-wrapper">
      <h2 className="h3">{t("createBudget")}</h2>
      <fetcher.Form method="post" action="/" className="grid-sm" ref={formRef}>
        <div className="grid-xs">
          <label htmlFor="newBudget">{t("budgetName")}</label>
          <input type="text" name="newBudget" id="newBudget" placeholder={t("budgetNamePh")} required maxLength={MAX_NAME} ref={focusRef} />
        </div>
        <div className="grid-xs">
          <label htmlFor="newBudgetAmount">{t("amount")}</label>
          <input
            type="text"
            inputMode="decimal"
            name="newBudgetAmount"
            id="newBudgetAmount"
            placeholder={t("budgetAmountPh")}
            required
            maxLength={20}
            autoComplete="off"
          />
        </div>
        <input type="hidden" name="_action" value="createBudget" />
        <button type="submit" className="btn btn--dark" disabled={isSubmitting}>
          {isSubmitting ? (
            <span>{t("submitting")}</span>
          ) : (
            <>
              <span>{t("createBudget")}</span>
              <HiCurrencyDollar size={20} />
            </>
          )}
        </button>
      </fetcher.Form>
    </div>
  );
};
export default AddBudgetForm;
