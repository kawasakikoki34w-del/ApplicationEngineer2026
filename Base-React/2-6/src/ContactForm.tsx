export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

interface ContactFormProps {
  formState: ContactFormState;
  onChange: (field: keyof ContactFormState, value: string) => void;
  onSubmit: (data: ContactFormState) => void;
}

export function ContactForm({ formState, onChange, onSubmit }: ContactFormProps) {
  const isSubmitDisabled = !formState.name || !formState.email || !formState.message;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSubmitDisabled) {
      onSubmit(formState);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>名前:</label>
        <input 
          type="text" 
          value={formState.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
      </div>
      <div>
        <label>メール:</label>
        <input 
          type="email" 
          value={formState.email}
          onChange={(e) => onChange("email", e.target.value)}
        />
      </div>
      <div>
        <label>メッセージ:</label>
        <textarea 
          value={formState.message}
          onChange={(e) => onChange("message", e.target.value)}
        />
      </div>
      <button type="submit" disabled={isSubmitDisabled}>
        送信する
      </button>
    </form>
  );
}