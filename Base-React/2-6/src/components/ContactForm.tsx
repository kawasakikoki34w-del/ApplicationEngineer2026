import type { CSSProperties } from "react"

interface FormState {
  name: string,
  email: string,
  message: string
}

interface Props {
  formState: FormState
  changeState: (id: "name" | "email" | "message", value: string) => void
  onSubmit: (data: any) => void
}

export default function ContactForm(
  props: Props
) {
  const { formState, changeState, onSubmit } = props
  return (
    <div style={ContainerStyle}>
      <div style={LineStyle}>
        <label htmlFor="name">名前</label>
        <input id="name" type="text" value={formState.name} onChange={
          (e) => changeState("name", e.target.value)
        }></input>
      </div>
      <div style={LineStyle}>
        <label htmlFor="email">メールアドレス</label>
        <input id="email" type="email" value={formState.email} onChange={
          (e) => changeState("email", e.target.value)
        }></input>
      </div>
      <div style={LineStyle}>
        <label htmlFor="message">メッセージ</label>
        <textarea id="message" value={formState.message} onChange={
          (e) => changeState("message", e.target.value)
        }></textarea>
      </div>
      <button onClick={() => { onSubmit(formState) }} disabled={formState.name == "" || formState.email == "" || formState.message == ""}>
        SUBMIT
      </button>
    </div>
  )
}

const ContainerStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "12px"
}

const LineStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column"
}