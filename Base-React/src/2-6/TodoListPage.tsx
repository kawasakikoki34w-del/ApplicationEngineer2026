import { TodoList } from "./TodoList";

export function TodoListPage() {
  const todos = [
    {
      id: "0091-0015",
      title: "Gorilla",
      done: false,
    },
    {
      id: "0091-0012",
      title: "工学序論レポート",
      done: true,
    },
    {
      id: "0091-0011",
      title: "英語リーディング覚えよう応用しよう",
      done: false,
    },
  ];

  return (
    <div>
      <TodoList items={todos} />
    </div>
  );
}