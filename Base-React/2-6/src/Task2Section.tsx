import { useState } from "react";
import { ContactForm, type ContactFormState } from "./ContactForm";

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  message: "",
};

export function Task2Section() {
  const [formState, setFormState] =
    useState<ContactFormState>(initialFormState);

  const handleFormChange = (field: keyof ContactFormState, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (data: ContactFormState) => {
    console.log("送信されたデータ:", data);
    setFormState(initialFormState);
  };

  return (
    <section>
      <h2>課題2: コンタクトフォーム</h2>
      <ContactForm
        formState={formState}
        onChange={handleFormChange}
        onSubmit={handleFormSubmit}
      />
    </section>
  );
}
