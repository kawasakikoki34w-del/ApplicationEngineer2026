import type { TodoData } from "./types";
import { TodoItem } from "./TodoItem";
export type TodoListProps = {
    items: Array<TodoData>;
    onToggle: (id: string) => void;
}
export function TodoList(props: TodoListProps) {
    if (props.items.length === 0) {
        return <p>やることがありません</p>
    }
    return (
        <ul style={{ listStyle: 'none', padding: 0, fontSize: 18, display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
            {props.items.map((item) => (
                <TodoItem
                    key={item.id}
                    item={item}
                    onToggle={props.onToggle}
                />
            ))}
        </ul>
    );
}