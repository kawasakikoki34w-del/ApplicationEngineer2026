import type { CSSProperties } from "react";

interface Props {
    name: string;
    email: string;
    message: string;
}

export function PreviousResult(props:Props){
    const {name, email, message} = props;
    return(
        <div style={resultStyle}>
            <h1 style={resultTitle}>前回の送信結果</h1>
            <p style={resulttextstyle}>名前:{name}</p>
            <p style={resulttextstyle}>メールアドレス:{email}</p>
            <p style={resulttextstyle}>メッセージ:{message}</p>
        </div>
    );
}
// なにやればいいかよくわからなかったので前回の送信結果でも表示しておきます

const resultStyle: CSSProperties = {
    margin: "10%",
    display: "flex",
    flexWrap: "wrap",
    rowGap: "10px",
}

const resultTitle: CSSProperties = {
    width: "100%"
}

const resulttextstyle: CSSProperties = {
    width: "30%",
}