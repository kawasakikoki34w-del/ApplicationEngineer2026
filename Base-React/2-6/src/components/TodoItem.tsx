import type { CSSProperties } from "react"


export default function TodoItem(
  props: {
    id: string,
    title: string,
    done: boolean,
    toggle:(id:string)=>void
  }
) {
  const { id, title, done, toggle } = props
  return (
    <p id={id} style={
      done ? BaseStyle : {...BaseStyle , ...DoneStyle}
    }
    onClick={()=>toggle(id)}
    >
      {title}
    </p>
  )
}

const DoneStyle:CSSProperties = {
  textDecoration:"line-through"
}

const BaseStyle:CSSProperties = {
  
}