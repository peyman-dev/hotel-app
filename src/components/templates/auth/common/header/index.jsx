import React from "react";

export default function LoginHeader({ title, caption }) {
  return (
    <header className="w-full flex items-center justify-center flex-col gap-2">
      <h1 className="text-xl font-Kalameh-Bold text-primary-900">
        {title || "خوش آمدید 👋"}
      </h1>
      <p className="text-sm font-IranSans-Light text-neutral-500">
        {caption || "لطفا جهت ادامه اطلاعات خود را وارد بفرمایید"}
      </p>
    </header>
  );
}
