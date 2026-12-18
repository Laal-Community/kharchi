import { beforeEach, describe, expect, it } from "vitest";
import {
  calculateSpentByBudget,
  computeStats,
  formatCurrency,
  createBudget,
  createExpense,
  deleteAllData,
  deleteBudgetAndExpenses,
  getBudgets,
  getExpenses,
  getUserName,
  parseAmount,
  parseName,
  setUserName,
} from "../src/helper";

beforeEach(() => localStorage.clear());

describe("parseAmount", () => {
  it("reads Persian, Arabic and Latin digits", () => {
    expect(parseAmount("۱۲۵۰")).toBe(1250);
    expect(parseAmount("٣٤٫٥")).toBe(34.5);
    expect(parseAmount("1,500.25")).toBe(1500.25);
  });
  it("rejects zero, negatives, exponents, junk and huge values", () => {
    for (const v of ["", "0", "-5", "1e5", "abc", "12.345", "Infinity", "9999999999999"]) expect(parseAmount(v)).toBeNull();
    expect(parseAmount(null)).toBeNull();
  });
});

describe("parseName", () => {
  it("trims and collapses spaces", () => expect(parseName("  نان   خشک ")).toBe("نان خشک"));
  it("rejects empty and too long names", () => {
    expect(() => parseName("   ")).toThrow();
    expect(() => parseName("x".repeat(61))).toThrow();
  });
});

describe("storage", () => {
  it("creates budgets and expenses and totals them", () => {
    createBudget("سودا", 5000);
    const [b] = getBudgets();
    createExpense("نان", 50, b.id);
    createExpense("برنج", 700, b.id);
    expect(calculateSpentByBudget(b.id)).toBe(750);
  });

  it("refuses duplicate budget names, ignoring case", () => {
    createBudget("Rent", 100);
    expect(() => createBudget("rent", 200)).toThrow();
  });

  it("refuses an expense for a budget that does not exist", () => {
    expect(() => createExpense("x", 1, "missing")).toThrow();
  });

  it("deleting a budget removes its expenses", () => {
    createBudget("a", 10);
    createBudget("b", 10);
    const [a, b] = getBudgets();
    createExpense("x", 1, a.id);
    createExpense("y", 1, b.id);
    deleteBudgetAndExpenses(a.id);
    expect(getBudgets().map((x) => x.id)).toEqual([b.id]);
    expect(getExpenses().map((x) => x.budgetId)).toEqual([b.id]);
  });

  it("deleting the account removes all data", () => {
    setUserName("Homa");
    createBudget("a", 10);
    deleteAllData();
    expect(getUserName()).toBeNull();
    expect(getBudgets()).toEqual([]);
    expect(localStorage.length).toBe(0);
  });

  it("survives broken or tampered storage", () => {
    localStorage.setItem("kharchi:budgets", "{not json");
    expect(getBudgets()).toEqual([]);
    localStorage.setItem(
      "kharchi:budgets",
      JSON.stringify([{ id: "ok-1", name: "ok", amount: 5 }, { id: "<img>", name: "x", amount: 5 }, { id: "a", name: "y", amount: -1 }, null])
    );
    expect(getBudgets().map((b) => b.id)).toEqual(["ok-1"]);
  });

  it("moves data saved under the old Bugify keys", () => {
    localStorage.setItem("userName", JSON.stringify("Ali"));
    localStorage.setItem("budgets", JSON.stringify([{ id: "b1", name: "n", amount: 3 }]));
    expect(getUserName()).toBe("Ali");
    expect(getBudgets()).toHaveLength(1);
    expect(localStorage.getItem("userName")).toBeNull();
  });
});

describe("stats", () => {
  it("totals per budget, per month and finds the largest expense", () => {
    createBudget("a", 1000);
    createBudget("b", 500);
    const [a, b] = getBudgets();
    createExpense("x", 100, a.id);
    createExpense("y", 700, b.id);
    const s = computeStats(getBudgets(), getExpenses());
    expect(s.spent).toBe(800);
    expect(s.total).toBe(1500);
    expect(s.largest?.name).toBe("y");
    expect(s.byBudget[0].budget.id).toBe(b.id);
    expect(s.byMonth).toHaveLength(6);
    expect(s.thisMonth).toBe(800);
  });

  it("writes amounts with the word Afghani, not the sign", () => {
    expect(formatCurrency(5000)).toBe("۵٬۰۰۰ افغانی");
  });
});
