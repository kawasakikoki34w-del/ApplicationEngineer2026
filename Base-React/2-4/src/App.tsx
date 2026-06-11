import type { CSSProperties } from 'react'
import './App.css'
import { ProfileCard } from './components/ProfileCard'

const profiles = [
  {
    name: "namaedayo",
    color: "#444444",
    address: "address dayo",
    description:"kokoni setumei wo kaku yo uwaaaaaaaaaaaaaaaaa uwaaaaaaaaaaaaaaaaa uwaaaaaaaaaaaaaaaaa uwaaaaaaaaaaaaaaaaa uwaaaaaaaaaaaaaaaaa"
  }
]

function App() {
  return (
    <div style={Style}>
      {
        profiles.map((profile)=>{
          return <ProfileCard name={profile.name} color={profile.color} address={profile.address} description={profile.description} />
        })
      }
    </div>
  )
}

const Style:CSSProperties = {
  display:"flex",
  gap:"12px",
  flexDirection:"column",
  padding:"12px"
}

export default App