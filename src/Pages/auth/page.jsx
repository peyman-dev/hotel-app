import React, { useEffect } from "react";
import { isUserInCorrectAuthRoute, renderPage } from "../../core/lib/utils";
import { useNavigate, useParams } from "react-router-dom";
import LoginPage from "./login/login";
import RegisterPage from "./register/page";

export default function Auth() {
  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    if (!isUserInCorrectAuthRoute()) {
      navigate("/auth/login", { replace: false });
    }
  }, [navigate, params]);

  return (
    <>
      {renderPage({
        loginPage: <LoginPage />,
        registerPage: <RegisterPage />,
      })}
    </>
  );
}
