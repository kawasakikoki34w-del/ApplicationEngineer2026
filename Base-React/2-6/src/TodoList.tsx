import { TodoItem } from "./TodoItem";
import type { TodoItemType } from "./TodoItem";

interface TodoListProps {
  items: TodoItemType[];
  onToggle: (id: string) => void;
}

export function TodoList({ items, onToggle }: TodoListProps) {
  if (items.length === 0) {
    return <p>やることはありません</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <TodoItem key={item.id} item={item} onToggle={onToggle} />
      ))}
    </ul>
  );
}
