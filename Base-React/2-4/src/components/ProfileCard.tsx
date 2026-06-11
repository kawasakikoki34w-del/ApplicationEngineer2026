import type { CSSProperties } from "react";

export function ProfileCard(
  props: {
    name: string,
    color: string,
    address: string,
    description:string,
  }
) {
  const { name, color, address,description } = props
  const CardStyle = {
    ...CardStyleBase,
    color
  }
  return (
    <div style={CardStyle}>
      <div style={NameStyle}>
        {name}
      </div>
      <div style={AddressStyle}>
        {address}
      </div>
      <p style={DescriptionStyle}>
        {description}
      </p>
    </div>
  )
}

const CardStyleBase: CSSProperties = {
  border: "1px solid black",
  width: "400px",
  height: "200px",
  background: "white",
  position: "relative"
}

const NameStyle: CSSProperties = {
  position: "absolute",
  top: "30px",
  left: "30px",
  fontSize:"48px"
}

const AddressStyle: CSSProperties = {
  position: "absolute",
  top: "72px",
  left: "30px",
  fontSize:"16px"
}

const DescriptionStyle:CSSProperties = {
  position: "absolute",
  top: "100px",
  left: "30px",
  fontSize:"12px",
  textAlign:"left"
}

