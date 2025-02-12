import React from "react";
import AccountDetails from "../components/AccountDetails";
import Sep from "../components/Sep";
import ChangePassword from "../components/ChangePassword";

const Account = () => {
  return (
    <div className="p-7 lg:py-10 max-w-7xl m-auto">
      <AccountDetails />
      <Sep className="my-12" />
      <ChangePassword />
    </div>
  );
};

export default Account;
