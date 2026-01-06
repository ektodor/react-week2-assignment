// src/router/index.ts
import Layout from "@/Layout";
import DashboardPage from "@/pages/Dashboard";
import LoginPage from "@/pages/Login";
import NotFoundPage from "@/pages/NotFound";
const routes = [
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: LoginPage,
      },
      {
        path: "dashboard",
        Component: DashboardPage,
      },
    ],
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
];

export default routes;
