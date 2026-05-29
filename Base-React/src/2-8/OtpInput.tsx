import { useEffect, useRef, useState, type CSSProperties, type JSX } from "react";

function DigitInput(props: {ref: React.Ref<HTMLInputElement>, onInput: () => void}) {
  const { ref, onInput } = props;
  return <input type="text" maxLength={1} style={digitInput} ref={ref} onChange={onInput}/>;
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

  const [focusIndex, setFocusIndex] = useState<number>(0);

  const digitsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const digit = digitsRef.current[focusIndex];
    if (digit) {
      digit.focus();
    }
  }, [focusIndex]);

  const totalLength = lengths.reduce((l1, l2) => l1 + l2, 0);

  function onInput(index: number): () => void {
    if (index + 1 >= totalLength) {
      return () => {
        const inputValues: number[] = (
          digitsRef.current
          .filter(value => value !== null)
          .map(element => parseInt(element.value))
        );
        return onComplete(inputValues);
      }
    }
    return () => setFocusIndex(value => value + 1);
  }

  const digits = [...Array(totalLength)].map((_, index) => (
    <DigitInput
      key={index}
      ref={(node) => {
        digitsRef.current[index] = node;
      }}
      onInput={onInput(index)}
    />
  ));

  const digitsDisplay = [...digits];

  {
    let lengthsSum = 0;

    for (let i = 0; i < lengths.length - 1; i++) {
      lengthsSum += lengths[i]
      digitsDisplay.splice(lengthsSum + i, 0, <DigitConnector />);
    }
  }

  return (
    <div>
      {digitsDisplay}
    </div>
  );
}
