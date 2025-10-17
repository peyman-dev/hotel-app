import clsx from "clsx";
import React, { useId } from "react";

export default function Input({
  placeholder,
  onChange,
  isLTR,
  label,
  type,
  value,
}) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="text-xs text-neutral-500 select-none">
        {label}:
      </label>
      <input
        className={clsx(
          "w-full !mt-1 h-8 border placeholder:text-[13px] rounded-md duration-150 transition-all outline-none px-4 text-sm  focus-within:ring-2 ring-offset-2 ring-primary-800/40",
          isLTR ? "placeholder:absolute placeholder:left-4" : ""
        )}
        onChange={onChange}
        id={id}
        type={type || "text"}
        placeholder={placeholder || "لطفا اطلاعات خود را تکمیل بفرمائید.."}
        dir={isLTR ? "ltr" : "rtl"}
      />
    </div>
  );
}
