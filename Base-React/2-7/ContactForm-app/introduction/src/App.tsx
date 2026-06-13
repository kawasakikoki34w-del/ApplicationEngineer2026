
type ContactFormData = {
    name: string;
    email: string;
    message: string;
}
type ContactFormProps = {
    formState: ContactFormData;
    onChange: (formState: ContactFormData) => void;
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
    const [formState, setFormState] = useState<ContactFormData>({
        name: "",
        email: "",
        message: "",
    });

    function handleChange(newFormState: ContactFormData) {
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