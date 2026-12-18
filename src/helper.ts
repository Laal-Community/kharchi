import { locale, t } from "./i18n";
import type { BudgetType, ExpenseType } from "./types";

// ---------- Limits ----------
export const MAX_NAME = 60;
export const MAX_AMOUNT = 1e12;

const KEYS = {
  user: "kharchi:userName",
  budgets: "kharchi:budgets",
  expenses: "kharchi:expenses",
} as const;

// Keys used by the app before the rename (Bugify). Moved once, then removed.
const OLD_KEYS = { user: "userName", budgets: "budgets", expenses: "expenses" } as const;

// ---------- Validation ----------
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isAmount = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v > 0 && v <= MAX_AMOUNT;
const isName = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0 && v.length <= MAX_NAME;
const isId = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9-]{1,64}$/.test(v);
const isTime = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v >= 0;
const isColor = (v: unknown): v is string => typeof v === "string" && /^\d{1,4} \d{1,3}% \d{1,3}%$/.test(v);

function toBudget(v: unknown): BudgetType | null {
  if (!isObj(v) || !isId(v.id) || !isName(v.name) || !isAmount(v.amount)) return null;
  return {
    id: v.id,
    name: v.name,
    amount: v.amount,
    color: isColor(v.color) ? v.color : "158 64% 32%",
    createdAt: isTime(v.createdAt) ? v.createdAt : 0,
  };
}

function toExpense(v: unknown): ExpenseType | null {
  if (!isObj(v) || !isId(v.id) || !isName(v.name) || !isAmount(v.amount) || !isId(v.budgetId)) return null;
  return { id: v.id, name: v.name, amount: v.amount, budgetId: v.budgetId, createdAt: isTime(v.createdAt) ? v.createdAt : 0 };
}

// ---------- Storage ----------
// Everything stays in this browser's localStorage. Reads never throw: broken or tampered data is ignored
// item by item instead of crashing the app.
function readRaw(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error(t("errStorage"));
  }
}

function remove(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* storage unavailable */
  }
}

function migrate() {
  try {
    (Object.keys(KEYS) as (keyof typeof KEYS)[]).forEach((k) => {
      const old = localStorage.getItem(OLD_KEYS[k]);
      if (old != null && localStorage.getItem(KEYS[k]) == null) localStorage.setItem(KEYS[k], old);
      if (old != null) localStorage.removeItem(OLD_KEYS[k]);
    });
  } catch {
    /* storage unavailable */
  }
}

export function getUserName(): string | null {
  migrate();
  const v = readRaw(KEYS.user);
  return isName(v) ? v : null;
}

export function getBudgets(): BudgetType[] {
  migrate();
  const v = readRaw(KEYS.budgets);
  return Array.isArray(v) ? v.map(toBudget).filter((b): b is BudgetType => b !== null) : [];
}

export function getExpenses(): ExpenseType[] {
  migrate();
  const v = readRaw(KEYS.expenses);
  return Array.isArray(v) ? v.map(toExpense).filter((e): e is ExpenseType => e !== null) : [];
}

export function getBudget(id: string): BudgetType | null {
  return getBudgets().find((b) => b.id === id) ?? null;
}

export function getExpensesOf(budgetId: string): ExpenseType[] {
  return getExpenses().filter((e) => e.budgetId === budgetId);
}

// ---------- Input parsing ----------
/** Reads Persian, Arabic and Latin digits and separators. Returns null when not a valid positive amount. */
export function parseAmount(v: FormDataEntryValue | null | undefined): number | null {
  if (typeof v !== "string") return null;
  const s = v
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/٫/g, ".")
    .replace(/[٬,،\s]/g, "");
  if (!/^\d+(\.\d{0,2})?$/.test(s)) return null;
  const n = Number(s);
  return isAmount(n) ? n : null;
}

/** Trims and checks a name from a form. Throws a translated error when invalid. */
export function parseName(v: FormDataEntryValue | null | undefined): string {
  const s = typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "";
  if (!s || s.length > MAX_NAME) throw new Error(t("errName", { max: MAX_NAME }));
  return s;
}

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

// ---------- Actions ----------
export function setUserName(name: string) {
  write(KEYS.user, name);
}

export function createBudget(name: string, amount: number) {
  const budgets = getBudgets();
  const key = name.toLocaleLowerCase();
  if (budgets.some((b) => b.name.toLocaleLowerCase() === key)) throw new Error(t("errDuplicateBudget"));
  const budget: BudgetType = {
    id: newId(),
    name,
    amount,
    createdAt: Date.now(),
    color: `${(budgets.length * 34) % 360} 65% 50%`,
  };
  write(KEYS.budgets, [...budgets, budget]);
}

