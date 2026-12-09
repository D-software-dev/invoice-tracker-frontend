// import { BrowserRouter, Route, Routes } from "react-router-dom";
import Invoices from "./pages/Invoices";
import InvoiceDetail from "./pages/InvoiceDetail";
import "./App.css";
import MainLayout from "./components/layout/MainLayout/MainLayout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorPage from "./pages/InvoiceError";
import invoiceDetailLoader from "./utils/invoiceDetailLoader";
import { useState } from "react";
import ThemeContext from "./utils/contexts/themes";
import Home from "./pages/Home";
// import NewInvoiceModal from "./components/forms/NewInvoiceModal/NewInvoiceModal";

// Define your router and its data loaders
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />, // Usually a wrapper with a header/footer and an <Outlet />
    ErrorBoundary: ErrorPage,
  },
  {
    path: "invoices",
    element: <MainLayout />,
    ErrorBoundary: ErrorPage, // Global safety net for route errors

    children: [
      {
        index: true,
        element: <Invoices />,
        HydrateFallback: () => null, // Optional: Define a fallback for hydration if needed
        // ErrorBoundary: ErrorPage, // Optional: Define a specific error boundary for this route
      },
      {
        path: ":id",
        element: <InvoiceDetail />,
        loader: invoiceDetailLoader, // Use the loader for this route
        ErrorBoundary: ErrorPage, // Optional: Define a specific error boundary for this route
      },
      {
        // Wildcard fallback to catch missing paths and issue a 404
        path: "*",
        element: null,
        loader: () => {
          throw new Response("Not Found", { status: 404 });
        },
      },
    ],
  },
]);

const THEMES = ["light", "dark"];

function App() {
  // return (
  //   <BrowserRouter>
  //     <Routes>
  //       <Route path="/" element={<h1>Home page</h1>} />
  //       <Route path="/invoices" element={<MainLayout />}>
  //         <Route index element={<Invoices />} />
  //         <Route path="/invoices/:id" element={<InvoiceDetail />} />
  //       </Route>
  //     </Routes>
  //   </BrowserRouter>
  // );
  const [theme, setTheme] = useState(() => {
    return (
      localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)") ? "dark" : "light")
    );
  });

  // console.log(
  //   localStorage.getItem("theme"),
  //   window.matchMedia("(prefers-color-scheme: dark)") ? "dark" : "light",
  // );

  const cycleTheme = () => {
    const nextIndex = (THEMES.indexOf(theme) + 1) % THEMES.length;
    setTheme(THEMES[nextIndex]);
    localStorage.setItem("theme", THEMES[nextIndex]);
  };
  return (
    <ThemeContext.Provider value={{ theme, cycleTheme }}>
      <RouterProvider router={router} />
    </ThemeContext.Provider>
  );
}

export default App;
