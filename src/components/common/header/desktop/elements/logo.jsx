import React, { memo } from "react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to={"/"} className="ic gap-2">
      <div className="w-12 center h-12 my-auto text-white whitespace-pre- flex-wrap bg-primary-900 rounded-md">
        <span className="pr-6 font-IranSans-DemiBold">صــــــــ</span>
      </div>
      <div className="lg:visible lg:block hidden invisible">
        <p className="text-sm font-IranSans-Bold text-secondary-900">
          گروه صاد
        </p>
        <p className="text-secondary-500 text-xs">معماری و طراحی</p>
      </div>
    </Link>
  );
};

export default memo(Logo);
