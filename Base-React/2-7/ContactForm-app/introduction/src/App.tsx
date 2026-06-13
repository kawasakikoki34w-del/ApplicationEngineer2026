import { useState } from 'react';
import type { ContactFormData } from './types';
import { ContactForm } from './ContactForm';
export default function FormApp() {
    const [formState, setFormState] = useState<ContactFormData>({
        name: "",
        email: "",
        message: "",
    });

    function handleChange(newFormState: ContactFormData) {
        setFormState(newFormState);
    }
    function handleSubmit() {
        alert(`名前: ${formState.name}\nメールアドレス: ${formState.email}\nメッセージ: ${formState.message}`);
        setFormState({
            name: "",
            email: "",
            message: ""
        });
    }
    return (
        <div style={{ display: "flex" , justifyContent:"center",alignItems:"center",backgroundColor:"lightgray"}}>
            <div style={{width:"100%", maxWidth: 400, margin: 40, padding: 32 }}>
                <h1 style={{ textAlign: 'center' }}>問い合わせフォーム</h1>
                <ContactForm
                    formState={formState}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                />
            </div>
        </div>
    );
}