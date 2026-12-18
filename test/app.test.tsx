import { act } from "react";
import { createRoot } from "react-dom/client";
import { it, expect, vi } from "vitest";
import { setLang } from "../src/i18n";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const tick = () => new Promise((r) => setTimeout(r, 80));
it("renders the dashboard in Persian and Pashto, a budget page and a missing budget", async () => {
  localStorage.clear();
  localStorage.setItem("kharchi:userName", JSON.stringify("همایون"));
  localStorage.setItem("kharchi:budgets", JSON.stringify([{ id: "b1", name: "سودا", amount: 5000, color: "0 65% 50%", createdAt: 1 }]));
  localStorage.setItem("kharchi:expenses", JSON.stringify([{ id: "e1", name: "نان", amount: 5050, budgetId: "b1", createdAt: 2 }, { id: "e2", name: "orphan", amount: 5, budgetId: "zz", createdAt: 3 }]));
  const { default: App } = await import("../src/App");
  const el = document.createElement("div"); document.body.append(el);
  const root = createRoot(el);
  await act(async () => { root.render(<App />); await tick(); });
  expect(el.textContent).toContain("خوش آمدی،همایون");
  expect(el.textContent).toContain("بیشتر از بودجه");
  await act(async () => { setLang("ps"); await tick(); });
  expect(el.textContent).toContain("ښه راغلئ،همایون");
  await act(async () => { setLang("fa"); await tick(); });
  const link = [...el.querySelectorAll("a")].find(a => a.getAttribute("href") === "/budget/b1")!;
  await act(async () => { link.click(); await tick(); });
  expect(el.textContent).toContain("حذف بودجه");
  const before = document.documentElement.dataset.theme;
  await act(async () => {
    (el.querySelector(".theme-btn") as HTMLButtonElement).click();
    await tick();
  });
  expect(document.documentElement.dataset.theme).not.toBe(before);
  expect(localStorage.getItem("kharchi:theme")).toBe(document.documentElement.dataset.theme);
  window.history.pushState({}, "", "/budget/nope");
  await act(async () => { window.dispatchEvent(new PopStateEvent("popstate")); await tick(); });
  expect(el.textContent).toContain("این بودجه پیدا نشد.");
  await act(async () => root.unmount());
});

it("creates a budget on the budgets page and an expense on the expenses page", async () => {
  localStorage.clear();
  localStorage.setItem("kharchi:userName", JSON.stringify("همایون"));
  window.history.pushState({}, "", "/budgets");
  vi.resetModules();
  const { default: App } = await import("../src/App");
  const el = document.createElement("div");
  document.body.append(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(<App />);
    await tick();
  });
  const fill = (id: string, v: string) => {
    (el.querySelector(`#${id}`) as HTMLInputElement).value = v;
  };
  fill("newBudget", "کرایه");
  fill("newBudgetAmount", "۸۰۰۰");
  await act(async () => {
    (el.querySelector("#newBudget") as HTMLInputElement).form!.requestSubmit();
    await tick();
    await tick();
  });
  expect(JSON.parse(localStorage.getItem("kharchi:budgets")!)).toHaveLength(1);
  expect(el.textContent).toContain("کرایه");
  expect(el.textContent).toContain("۸٬۰۰۰ افغانی");

  const link = el.querySelector('.nav-links a[href="/expenses"]') as HTMLAnchorElement;
  await act(async () => {
    link.click();
    await tick();
  });
  fill("newExpense", "برق");
  fill("newExpenseAmount", "1200");
  await act(async () => {
    (el.querySelector("#newExpense") as HTMLInputElement).form!.requestSubmit();
    await tick();
    await tick();
  });
  expect(JSON.parse(localStorage.getItem("kharchi:expenses")!)).toHaveLength(1);
  expect(el.textContent).toContain("برق");

  const dash = el.querySelector('.nav-links a[href="/"]') as HTMLAnchorElement;
  await act(async () => {
    dash.click();
    await tick();
  });
  expect(el.textContent).toContain("۱٬۲۰۰ افغانی");
  expect(el.querySelectorAll(".col")).toHaveLength(6);

  // Settings: rename, then delete the budget through our own dialog (never window.confirm).
  const nativeConfirm = vi.spyOn(window, "confirm");
  const settings = el.querySelector('.nav-links a[href="/settings"]') as HTMLAnchorElement;
  await act(async () => {
    settings.click();
    await tick();
  });
  const nameInput = el.querySelector('input[name="userName"]') as HTMLInputElement;
  nameInput.value = "هما";
  await act(async () => {
    nameInput.form!.requestSubmit();
    await tick();
    await tick();
  });
  expect(JSON.parse(localStorage.getItem("kharchi:userName")!)).toBe("هما");

  const del = [...el.querySelectorAll(".set-list button")][0] as HTMLButtonElement;
  await act(async () => {
    del.click();
    await tick();
  });
  expect(document.querySelector('[role="alertdialog"]')).not.toBeNull();
  await act(async () => {
    (document.querySelector(".modal .btn--danger") as HTMLButtonElement).click();
    await tick();
    await tick();
  });
  expect(document.querySelector('[role="alertdialog"]')).toBeNull();
  expect(JSON.parse(localStorage.getItem("kharchi:budgets")!)).toHaveLength(0);
  expect(JSON.parse(localStorage.getItem("kharchi:expenses")!)).toHaveLength(0);
  expect(nativeConfirm).not.toHaveBeenCalled();
  await act(async () => root.unmount());
});
