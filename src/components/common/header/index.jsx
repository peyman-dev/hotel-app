import React from "react";
import Desktop from "./desktop/";
import MobileNavigation from "./mobile";

export default function Header() {
  return (
    <header className="lg:pt-5">
      <Desktop />
      <MobileNavigation />
    </header>
  );
}
