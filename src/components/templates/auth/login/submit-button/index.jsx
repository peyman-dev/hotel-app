import React from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function SubmitButton() {
  const navigate = useNavigate();
  const clicked = () => {
    Swal.fire({
      title: "خوش آمدید !",
      text: "با موفقیت وارد شدید",
      icon: "success",
      confirmButtonColor: "green",
      showConfirmButton: true,
      confirmButtonText: "ورود به وبسایت",
      focusConfirm: true,
    }).then((res) => {
      if (res.isConfirmed) {
        navigate("/");
      }
    });
  };
  return (
    <button
      onClick={clicked}
      className="h-10 w-full border hover:opacity-90 hover:scale-[1.03] !font-IranSans-DemiBold active:scale-[1.01] duration-150 transition-all rounded-md text-white flex items-center justify-center bg-gradient-to-t from-primary-900 to-primary-700"
    >
      ورود
    </button>
  );
}
