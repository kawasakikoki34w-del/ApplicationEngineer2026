import type { CSSProperties } from "react";

interface Props {
    name: string;
    email: string;
    message: string;
    inputChange: (category: string, value: string) => void;
    submitFunction: () => void;
    submitDisabled: boolean;
}

export function ContactForm(props: Props){
    const {name, email, message, inputChange, submitFunction, submitDisabled} = props;
    return(
        <form onSubmit={submitFunction}>
            <div style={formstyle}>
                <label htmlFor="name" style={textstyle}>名前</label>
                <input id="name" type="text" style={inputstyle} 
                    value={name} onChange={(event) => inputChange("name", event.target.value)}
                />
                <label htmlFor="email" style={textstyle}>メールアドレス</label>
                <input id="email" type="email" style={inputstyle} 
                    value={email} onChange={(event) => inputChange("email", event.target.value)}
                />
                <label htmlFor="message" style={textstyle}>メッセージ</label>
                <textarea id="message" style={textareastyle} 
                    value={message} onChange={(event) => inputChange("message", event.target.value)}
                ></textarea>
            </div>
            <div style={submitstyle}>
                <input type="submit" value={"送信"} disabled={submitDisabled}/>
            </div>
        </form>
    );
}

const formstyle: CSSProperties = {
    margin: "10%",
    display: "flex",
    flexWrap: "wrap",
    rowGap: "30px"
}

const textstyle: CSSProperties = {
    width: "25%",
    textAlign: "left"
}

const inputstyle: CSSProperties = {
    width: "70%",
}

const textareastyle: CSSProperties ={
    height: "80px",
    width: "70%"
}

const submitstyle: CSSProperties = {
    display: "flex",
    justifyContent: "center",
}