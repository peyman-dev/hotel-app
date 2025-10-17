import React from "react";
import { Link, NavLink } from "react-router-dom";
import isActived from "../../../../core/lib/isActived";
import LoginOrSignup from "./elements/login-or-signup";
import Logo from "./elements/logo";

export default function Win() {
  return (
    <nav className="bg-white  ic rounded-2xl px-8 py-8 shadow-xl lg:!flex lg:!visible !hidden !invisible  container between ">
      <div>
        <Logo />
      </div>

      <div className="ic gap-8">
        <NavLink
          to={"/"}
          className={isActived(
            "relative before:absolute before:w-2 before:h-2 before:rounded-full before:content-[''] center before:top-[100%] before:bg-primary-800 text-primary-900"
          )}
        >
          خانه
        </NavLink>

        <NavLink
          to={"/services"}
          className={isActived(
            "relative before:absolute before:w-2 before:h-2 before:rounded-full before:content-[''] center before:top-[100%] before:bg-primary-800 text-primary-900"
          )}
        >
          خدمات
        </NavLink>

        <NavLink
          to={"/projects"}
          className={isActived(
            "relative before:absolute before:w-2 before:h-2 before:rounded-full before:content-[''] center before:top-[100%] before:bg-primary-800 text-primary-900"
          )}
        >
          پروژه ها
        </NavLink>

        <NavLink
          to={"/blogs"}
          className={isActived(
            "relative before:absolute before:w-2 before:h-2 before:rounded-full before:content-[''] center before:top-[100%] before:bg-primary-800 text-primary-900"
          )}
        >
          بلاگ
        </NavLink>

        <NavLink
          to={"/contact"}
          className={isActived(
            "relative before:absolute before:w-2 before:h-2 before:rounded-full before:content-[''] center before:top-[100%] before:bg-primary-800 text-primary-900"
          )}
        >
          تماس با ما
        </NavLink>
      </div>

      <LoginOrSignup />
    </nav>
  );
}
