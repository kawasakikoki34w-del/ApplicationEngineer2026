import type { CSSProperties } from "react";

interface Props {
    title: string;
    done: boolean;
    onToggle: () => void;
}

export function TodoItem(props:Props) {
    const { title, done, onToggle } = props;

    return (
        <div style={checkstyle}>
            <input type = "checkbox"
            checked = {done}
            onChange={onToggle}
            ></input>
            <p style={done? donestyle : undefined}>{title}</p>
        </div>
    );
}

const donestyle: CSSProperties = {
    textDecoration: "line-through",
};

const checkstyle: CSSProperties = {
    display: "flex",
    paddingLeft: "40px",
}