import { useState } from "react";
import { ContactForm } from "./ContactForm";
import { PreviousResult } from "./PreviousResult";

// interface Contacts {
//     name: string;
//     email: string;
//     message: string;
// }

export function ContactFunction(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    function inputChange(category:string, value: string){
        if (category=== "name"){
            setName(value);
        }
        if (category==="email"){
            setEmail(value);
        }
        if (category==="message"){
            setMessage(value);
        }
    }
    const [submitName, setSubmitName] = useState("");
    const [submitEmail, setSubmitEmail] = useState("");
    const [submitMessage, setSubmitMessage] = useState("");

    function submitFunction(){
        setSubmitName(name);
        setSubmitEmail(email);
        setSubmitMessage(message);
        setName("");
        setEmail("");
        setMessage("");
    }
    const submitDisabled:boolean = name ==="" || email =="" || message=="";

    return (
    <div>
        <ContactForm
            name={name}
            email={email}
            message={message}
            inputChange={inputChange}
            submitFunction={submitFunction}
            submitDisabled={submitDisabled}
        />
        <PreviousResult
            name={submitName}
            email={submitEmail}
            message={submitMessage}
        />
    </div>
    );
}