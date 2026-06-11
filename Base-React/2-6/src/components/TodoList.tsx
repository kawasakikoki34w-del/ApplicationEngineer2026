import type { CSSProperties } from "react"
import TodoItem from "./TodoItem"
import { useState } from "react"


interface TodoItemInterface {
  id: string,
  title: string,
  done: boolean,
}

interface Props {
  items: TodoItemInterface[],
  toggle: (id: string) => void
}

export default function TodoList(
  props: Props
) {
  const { items, toggle } = props
  return (
    <ul>{
      items ?
        items.map((item) => {
          return (
            <li id={item.id} style={liStyle} key={item.id}>
              <TodoItem id={item.id} title={item.title} done={item.done} toggle={toggle}></TodoItem>
            </li>
          )
        }) :
        <li>
          やることはありません
        </li>
    }
    </ul>
  )
}

const liStyle: CSSProperties = {
  flexDirection: "row",
  display: "flex"
}