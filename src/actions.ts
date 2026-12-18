import toast from "react-hot-toast";
import { redirect, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router-dom";
import {
  createBudget,
  createExpense,
  deleteAllData,
  deleteAllExpenses,
  deleteBudgetAndExpenses,
  deleteExpense,
  getBudget,
  getBudgets,
  getExpenses,
  getExpensesOf,
  getUserName,
  parseAmount,
  parseName,
  setUserName,
} from "./helper";
import { t } from "./i18n";

const fail = (e: unknown) => {
  const error = e instanceof Error ? e.message : t("errGeneric");
  toast.error(error);
  return { ok: false as const, error };
};

// ---------- Loaders ----------
export const layoutLoader = () => ({ userName: getUserName() });

export const dashboardLoader = () => ({
  userName: getUserName(),
  budgets: getBudgets(),
  expenses: getExpenses(),
});

export const expensesLoader = () => ({ budgets: getBudgets(), expenses: getExpenses() });
export const budgetsLoader = () => ({ budgets: getBudgets() });
export const settingsLoader = () => ({ userName: getUserName(), budgets: getBudgets(), expenses: getExpenses() });

export function budgetLoader({ params }: LoaderFunctionArgs) {
  const budget = params.id ? getBudget(params.id) : null;
  if (!budget) throw new Response(t("errBudgetMissing"), { status: 404 });
  return { budget, expenses: getExpensesOf(budget.id) };
}

// ---------- Actions ----------
// One handler for every form; each form says what it does in its hidden _action field.
export async function formAction({ request }: ActionFunctionArgs) {
  const data = await request.formData();
  const action = data.get("_action");
  try {
    switch (action) {
      case "newUser": {
        const name = parseName(data.get("userName"));
        setUserName(name);
        toast.success(t("toastWelcome", { name }));
        return { ok: true as const };
      }
      case "renameUser": {
        const name = parseName(data.get("userName"));
        setUserName(name);
        toast.success(t("toastRenamed"));
        return { ok: true as const };
      }
      case "deleteBudget": {
        const id = data.get("budgetId");
        if (typeof id === "string") deleteBudgetAndExpenses(id);
        toast.success(t("toastBudgetDeleted"));
        return { ok: true as const };
      }
      case "deleteAllExpenses": {
        deleteAllExpenses();
        toast.success(t("toastExpensesDeleted"));
        return { ok: true as const };
      }
      case "createBudget": {
        const name = parseName(data.get("newBudget"));
        const amount = parseAmount(data.get("newBudgetAmount"));
        if (amount == null) throw new Error(t("errAmount"));
        createBudget(name, amount);
        toast.success(t("toastBudgetCreated"));
        return { ok: true as const };
      }
      case "createExpense": {
        const name = parseName(data.get("newExpense"));
        const amount = parseAmount(data.get("newExpenseAmount"));
        if (amount == null) throw new Error(t("errAmount"));
        const budgetId = data.get("newExpenseBudget");
        if (typeof budgetId !== "string") throw new Error(t("errBudgetMissing"));
        createExpense(name, amount, budgetId);
        toast.success(t("toastExpenseCreated", { name }));
        return { ok: true as const };
      }
      case "deleteExpense": {
        const id = data.get("expenseId");
        if (typeof id === "string") deleteExpense(id);
        toast.success(t("toastExpenseDeleted"));
        return { ok: true as const };
      }
      default:
        return null;
    }
  } catch (e) {
    return fail(e);
  }
}

export function deleteBudgetAction({ params }: ActionFunctionArgs) {
  try {
    if (params.id) deleteBudgetAndExpenses(params.id);
    toast.success(t("toastBudgetDeleted"));
  } catch (e) {
    fail(e);
  }
  return redirect("/");
}

export function deleteUserAction() {
  deleteAllData();
  toast.success(t("toastUserDeleted"));
  return redirect("/");
}
