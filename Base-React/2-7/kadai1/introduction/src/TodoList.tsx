// import type { CSSProperties } from "react";
import { TodoItem } from "./TodoItem";
import { useState } from "react";

interface Items {
    id: string;
    title: string;
    done: boolean;
}

export function TodoList(){
    const [todoitems, settodoitems] = useState<Items[]>([
        {
            id: "todo-001",
            title: "英語ライリス",
            done: true,
        },
        {
            id: "todo-002",
            title: "情報AI基礎",
            done: true,
        },
        {
            id: "todo-003",
            title: "情報AI基礎演習",
            done: true,
        },
        {
            id: "todo-004",
            title: "情報学概論",
            done: true,
        },
        {
            id: "todo-005",
            title: "微分積分学",
            done: true,
        },
        {
            id: "todo-006",
            title: "自然現象と数学",
            done: true,
        },
        {
            id: "todo-007",
            title: "線形代数学",
            done: true,
        },
    ]);

    function onToggle(id:string) {
        const nextTodoItems =[];
        for (const todoitem of todoitems) {
            if (todoitem.id === id){
                nextTodoItems.push({
                    ...todoitem,
                    done: !todoitem.done,
                });
            }
            else{
                nextTodoItems.push(todoitem);
            }
        }
        settodoitems(nextTodoItems);
    }
    // mapがよくわからないです :(


    if (todoitems.length === 0){
        return (
            <p>やることはありません</p>
        )
    }

    return (
        <div>
            {todoitems.map((todo) => (
                <TodoItem
                    key={todo.id}
                    title={todo.title}
                    done={todo.done}
                    onToggle={() => onToggle(todo.id)}
                />
            ))}
        </div>
    );
}