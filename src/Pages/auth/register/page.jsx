import React from "react";
import SubmitButton from "../../../components/templates/auth/login/submit-button";
import LoginHeader from "../../../components/templates/auth/common/header";
import Input from "../../../components/ui/input";
import LinksAndRedirection from "../../../components/templates/auth/common/links-and-redirection";

export default function RegisterPage() {
  return (
    <>
      <LoginHeader
        title={"ثبت نام کنید 👋"}
        caption={"لطفا جهت استفاده از خدمات وبسایت ثبت نام کنید."}
      />
      <div className="my-8 space-y-2">
        <Input
          label="نام و نام خانوادگی"
          placeholder={"احمد حسینی"}
        />
        <Input
          label="نام کاربری"
          placeholder={"example"}
          isLTR
        />
        <Input
          label="آدرس ایمیل"
          isLTR
          type="email"
          placeholder={"example@gmail.com"}
        />
        <Input
          label="شماره موبایل"
          isLTR
          type="tel"
          placeholder={"09911871596"}
        />
        <Input label="گذرواژه" isLTR type="password" placeholder={"********"} />
      </div>
      <SubmitButton />
      <LinksAndRedirection />
    </>
  );
}
