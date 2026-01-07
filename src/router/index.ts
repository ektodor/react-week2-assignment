// src/router/index.ts
import Layout from "@/Layout";
import DashboardPage from "@/pages/Dashboard";
import LoginPage from "@/pages/Login";
import NotFoundPage from "@/pages/NotFound";
import axios from "axios";
import { redirect } from "react-router";
const routes = [
  {
    path: "/",
    Component: Layout,
    middleware: [authMiddleware],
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

async function authMiddleware({
  unstable_pattern: path,
}: {
  unstable_pattern: string;
}) {
  const { VITE_BASE_URL } = import.meta.env;
  const token = document.cookie.replace(
    /(?:(?:^|.*;\s*)token\s*=\s*([^;]*).*$)|^.*$/,
    "$1"
  );

  axios.defaults.headers.common.Authorization = token;
  try {
    if (!token) {
      axios.defaults.headers.common.Authorization = "";
      throw Error;
    }
    await axios.post(`${VITE_BASE_URL}/api/user/check`, {});
    if (path === "/") {
      return redirect("/dashboard");
    }
    console.log("已是登入狀態！！");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    if (path !== "/") {
      alert("需要重新登入喔！！！");

      return redirect("/");
    }
  }
}

export default routes;
