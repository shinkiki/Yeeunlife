import { Navigate, createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { DataProvider } from "./context/DataContext";
import Home from "./pages/Home";
import Company from "./pages/Company";
import Service from "./pages/Service";
import Products from "./pages/Products";
import Directors from "./pages/Directors";
import Burial from "./pages/Burial";
import Inquiry from "./pages/Inquiry";
import Admin from "./pages/Admin";

const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
const adminEnabled = import.meta.env.DEV;

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: (
        <DataProvider>
          <Layout />
        </DataProvider>
      ),
      children: [
        { index: true, element: <Home /> },
        { path: "company", element: <Company /> },
        { path: "service", element: <Service /> },
        { path: "products", element: <Products /> },
        { path: "directors", element: <Directors /> },
        { path: "burial", element: <Burial /> },
        { path: "inquiry", element: <Inquiry /> },
        { path: "admin", element: adminEnabled ? <Admin /> : <Navigate to="/" replace /> },
      ],
    },
  ],
  {
    basename: baseUrl || undefined,
  }
);