export function createExpense(name: string, amount: number, budgetId: string) {
  if (!getBudget(budgetId)) throw new Error(t("errBudgetMissing"));
  const expense: ExpenseType = { id: newId(), name, amount, budgetId, createdAt: Date.now() };
  write(KEYS.expenses, [...getExpenses(), expense]);
}

export function deleteExpense(id: string) {
  write(KEYS.expenses, getExpenses().filter((e) => e.id !== id));
}

export function deleteBudgetAndExpenses(id: string) {
  write(KEYS.budgets, getBudgets().filter((b) => b.id !== id));
  write(KEYS.expenses, getExpenses().filter((e) => e.budgetId !== id));
}

export function deleteAllExpenses() {
  write(KEYS.expenses, []);
}

/** Everything the app keeps, as a JSON backup the user can download. */
export function exportData() {
  return JSON.stringify(
    { app: "kharchi", version: 1, exportedAt: new Date().toISOString(), userName: getUserName(), budgets: getBudgets(), expenses: getExpenses() },
    null,
    2
  );
}

/** Removes the name, every budget and every expense from this device. */
export function deleteAllData() {
  Object.values(KEYS).forEach(remove);
  Object.values(OLD_KEYS).forEach(remove);
}

// ---------- Totals and formatting ----------
export const calculateSpentByBudget = (budgetId: string) =>
  getExpensesOf(budgetId).reduce((acc, e) => acc + e.amount, 0);

/** Amount in Afghani, written out ("۵٬۰۰۰ افغانی") instead of the ؋ sign. */
export const formatNumber = (amt: number) => amt.toLocaleString(locale(), { maximumFractionDigits: 2 });
export const formatCurrency = (amt: number) => `${formatNumber(amt)} ${t("afn")}`;

export const formatPercentage = (amt: number) =>
  amt.toLocaleString(locale(), { style: "percent", minimumFractionDigits: 0 });

export const formatDate = (epoch: number) =>
  new Date(epoch).toLocaleDateString(locale(), { year: "numeric", month: "short", day: "numeric" });

// ---------- Stats ----------
const monthKeyFmt = new Intl.DateTimeFormat("en-u-ca-persian-nu-latn", { year: "numeric", month: "numeric" });

/** Solar Hijri year and month of a timestamp, e.g. { y: 1405, m: 9 }. */
export function hijriMonth(epoch: number) {
  const parts = monthKeyFmt.formatToParts(new Date(epoch));
  const y = Number(parts.find((p) => p.type === "year")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "month")?.value ?? 0);
  return { y, m };
}

export function monthLabel(epoch: number) {
  return new Date(epoch).toLocaleDateString(`${locale()}-u-ca-persian`, { month: "long" });
}

export type Stats = {
  total: number;
  spent: number;
  count: number;
  average: number;
  largest: ExpenseType | null;
  thisMonth: number;
  lastMonth: number;
  byBudget: { budget: BudgetType; spent: number }[];
  byMonth: { key: string; label: string; spent: number }[];
};

/** Totals for the stats page: per budget, per Solar Hijri month (last six), largest expense, this vs last month. */
export function computeStats(budgets: BudgetType[], expenses: ExpenseType[], now = Date.now()): Stats {
  const ids = new Map(budgets.map((b) => [b.id, b]));
  const live = expenses.filter((e) => ids.has(e.budgetId));
  const spent = live.reduce((a, e) => a + e.amount, 0);

  const byBudget = budgets
    .map((budget) => ({ budget, spent: live.filter((e) => e.budgetId === budget.id).reduce((a, e) => a + e.amount, 0) }))
    .sort((a, b) => b.spent - a.spent);

  const cur = hijriMonth(now);
  const months: { key: string; label: string; spent: number }[] = [];
  for (let k = 5; k >= 0; k--) {
    let y = cur.y;
    let m = cur.m - k;
    while (m < 1) {
      m += 12;
      y -= 1;
    }
    months.push({ key: `${y}-${m}`, label: "", spent: 0 });
  }
  const index = new Map(months.map((x, i) => [x.key, i]));
  for (const e of live) {
    const { y, m } = hijriMonth(e.createdAt);
    const i = index.get(`${y}-${m}`);
    if (i != null) {
      months[i].spent += e.amount;
      if (!months[i].label) months[i].label = monthLabel(e.createdAt);
    }
  }
  // Label months that had no spending: step back from now about 30 days per month.
  months.forEach((x, i) => {
    if (!x.label) x.label = monthLabel(now - (5 - i) * 30.44 * 864e5);
  });

  const largest = live.reduce<ExpenseType | null>((a, e) => (!a || e.amount > a.amount ? e : a), null);
  return {
    total: budgets.reduce((a, b) => a + b.amount, 0),
    spent,
    count: live.length,
    average: live.length ? spent / live.length : 0,
    largest,
    thisMonth: months[5].spent,
    lastMonth: months[4].spent,
    byBudget,
    byMonth: months,
  };
}
