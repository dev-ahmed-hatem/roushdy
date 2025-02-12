import { FC, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navlinks } from "./NavBar";

const NavMenu: FC<{ menuOpen: boolean; setMenuOpen: Function }> = ({
  menuOpen,
  setMenuOpen,
}) => {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const isRegister =
    location.pathname === "/login" || location.pathname === "/signup";

  const storedUser = localStorage.getItem("user");

  useEffect(() => {
    if (menuRef.current) {
      if (menuOpen) {
        menuRef.current.style.height = menuRef.current.scrollHeight + "px";
      } else {
        menuRef.current.style.height = "0";
      }
    }
  }, [menuOpen]);

  return (
    <div
      ref={menuRef}
      className="absolute z-50 top-full right-0 w-full bg-gray-300 overflow-hidden sm:hidden"
    >
      <ul className="w-full">
        {navlinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.url}
            className={({ isActive }) =>
              `w-full text-xl h-10 mb-2 flex items-center justify-center ${
                isActive && " bg-primary-300 underline"
              }`
            }
            onClick={() => {
              setMenuOpen(false);
            }}
          >
            {link.title}
          </NavLink>
        ))}
      </ul>

      {!isRegister && (
        <div
          className="register flex justify-center flex-col items-center gap-y-1 text-lg font-bold
            text-white py-3"
        >
          {storedUser ? (
            <>
              <Link
                to={"/account"}
                className="h-12 flex justify-center items-center bg-primary-600 w-full"
                onClick={() => {
                  setMenuOpen(false);
                }}
              >
                حسابي
              </Link>
              <Link
                to={"/logout"}
                className="text-primary-600 underline"
                onClick={() => {
                  setMenuOpen(false);
                }}
              >
                تسجيل خروج
              </Link>
            </>
          ) : (
            <>
              <Link
                to={"/login"}
                className="h-12 flex justify-center items-center bg-primary-600 w-full"
              >
                تسجيل دخول
              </Link>
              <Link
                to={"/signup"}
                className="h-12 flex justify-center items-center bg-primary-600 w-full"
              >
                إنشاء حساب
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default NavMenu;
