import React from "react";
import LoginHeader from "../../../components/templates/auth/common/header";
import AuthInputs from "../../../components/templates/auth/login/auth-inputs";
import SubmitButton from "../../../components/templates/auth/login/submit-button";
import { Link } from "react-router-dom";
import LinksAndRedirection from "../../../components/templates/auth/common/links-and-redirection";

export default function LoginPage() {
  return (
    <>
      <LoginHeader />
      <AuthInputs />

      <SubmitButton />
    <LinksAndRedirection />
    </>
  );
}
