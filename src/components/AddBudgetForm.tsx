import { useEffect, useRef } from "react";
import { BiPlus } from "react-icons/bi";
import { useFetcher } from "react-router-dom";
import { MAX_NAME } from "../helper";
import { t } from "../i18n";

const AddBudgetForm = ({ className = "span-6", i = 0 }: { className?: string; i?: number }) => {
  // No action: the fetcher posts to the route that renders it (the dashboard's index route).
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state !== "idle";
  const formRef = useRef<HTMLFormElement>(null);
  const focusRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data?.ok && formRef.current) {
      formRef.current.reset();
      focusRef.current?.focus();
    }
  }, [fetcher.state, fetcher.data]);

  return (
    <div className={`tile tile--form ${className}`} style={{ "--i": i } as React.CSSProperties}>
      <h2 className="tile-title">{t("createBudget")}</h2>
      <fetcher.Form method="post" className="form" ref={formRef}>
        <div className="field">
          <label htmlFor="newBudget">{t("budgetName")}</label>
          <input type="text" name="newBudget" id="newBudget" placeholder={t("budgetNamePh")} required maxLength={MAX_NAME} ref={focusRef} />
        </div>
        <div className="field">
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
            dir="auto"
          />
        </div>
        <input type="hidden" name="_action" value="createBudget" />
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          <BiPlus size={18} />
          <span>{isSubmitting ? t("submitting") : t("createBudget")}</span>
        </button>
      </fetcher.Form>
    </div>
  );
};
export default AddBudgetForm;
