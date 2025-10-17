import React, { memo } from "react";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="w-dvw !h-dvh flex bg-neutral-100 items-center justify-center">
      <div className="sm:w-[380px] bg-white w-full h-dvh sm:max-h-max sm:border p-5 rounded">
        <Outlet />
      </div>
    </div>
  );
};

export default memo(AuthLayout);
