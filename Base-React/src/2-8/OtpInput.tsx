import { useState, type CSSProperties } from "react";

function DigitInput() {
  return <input type="text" maxLength={1} style={digitInput}/>;
}

const digitInput: CSSProperties = {
  width: "40px",
  height: "50px",
  textAlign: "center",
  fontSize: "30px",
  margin: "10px",
};

function DigitConnector() {
  return <span style={digitConnector}>-</span>
}

const digitConnector: CSSProperties = {
  display: "inline-block",
  textAlign: "center",
  fontSize: "30px",
  margin: "10px",
}


interface Props {
  lengths: number[];
  onComplete: (values: number[]) => void;
}

export function OtpInput(props: Props) {
  const { lengths, onComplete } = props;

  const digits = lengths.flatMap((length =>
    Array.from({length: length}, () => <DigitInput />)
  ));

  const digitsDisplay = [...digits];

  let lengthsSum = 0;

  for (let i = 0; i < lengths.length - 1; i++) {
    lengthsSum += lengths[i]
    digitsDisplay.splice(lengthsSum + i, 0, <DigitConnector />);
  }

  return (
    <div>
      {digitsDisplay}
    </div>
  );
}
