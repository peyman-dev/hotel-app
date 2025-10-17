import { ArrowLeft, User } from "lucide-react";
import React, { memo } from "react";
import { Link } from "react-router-dom";

const LoginOrSignup = () => {
  return (
    <div className="ic gap-4">
      <Link
        to={"/auth/login"}
        className="lg:px-6 px-3 py-2.5 ic gap-2 text-primary-900 font-IranSans-DemiBold duration-150 hover:bg-primary-900 hover:text-white text-sm rounded-lg border-2 border-primary-900"
      >
        <User size={16} className="text-black!" />
        <span className="hidden invisible lg:inline-block lg:visible">ورود یا عضویت</span>
      </Link>
      <Link className="ic text-sm px-4 py-2.5 rounded-lg bg-secondary-900 text-white  gap-2">
        <span>مشاوره رایگان</span>
        <span>
          <ArrowLeft className="rotate-45" />
        </span>
      </Link>
    </div>
  );
};

export default memo(LoginOrSignup);
