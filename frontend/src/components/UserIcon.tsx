import React from "react";
import { RiUserLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import { User } from "../types/users";
import Sep from "./Sep";

const UserIcon = () => {
  const [showTooltip, setShowTooltip] = React.useState<boolean>(false);
  const storedUser: User | null = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null;

  return (
    <div
      className="size-12 rounded-full bg-primary relative flex justify-center items-center
        text-white"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <Link to={"/account"}>
        <RiUserLine className="text-xl" />
      </Link>
      <div
        className={`tooltip absolute z-50 bg-black rounded-lg text-sm py-2 top-[105%] ${
          !showTooltip && "hidden"
        } flex flex-col items-center`}
      >
        <span className="absolute border-solid border-4 border-b-black border-transparent bottom-full left-1/2 -translate-x-1/2"></span>
        <span className="block w-full px-2 text-center">
          {storedUser?.name}
        </span>
        <Sep className="bg-primary-700 my-2" />
        <Link
          to={"/account"}
          className="text-nowrap hover:bg-primary-700 block w-full px-4 py-2 text-center"
        >
          حسابي
        </Link>
        <Link
          to={"/logout"}
          className="text-nowrap hover:bg-primary-700 block w-full px-4 py-2 text-center"
        >
          تسجيل خروج
        </Link>
      </div>
    </div>
  );
};

export default UserIcon;
