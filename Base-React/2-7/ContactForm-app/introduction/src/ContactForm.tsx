import type { ContactFormData } from "./types";
export type ContactFormProps = {
    formState: ContactFormData;
    onChange: (formState: ContactFormData) => void;
    onSubmit: () => void;
}
export function ContactForm(props: ContactFormProps) {
    const Submitlimit = !props.formState.name || !props.formState.email || !props.formState.message;
    return (
        <form style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 14, color: "black", fontWeight: "bold" }}>名前</label>
                <input
                    type="text"
                    value={props.formState.name}
                    onChange={(e) => props.onChange({ ...props.formState, name: e.target.value })}
                    style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid', boxSizing: "border-box" }}
                />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: 4, fontSize: 14, color: "black", fontWeight: "bold" }}>メールアドレス</label>
                <input
                    type="email"
                    value={props.formState.email}
                    onChange={(e) => props.onChange({ ...props.formState, email: e.target.value })}
                    style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid', boxSizing: "border-box" }}
                />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: 4, fontSize: 14, color: "black", fontWeight: "bold" }}>メッセージ</label>
                <textarea
                    value={props.formState.message}
                    onChange={(e) => props.onChange({ ...props.formState, message: e.target.value })}
                    style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid', boxSizing: "border-box" }}
                />
            </div>
            <button
                type="button"
                onClick={props.onSubmit}
                disabled={Submitlimit}
                style={{ width: "100%", padding: 10, borderRadius: 6, backgroundColor: "white", color: "black", fontWeight: "bold" }}
            >
                送信
            </button>
        </form>
    );
}