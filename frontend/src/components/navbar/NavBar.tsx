import React, { useRef } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { HiOutlineX } from "react-icons/hi";
import { Link, NavLink, useLocation } from "react-router-dom";
import NavMenu from "./NavMenu";
import { User } from "../../types/users";
import UserIcon from "../UserIcon";

export const navlinks = [
  {
    url: "/",
    title: "الرئيسية",
  },
  {
    url: "/class/1",
    title: "الصف الأول",
  },
  {
    url: "/class/2",
    title: "الصف الثانى",
  },
  {
    url: "/class/3",
    title: "الصف الثالث",
  },
];

const NavBar: React.FC = () => {
  const [menuOpen, setMenuOpen] = React.useState<boolean>(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const storedUser: User | null = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null;
  const isRegister =
    location.pathname === "/login" || location.pathname === "/signup";

  React.useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (navRef && !navRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.body.addEventListener("click", handleClick);

    return () => {
      document.body.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <nav
      className="flex px-7 py-2 items-center justify-between bg-gray-300
        md:px-15 md:py-6 lg:px-20 relative
        "
    >
      <Link to={"/"} className="logo inline-block">
        <img src="./LOGO.png" className="w-20" alt="رشدي" />
        {/* <h1 className="font-bold text-3xl"></h1> */}
      </Link>
      <ul className="links flex gap-x-2 md:gap-x-5 max-sm:hidden items-center">
        {navlinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.url}
            className={({ isActive }) =>
              isActive ? "underline" : "hover:underline"
            }
          >
            {link.title}
          </NavLink>
        ))}
      </ul>
      {!isRegister && (
        <div className="register max-sm:hidden">
          {storedUser ? (
            <UserIcon />
          ) : (
            <>
              <Link
                to={"/login"}
                className="inline-block hover:underline font-bold me-2 lg:me-4"
              >
                تسجيل دخول
              </Link>
              <Link
                to={"/signup"}
                className="bg-yellow-400 px-2 md:px-4 lg:px-7 py-1 rounded-lg hover:bg-yellow-300"
              >
                إنشاء حساب
              </Link>
            </>
          )}
        </div>
      )}

      {/* small screens */}
      <div className="menu sm:hidden" ref={navRef}>
        <HiOutlineX
          className={`text-3xl cursor-pointer ${!menuOpen && "hidden"}`}
          onClick={() => {
            setMenuOpen(!menuOpen);
          }}
        />
        <AiOutlineMenu
          className={`text-3xl cursor-pointer ${menuOpen && "hidden"}`}
          onClick={() => {
            setMenuOpen(!menuOpen);
          }}
        />
        <div id="nav-menu">
          <NavMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
