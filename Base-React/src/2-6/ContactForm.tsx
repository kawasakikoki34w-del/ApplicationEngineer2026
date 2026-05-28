import type { CSSProperties } from "react";
import type React from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
}

interface Props {
  formState: FormState;
  onSubmit: () => void;
  onChange: (data: Partial<FormState>) => void;
}

export function ContactForm(props: Props) {
  const { formState, onSubmit, onChange } = props;

  const stateValid = (
    formState.name !== ""
    && formState.email !== ""
    && formState.message !== ""
  );

  function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
    onChange({name: event.target.value});
  }

  function handleEmailChange(event: React.ChangeEvent<HTMLInputElement>) {
    onChange({email: event.target.value});
  }

  function handleMessageChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    onChange({message: event.target.value});
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form method="post" onSubmit={handleSubmit}>
      <div style={container}>
        <div>
          <label htmlFor="input-name" style={label}>名前</label>
          <input type="text" name="name" id="input-name" defaultValue={formState.name} onChange={handleNameChange} style={input}/>
        </div>
        <div>
          <label htmlFor="input-email" style={label}>メールアドレス</label>
          <br />
          <input type="text" name="emil" id="input-email" defaultValue={formState.email} onChange={handleEmailChange} style={input}/>
        </div>
        <div>
          <label htmlFor="input-message" style={label}>メッセージ</label>
          <br />
          <textarea name="message" id="input-message" cols={30} rows={10} defaultValue={formState.message} onChange={handleMessageChange} style={textarea} />
        </div>
        <button type="submit" disabled={!stateValid} style={button}>送信</button>
      </div>
    </form>
  )
}

const container: CSSProperties = {
  width: "500px",
  margin: "10px auto",
};

const input: CSSProperties = {
  width: "100%",
  height: "30px",
  margin: "10px 0px",
  marginBottom: "20px",
};

const textarea: CSSProperties = {
  width: "100%",
  margin: "10px 0px",
  marginBottom: "20px",
};

const button: CSSProperties = {
  width: "100px",
  height: "30px",
};

const label: CSSProperties = {
  display: "inline-block",
  width: "100%",
  textAlign: "left",
};
