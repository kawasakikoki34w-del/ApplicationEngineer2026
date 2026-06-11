export interface TodoItemType {
  id: string;
  title: string;
  done: boolean;
}

interface TodoItemProps {
  item: TodoItemType;
  onToggle: (id: string) => void;
}

export function TodoItem({ item, onToggle }: TodoItemProps) {
  return (
    <li>
      <label>
        <input 
          type="checkbox" 
          checked={item.done} 
          onChange={() => onToggle(item.id)} 
        />
        <span style={item.done ? { textDecoration: "line-through" } : undefined}>
          {item.title}
        </span>
      </label>
    </li>
  );
}