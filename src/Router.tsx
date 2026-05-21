
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Welcome from "./pages/auth/Welcome";
import SignUp from "./pages/auth/SignUp";
import Login from "./pages/auth/Login";
import ChildLogin from "./pages/auth/ChildLogin";
import ParentDashboard from "./pages/parent/ParentDashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Welcome />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/child-login",
    element: <ChildLogin />,
  },
  {
    path: "/parent-dashboard",
    element: <ParentDashboard />
  }
]);

export const Router = () => <RouterProvider router={router} />;
