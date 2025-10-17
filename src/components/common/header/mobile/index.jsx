import React, { memo } from "react";
import Logo from "../desktop/elements/logo";
import LoginOrSignup from "../desktop/elements/login-or-signup";

const MobileNavigation = () => {
  return <nav className="h-16 lg:hidden lg:invisible between bg-white border-b border-neutral-300 px-4">
    <Logo />
    <div>
        <LoginOrSignup />
    </div>
  </nav>;
};

export default memo(MobileNavigation);
