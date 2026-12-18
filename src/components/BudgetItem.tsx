import { BiChevronLeft, BiTrash } from "react-icons/bi";
import { Form, Link } from "react-router-dom";
import { calculateSpentByBudget, formatCurrency } from "../helper";
import { t } from "../i18n";
import type { BudgetType } from "../types";
import Progress from "./Progress";

interface Props {
  budget: BudgetType;
  showDelete?: boolean;
  className?: string;
  i?: number;
}

const BudgetItem = ({ budget, showDelete = false, className = "span-4", i = 0 }: Props) => {
  const { id, name, amount, color } = budget;
  const spent = calculateSpentByBudget(id);
  const left = amount - spent;
  const style = { "--accent": color, "--i": i } as React.CSSProperties;

  const body = (
    <>
      <div className="budget-head">
        <span className="dot" aria-hidden="true" />
        <h3>{name}</h3>
        {!showDelete && <BiChevronLeft className="budget-go" size={22} aria-hidden="true" />}
      </div>
      <p className="budget-amount">{formatCurrency(amount)}</p>
      <Progress value={spent} max={amount} />
      <div className="budget-foot">
        <span>
          {t("spent")}: <b>{formatCurrency(spent)}</b>
        </span>
        <span className={left < 0 ? "over" : undefined}>
          {left < 0 ? t("over") : t("remaining")}: <b>{formatCurrency(Math.abs(left))}</b>
        </span>
      </div>
    </>
  );

  if (!showDelete) {
    return (
      <Link to={`/budget/${encodeURIComponent(id)}`} className={`tile tile--budget tile--link ${className}`} style={style} aria-label={`${t("viewDetails")}: ${name}`}>
        {body}
      </Link>
    );
  }

  return (
    <div className={`tile tile--budget ${className}`} style={style}>
      {body}
      <Form
        method="post"
        action="delete"
        onSubmit={(event) => {
          if (!confirm(t("confirmDeleteBudget"))) event.preventDefault();
        }}
      >
        <button type="submit" className="btn btn--ghost-danger">
          <BiTrash size={18} />
          <span>{t("deleteBudget")}</span>
        </button>
      </Form>
    </div>
  );
};
export default BudgetItem;
