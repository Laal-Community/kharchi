import { useEffect, useRef } from "react";
import { BiDownload, BiTrash } from "react-icons/bi";
import { useFetcher, useLoaderData, useSubmit } from "react-router-dom";
import { useConfirm } from "../components/ConfirmDialog";
import { LangSwitch } from "../components/Nav";
import { calculateSpentByBudget, exportData, formatCurrency, MAX_NAME } from "../helper";
import { t } from "../i18n";
import type { BudgetType, ExpenseType } from "../types";

const SettingsPage = () => {
  const { userName, budgets, expenses } = useLoaderData() as {
    userName: string | null;
    budgets: BudgetType[];
    expenses: ExpenseType[];
  };
  const confirm = useConfirm();
  const submit = useSubmit();
  const rename = useFetcher();
  const nameRef = useRef<HTMLInputElement>(null);
  let i = 0;
  const tile = () => ({ "--i": i++ }) as React.CSSProperties;

  useEffect(() => {
    if (nameRef.current && userName) nameRef.current.value = userName;
  }, [userName]);

  const deleteBudget = async (b: BudgetType) => {
    const ok = await confirm({ title: t("confirmDeleteBudget"), body: `${b.name} · ${t("cannotUndo")}`, confirmLabel: t("delete"), danger: true });
    if (ok) submit({ _action: "deleteBudget", budgetId: b.id }, { method: "post" });
  };

  const deleteExpenses = async () => {
    const ok = await confirm({ title: t("confirmDeleteExpenses"), body: t("cannotUndo"), confirmLabel: t("delete"), danger: true });
    if (ok) submit({ _action: "deleteAllExpenses" }, { method: "post" });
  };

  const deleteAll = async () => {
    const ok = await confirm({ title: t("confirmDeleteUser"), body: t("cannotUndo"), confirmLabel: t("deleteUser"), danger: true });
    if (ok) submit(null, { method: "post", action: "/logout" });
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportData()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `kharchi-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="bento">
      <header className="page-head span-12">
        <h1>{t("settingsTitle")}</h1>
      </header>

      <div className="tile span-6" style={tile()}>
        <h2 className="tile-title">{t("settingsName")}</h2>
        <p className="muted small">{t("settingsNameHint")}</p>
        <rename.Form method="post" className="inline-form">
          <input ref={nameRef} type="text" name="userName" defaultValue={userName ?? ""} required maxLength={MAX_NAME} aria-label={t("settingsName")} />
          <input type="hidden" name="_action" value="renameUser" />
          <button type="submit" className="btn btn--primary" disabled={rename.state !== "idle"}>
            {t("save")}
          </button>
        </rename.Form>
      </div>

      <div className="tile span-6" style={tile()}>
        <h2 className="tile-title">{t("settingsLang")}</h2>
        <LangSwitch />
      </div>

      <div className="tile span-12" style={tile()}>
        <h2 className="tile-title">{t("settingsBudgets")}</h2>
        <p className="muted small">{t("settingsBudgetsHint")}</p>
        {budgets.length === 0 ? (
          <p className="muted">{t("noBudgetsYet")}</p>
        ) : (
          <ul className="set-list" role="list">
            {budgets.map((b) => (
              <li key={b.id} style={{ "--accent": b.color } as React.CSSProperties}>
                <span className="exp-dot" aria-hidden="true" />
                <div className="exp-main">
                  <span className="exp-name">{b.name}</span>
                  <span className="exp-meta">
                    {formatCurrency(calculateSpentByBudget(b.id))} / {formatCurrency(b.amount)}
                  </span>
                </div>
                <button type="button" className="btn btn--ghost-danger" onClick={() => deleteBudget(b)}>
                  <BiTrash size={16} />
                  <span>{t("delete")}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="tile span-6" style={tile()}>
        <h2 className="tile-title">{t("settingsData")}</h2>
        <p className="muted small">{t("exportHint")}</p>
        <div className="row-actions">
          <button type="button" className="btn btn--soft" onClick={download}>
            <BiDownload size={18} />
            <span>{t("exportData")}</span>
          </button>
          <button type="button" className="btn btn--ghost-danger" onClick={deleteExpenses} disabled={expenses.length === 0}>
            <BiTrash size={16} />
            <span>{t("deleteExpenses")}</span>
          </button>
        </div>
      </div>

      <div className="tile tile--danger span-6" style={tile()}>
        <h2 className="tile-title">{t("dangerZone")}</h2>
        <p className="muted small">{t("dangerHint")}</p>
        <div>
          <button type="button" className="btn btn--danger" onClick={deleteAll}>
            <BiTrash size={18} />
            <span>{t("deleteUser")}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SettingsPage;
