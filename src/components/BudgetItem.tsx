import { BiTrash } from "react-icons/bi";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { Form, Link } from "react-router-dom";
import { calculateSpentByBudget, formatCurrency, formatPercentage } from "../helper";
import { t } from "../i18n";
import type { BudgetType } from "../types";

interface Props {
  budget: BudgetType;
  showDelete?: boolean;
}

const BudgetItem = ({ budget, showDelete = false }: Props) => {
  const { id, name, amount, color } = budget;
  const spent = calculateSpentByBudget(id);
  const left = amount - spent;

  return (
    <div className="budget" style={{ "--accent": color } as React.CSSProperties}>
      <div className="progress-text">
        <h3>{name}</h3>
        <p>
          {t("budgeted")}: {formatCurrency(amount)}
        </p>
      </div>
      <progress max={amount} value={Math.min(spent, amount)}>
        {formatPercentage(spent / amount)}
      </progress>
      <div className="progress-text">
        <small>
          {t("spent")}: {formatCurrency(spent)}
        </small>
        <small className={left < 0 ? "over" : undefined}>
          {left < 0 ? t("over") : t("remaining")}: {formatCurrency(Math.abs(left))}
        </small>
      </div>
      <div className="flex-sm">
        {showDelete ? (
          <Form
            method="post"
            action="delete"
            onSubmit={(event) => {
              if (!confirm(t("confirmDeleteBudget"))) event.preventDefault();
            }}
          >
            <button type="submit" className="btn">
              <span>{t("deleteBudget")}</span>
              <BiTrash width={20} />
            </button>
          </Form>
        ) : (
          <Link to={`/budget/${encodeURIComponent(id)}`} className="btn">
            <span>{t("viewDetails")}</span>
            <FaMoneyBill1Wave width={20} />
          </Link>
        )}
      </div>
    </div>
  );
};
export default BudgetItem;
