import type { TodoData } from "./types";
export type TodoItemProps = {
    item: TodoData;
    onToggle: (id: string) => void;
}
export function TodoItem(props: TodoItemProps) {
    return (
        <li style={{ display: 'flex', alignItems: 'center', gap: 12, padding: "12px 16px", border: "1px solid", borderRadius: 8, width:300}}>
            <input
                type="checkbox"
                checked={props.item.done}
                onChange={() => props.onToggle(props.item.id)}
                style={{ width: 18, height: 18, cursor: "pointer" }}
            />
            <span style={{ textDecoration: props.item.done ? 'line-through' : 'none' ,color:"black"}}>
                {props.item.title}
            </span>
        </li>
    );
}