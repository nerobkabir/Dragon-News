import { createBrowserRouter } from "react-router-dom";
import Root from "../page/Root";
import Home from "../page/Home";
import Categories from "../component/Categories";
import CategoryDetails from "../component/CategoryDetails";
import Login from "../page/Login";
import Register from "../page/Register";
import AuthLayout from "../page/AuthLayout";
import PrivateRoute from "../PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: (
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        ),
        children: [
          {
            path: "data/:id",
            element: <CategoryDetails />,
            loader: async () => {
              const res = await fetch("/news.json");
              const data = await res.json();
              return data;
            },
          },
        ],
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/register",
        element: <Register />,
      },
    ],
  },
]);
