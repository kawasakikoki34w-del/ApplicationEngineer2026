import { useRef, useState, type CSSProperties } from "react"
import useTabs from "../hooks/useTabs"


export default function Tabs() {
  const ref0 = useRef<HTMLButtonElement>(null)
  const ref1 = useRef<HTMLButtonElement>(null)
  const ref2 = useRef<HTMLButtonElement>(null)
  const ref3 = useRef<HTMLButtonElement>(null)
  const ref4 = useRef<HTMLButtonElement>(null)
  const ref5 = useRef<HTMLButtonElement>(null)
  const ref6 = useRef<HTMLButtonElement>(null)
  const ref = [ref0, ref1, ref2, ref3, ref4, ref5, ref6]

  const { current, selectTab, moveNext, movePrevious } = useTabs(ref)
  const [val,setVal] = useState("")

  return (
    <div>
      <div style={ContainerStyle}>
        <TabItem title="tab0" ref={ref0} />
        <TabItem title="tab1" ref={ref1} />
        <TabItem title="tab2" ref={ref2} />
        <TabItem title="tab3" ref={ref3} />
        <TabItem title="tab4" ref={ref4} />
        <TabItem title="tab5" ref={ref5} />
        <TabItem title="tab6" ref={ref6} />
      </div>
      <div style={ContainerStyle}>
        <p>{current}</p>
        <input value={val} onChange={(e)=>{setVal(e.target.value)}}></input>
        <button onClick={()=>{selectTab(parseInt(val))}}>select</button>
        <button onClick={moveNext}>next</button>
        <button onClick={movePrevious}>prev</button>
      </div>
    </div>
  )
}

function TabItem(props: {
  title: string,
  ref: React.RefObject<HTMLButtonElement | null>
}) {
  const { title, ref } = props
  return (
    <button style={TabItemStyle} ref={ref}>
      {title}
    </button>
  )
}

const ContainerStyle: CSSProperties = {
  height: "32px",
  display: "flex",
  flexDirection: "row",
  gap: "12px"
}

const TabItemStyle: CSSProperties = {
  height: "32px",
  textAlign: "center",
  border: "1px black solid",
  borderRadius: "5px",
  cursor: "pointer",
}