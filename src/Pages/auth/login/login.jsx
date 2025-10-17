import React from "react";
import LoginHeader from "../../../components/templates/auth/common/header";
import AuthInputs from "../../../components/templates/auth/login/auth-inputs";
import SubmitButton from "../../../components/templates/auth/login/submit-button";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <>
      <LoginHeader />
      <AuthInputs />

      <SubmitButton />
      <div className="text-xs flex items-center justify-center mt-10 gap-1">
        حساب کاربری ندارید؟
        <Link to={"/auth/register"} className="text-primary-800 underline">
          ثبت نام کنید
        </Link>
      </div>
      <div className="text-xs flex items-center justify-center mt-2 gap-1">
        <Link to={"/"} className="text-primary-800 underline">
    بازگشت به خانه
        </Link>
      </div>
    </>
  );
}
