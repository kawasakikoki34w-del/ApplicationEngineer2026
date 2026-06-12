import { useState } from 'react';
type TodoData = {
    id: string;
    title: string;
    done: boolean;
}
type TodoItemProps = {
    item: TodoData;
    onToggle: (id: string) => void;
}
function TodoItem(props: TodoItemProps) {
    return (
        <li style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <input
                type="checkbox"
                checked={props.item.done}
                onChange={() => props.onToggle(props.item.id)}
            />
            <span style={{ textDecoration: props.item.done ? 'line-through' : 'none' }}>
                {props.item.title}
            </span>
        </li>
    );
}
type TodoListProps = {
    items: Array<TodoData>;
    onToggle: (id: string) => void;
}
function TodoList(props: TodoListProps) {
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
function TodoApp() {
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
/*ここまでTodoリスト*/
/*ここからContactFormコンポーネント*/
type ContanctFormData = {
    name: string;
    email: string;
    message: string;
}
type ContactFormProps = {
    formState: ContanctFormData;
    onChange: (formState: ContanctFormData) => void;
    onSubmit: () => void;
}
function ContactForm(props: ContactFormProps) {
    const Submitlimit = !props.formState.name || !props.formState.email || !props.formState.message;
    return (
        <form>
            <div>
                <label style={{ display: 'block', marginBottom: 4 }}>名前</label>
                <input
                    type="text"
                    value={props.formState.name}
                    onChange={(e) => props.onChange({ ...props.formState, name: e.target.value })}
                />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: 4 }}>メールアドレス</label>
                <input
                    type="email"
                    value={props.formState.email}
                    onChange={(e) => props.onChange({ ...props.formState, email: e.target.value })}
                />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: 4 }}>メッセージ</label>
                <textarea
                    value={props.formState.message}
                    onChange={(e) => props.onChange({ ...props.formState, message: e.target.value })}
                />
            </div>
            <button type="button" onClick={props.onSubmit} disabled={Submitlimit}>
                送信
            </button>
        </form>
    );
}
function FormApp() {
    const [formState, setFormState] = useState<ContanctFormData>({
        name: "",
        email: "",
        message: "",
    });

    function handleChange(newFormState: ContanctFormData) {
        setFormState(newFormState);
    }
    function handleSubmit() {
        alert(`名前: ${formState.name}\nメールアドレス: ${formState.email}\nメッセージ: ${formState.message}`);
        setFormState({
            name: "",
            email: "",
            message: ""
        });
    }
    return (
        <div>
            <h1>問い合わせフォーム</h1>
            <ContactForm
                formState={formState}
                onChange={handleChange}
                onSubmit={handleSubmit}
            />
        </div>
    );
}
export default function App() {
    return (
        <div>
            <TodoApp />
            <FormApp />
        </div>
    );
}