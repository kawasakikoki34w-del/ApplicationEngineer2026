import type { CSSProperties } from "react";
import { TodoItem } from "./TodoItem";

interface Props {
    items: Array<{id: string, title: string, done: boolean}>,
}

export function TodoList(props: Props) {
    const { items } = props;

    if (items.length === 0) {
        return <div style={placeholder}>やることはありません</div>
    }

    function toggle(id: string) {
        const item = items.find(items => items.id === id);
        if (item === undefined) return;
        item.done = !item.done;
    }

    return (
        <div>
            {items.map((item) => (
                <TodoItem id={item.id} title={item.title} done={item.done} onToggle={toggle}/>
            ))}
        </div>
    );
}

const placeholder: CSSProperties = {
    margin: "40vh auto",
}