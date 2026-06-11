import { useState, type CSSProperties } from 'react'
import './App.css'
import TodoList from './components/TodoList'
import ContactForm from './components/ContactForm';

interface Item {
  id: string;
  title: string;
  done: boolean;
}

// 10個のモックデータ
const mockItems: Item[] = [
  { id: "todo-1", title: "牛乳と卵を買う", done: true },
  { id: "todo-2", title: "週次ミーティングの資料作成", done: false },
  { id: "todo-3", title: "部屋の掃除とゴミ出し", done: false },
  { id: "todo-4", title: "未読メールの返信", done: true },
  { id: "todo-5", title: "ジムで30分ランニング", done: false },
  { id: "todo-6", title: "技術書の第3章を読了する", done: false },
  { id: "todo-7", title: "GitHubのプルリクエストをレビュー", done: true },
  { id: "todo-8", title: "歯医者の予約を入れる", done: false },
  { id: "todo-9", title: "週末の旅行の計画を立てる", done: false },
  { id: "todo-10", title: "ソースコードのリファクタリング", done: false }
];

function App() {
  const [TodoItems, changeState] = useState(mockItems)
  const toggle = (id: string) => {
    changeState((prev) =>
      prev.map(item =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    )
  }
  const [formState,toggleState] = useState({
    name:"",
    email:"",
    message:""
  })
  const changeState2 = (id:"name" | "email" | "message",value:string)=>{
    toggleState((prev)=>{
      return { ...prev, [id]: value }
    })
  }
  const onSubmit = (data:any)=>{
    console.log("submit dayo")
    console.log(data)
    toggleState({email:"",name:"",message:""})
  }
  return (
    <div>
      <div style={Style}>
        <TodoList items={TodoItems} toggle={toggle} />
        <ContactForm formState={formState} changeState={changeState2} onSubmit={onSubmit} />
      </div>
    </div>
  )
}

const Style: CSSProperties = {
  display: "flex",
  gap: "12px",
  flexDirection: "column",
  padding: "12px"
}

export default App