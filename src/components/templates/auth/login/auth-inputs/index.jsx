import React from "react";
import Input from "../../../../ui/input";

export default function AuthInputs() {
  return (
    <main className="my-10 space-y-3">
      <Input label="نام کاربری" isLTR placeholder={"@peymangeek"} />
      <Input label="گذرواژه" type="password" isLTR placeholder={"********"} />
    </main>
  );
}
