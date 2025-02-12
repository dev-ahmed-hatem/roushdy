import { RouteObject } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Class from "./pages/Class";
import Lesson from "./pages/Lesson";
import Account from "./pages/Account";
import UserProvider from "./providers/UserProvider";
import Logout from "./pages/Logout";
import ActivationCodes from "./pages/ActivationCodes";

type TitledRouteObject = RouteObject & {
  title?: string;
  name?: string;
  children?: TitledRouteObject[];
};

const Routes: TitledRouteObject[] = [
  {
    title: "الرئيسية",
    name: "home",
    path: "/",
    element: <Home />,
    errorElement: <NotFound />,
    children: [
      {
        name: "class",
        path: "/class/:classNo",
        element: <Class />,
        children: [
          {
            name: "lesson",
            path: "/class/:classNo/lesson/:slug",
            element: (
              <UserProvider>
                <Lesson />
              </UserProvider>
            ),
          },
          {
            name: "activation-codes",
            path: "/class/:classNo/lesson/:slug/activation-codes",
            element: (
              <UserProvider>
                <ActivationCodes />
              </UserProvider>
            ),
          },
        ],
      },
      {
        name: "account",
        path: "/account",
        element: (
          <UserProvider>
            <Account />
          </UserProvider>
        ),
      },
    ],
  },
  {
    title: "تسجيل دخول",
    name: "login",
    path: "/login",
    element: <Login />,
    errorElement: <NotFound />,
  },
  {
    title: "إنشاء حساب",
    name: "sign up",
    path: "/signup",
    element: <SignUp />,
    errorElement: <NotFound />,
  },
  {
    title: "تسجيل خروج",
    name: "logout",
    path: "/logout",
    element: <Logout />,
    errorElement: <NotFound />,
  },
];

export default Routes;
