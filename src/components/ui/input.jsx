import React, { useId } from "react";

export default function Input({ placeholder, onChange, isLTR, label, type }) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="text-xs text-neutral-500 select-none">
        {label}:
      </label>
      <input
        className="w-full mt-2 h-10 border placeholder:text-[13px] rounded-md duration-150 transition-all outline-none px-4 text-sm  focus-within:ring-2 ring-offset-2 ring-primary-800/40"
        onChange={onChange}
        value={"peyman-test-account"}
        id={id}
        type={type || "text"}
        placeholder={placeholder || "لطفا اطلاعات خود را تکمیل بفرمائید.."}
        dir={isLTR ? "ltr" : "rtl"}
      />
    </div>
  );
}
