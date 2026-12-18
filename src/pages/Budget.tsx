import { BiRightArrowAlt } from "react-icons/bi";
import { Link, useLoaderData } from "react-router-dom";
import AddExpenseForm from "../components/AddExpenseForm";
import BudgetItem from "../components/BudgetItem";
import Table from "../components/Table";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const BudgetPage = () => {
  const { budget, expenses } = useLoaderData() as { budget: BudgetType; expenses: ExpenseType[] };
  const sorted = [...expenses].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <section className="bento" style={{ "--accent": budget.color } as React.CSSProperties}>
      <div className="page-head span-12">
        <Link to="/" className="back">
          <BiRightArrowAlt size={18} />
          <span>{t("backToDashboard")}</span>
        </Link>
        <h1>
          {t("overview")} <span className="accent">{budget.name}</span>
        </h1>
      </div>
      <BudgetItem budget={budget} showDelete className="span-5" i={0} />
      <AddExpenseForm budgets={[budget]} className="span-7" i={1} />
      {sorted.length > 0 && (
        <div className="tile span-12" style={{ "--i": 2 } as React.CSSProperties}>
          <h2 className="tile-title">
            {t("expensesOf")} <span className="accent">{budget.name}</span>
          </h2>
          <Table expenses={sorted} showBudget={false} />
        </div>
      )}
    </section>
  );
};

export default BudgetPage;
