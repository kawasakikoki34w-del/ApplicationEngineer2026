import type { CSSProperties } from "react"


export default function ToastMessage({
  value
}: {
  value: string
}) {

  return (
    <div hidden={value == ""}>
      <div style={ToastStyle}>
        {value}
      </div>
    </div>
  )
}

const ToastStyle: CSSProperties = {
  position: "absolute",
  top: "30px",
  left: "50%",
  transform: "translateX(-50%)",
  width: "200px",
  height: "100px",
  backgroundColor: "yellow",
  color: "black",
  borderRadius: "10px"
}