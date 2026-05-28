import { useState } from "react";
import { ContactForm } from "./ContactForm";

export function ContactFormPage() {
  const [formState, updateFormState] = useState({
    name: "出見亜太郎",
    email: "example@example.com",
    message: "こんにちは",
  });

  function onChange(data: {name?: string, email?: string, message?: string}) {
    updateFormState((value) => ({...value, ...data}))
  }

  function onSubmit() {
    console.log(formState);
  }

  return (
    <div>
      <ContactForm formState={formState} onSubmit={onSubmit} onChange={onChange} />
    </div>
  );
}