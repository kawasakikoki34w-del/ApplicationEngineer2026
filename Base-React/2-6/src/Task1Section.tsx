import { useState } from "react";
import { TodoList } from "./TodoList";
import type { TodoItemType } from "./TodoItem";

const initialTodos: TodoItemType[] = [
  { id: "1", title: "Reactの環境構築をする", done: true },
  { id: "2", title: "TODOリストの動作確認をする", done: false },
  { id: "3", title: "美味しいコーヒーを淹れる", done: false },
];

export function Task1Section() {
  const [todos, setTodos] = useState<TodoItemType[]>(initialTodos);

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  return (
    <section>
      <h2>課題1: TODOリスト</h2>
      <TodoList items={todos} onToggle={handleToggleTodo} />
    </section>
  );
}
