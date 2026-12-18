import { Toaster } from "react-hot-toast";
import { createBrowserRouter, redirect, RouterProvider } from "react-router-dom";
import {
  budgetLoader,
  budgetsLoader,
  dashboardLoader,
  deleteBudgetAction,
  deleteUserAction,
  expensesLoader,
  formAction,
  layoutLoader,
  settingsLoader,
} from "./actions";
import { useLang } from "./i18n";
import MainPage from "./layout/Main";
import BudgetPage from "./pages/Budget";
import DashboardPage from "./pages/Dashboard";
import ErrorPage from "./pages/Error";
import BudgetsPage from "./pages/Budgets";
import ExpensesPage from "./pages/Expenses";
import SettingsPage from "./pages/Settings";
import { ConfirmProvider } from "./components/ConfirmDialog";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
    loader: layoutLoader,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <DashboardPage />, loader: dashboardLoader, action: formAction, errorElement: <ErrorPage /> },
      { path: "budgets", element: <BudgetsPage />, loader: budgetsLoader, action: formAction, errorElement: <ErrorPage /> },
      { path: "settings", element: <SettingsPage />, loader: settingsLoader, action: formAction, errorElement: <ErrorPage /> },
      // The stats page became the dashboard.
      { path: "stats", loader: () => redirect("/") },
      { path: "expenses", element: <ExpensesPage />, loader: expensesLoader, action: formAction, errorElement: <ErrorPage /> },
      {
        path: "budget/:id",
        element: <BudgetPage />,
        loader: budgetLoader,
        action: formAction,
        errorElement: <ErrorPage />,
        children: [{ path: "delete", action: deleteBudgetAction }],
      },
      { path: "logout", action: deleteUserAction },
    ],
  },
]);

function App() {
  // Re-render everything (numbers, dates, text) when the language changes.
  const lang = useLang();
  return (
    <div className="App" key={lang}>
      <ConfirmProvider>
        <RouterProvider router={router} />
      </ConfirmProvider>
      <Toaster position="top-center" toastOptions={{ style: { fontSize: "15px", fontWeight: "normal" } }} />
    </div>
  );
}

export default App;
