import Auth from "../../pages/auth/page";
import Home from "../../pages/home/page";
import AuthLayout from "./../../components/layouts/auth/index";

const routes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "auth",       // پِرِنت برای /auth
    element: <AuthLayout />,
    children: [
      {
        path: ":method",    // فرزند: /auth/:method
        element: <Auth />
      }
    ]
  }

];

export default routes;
