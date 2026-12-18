import { BiChevronLeft, BiTrash } from "react-icons/bi";
import { Link, useSubmit } from "react-router-dom";
import { useConfirm } from "./ConfirmDialog";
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
  const confirm = useConfirm();
  const submit = useSubmit();
  const onDelete = async () => {
    const ok = await confirm({ title: t("confirmDeleteBudget"), body: `${name} · ${t("cannotUndo")}`, confirmLabel: t("delete"), danger: true });
    if (ok) submit(null, { method: "post", action: `/budget/${encodeURIComponent(id)}/delete` });
  };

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
      <div>
        <button type="button" className="btn btn--ghost-danger" onClick={onDelete}>
          <BiTrash size={18} />
          <span>{t("deleteBudget")}</span>
        </button>
      </div>
    </div>
  );
};
export default BudgetItem;
