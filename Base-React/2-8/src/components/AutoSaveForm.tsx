import { useState, useEffect, type CSSProperties } from "react"
import ToastMessage from "./ToastMessage"


export default function AutoSaveForm() {
  const [value, setValue] = useState(localStorage.getItem("value") || "")
  const [toast,setToast] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      // 処理

      localStorage.setItem("value",value)

      console.log("syori")
      setToast("hozon")
      setTimeout(()=>{
        setToast("")
      },1000)
    }, 1000)
    return () => {
      clearTimeout(timer)
    }
  }, [value])

  return (
    <div>
      <textarea value={value} onChange={(e) => { setValue(e.target.value) }} style={Style}>

      </textarea>
      <ToastMessage value={toast} />
    </div>
  )
}

const Style: CSSProperties = {
  width: "400px",
  height: "300px"
}