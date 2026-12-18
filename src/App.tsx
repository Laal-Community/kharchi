import { Toaster } from "react-hot-toast";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  budgetLoader,
  dashboardLoader,
  deleteBudgetAction,
  deleteUserAction,
  expensesLoader,
  formAction,
  layoutLoader,
} from "./actions";
import { useLang } from "./i18n";
import MainPage from "./layout/Main";
import BudgetPage from "./pages/Budget";
import DashboardPage from "./pages/Dashboard";
import ErrorPage from "./pages/Error";
import ExpensesPage from "./pages/Expenses";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
    loader: layoutLoader,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <DashboardPage />, loader: dashboardLoader, action: formAction, errorElement: <ErrorPage /> },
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
      <RouterProvider router={router} />
      <Toaster position="top-center" toastOptions={{ style: { fontSize: "15px", fontWeight: "normal" } }} />
    </div>
  );
}

export default App;
