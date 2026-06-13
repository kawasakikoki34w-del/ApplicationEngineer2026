import { useState } from 'react';
import type { TodoData } from './types';
import { TodoList } from './TodoList';
export default function TodoApp() {
  const [items, setItems] = useState<Array<TodoData>>([
    { id: '1', title: 'オフィスに行く', done: false },
    { id: '2', title: 'DefInitをする', done: true },
  ]);
  function handleToggle(targetId: string) {
    setItems((prevItems) => {
      return prevItems.map((item) => {
        if (item.id === targetId) {
          return { ...item, done: !item.done };
        } else {
          return item;
        }
      });
    }
    );
  }
  return (
    <div style={{ padding: '20px' }}>
      <h1>Todoリスト</h1>
      <TodoList items={items} onToggle={handleToggle} />
    </div>
  );
}