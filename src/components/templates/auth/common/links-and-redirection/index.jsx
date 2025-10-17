import React from "react";
import { Link } from "react-router-dom";
import { getAuthMethod } from "../../../../../core/lib/utils";

const LinksAndRedirection = () => {
  const authMethod = getAuthMethod();
  const isLogin = authMethod == "login";

  return (
    <>
      <div className="text-xs flex items-center justify-center mt-10 gap-1">
        <span>
            {isLogin ? "حساب کاربری ندارید؟" : "حساب کاربری دارید؟"}
        </span>
        <Link
          to={isLogin ? "/auth/register" : "/auth/login"}
          className="text-primary-800 underline"
        >
          {isLogin ? "ثبت نام کنید" : "وارد شوید"}
        </Link>
      </div>
      <div className="text-xs flex items-center justify-center mt-2 gap-1">
        <Link to={"/"} className="text-primary-800 underline">
          بازگشت به خانه
        </Link>
      </div>
    </>
  );
};

export default LinksAndRedirection;
