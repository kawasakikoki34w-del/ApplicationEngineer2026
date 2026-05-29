import { useEffect, useRef, useState, type CSSProperties } from "react";

function DigitInput(props: {disabled: boolean, ref: React.Ref<HTMLInputElement>, onInput: () => void, onDelete: () => void}) {
  const { disabled, ref, onInput, onDelete } = props;

  const [value, setValue] = useState<string>("");

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      onDelete();
    }
  };

  const onChange = () => {

  }

  return <input
    type="text"
    maxLength={1}
    style={digitInput}
    disabled={disabled}
    ref={ref}
    onChange={onInput}
    onKeyDown={onKeyDown}
    defaultValue={value}
  />;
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
  textAlign: "center",
  fontSize: "30px",
  margin: "10px",
}

const INTEGER_DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"]

function isValidInput(value: string) {
  return value in INTEGER_DIGITS;
}

interface Props {
  lengths: number[];
  onComplete: (values: number[]) => void;
}

export function OtpInput(props: Props) {
  const { lengths, onComplete } = props;

  const [disabled, setDisabled] = useState<boolean>(false);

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
    return (
      index + 1 >= totalLength
      ? () => {
        if (!digitsRef.current[index]) return;
        if (!digitsRef.current[index].value) return;
        if (!isValidInput(digitsRef.current[index].value)) {
          digitsRef.current[index].value = "";
          return;
        }
        const inputValues: number[] = (
          digitsRef.current
          .filter(value => value !== null)
          .map(element => parseInt(element.value))
        );
        setDisabled(true);
        onComplete(inputValues);
      }
      : () => {
        if (!digitsRef.current[index]) return;
        if (!digitsRef.current[index].value) return;
        if (!isValidInput(digitsRef.current[index].value)) {
          digitsRef.current[index].value = "";
          return;
        }
        setFocusIndex(value => value + 1);
      }
    );
  }

  function onDelete(index: number) {
    return () => {
      if (digitsRef.current[index]) digitsRef.current[index].value = "";
      if (index > 0) {
        if (digitsRef.current[index - 1]) digitsRef.current[index - 1]!.value = "";
        setFocusIndex(value => Math.max(0, value - 1));
      }
    }
  }

  const digits = [...Array(totalLength)].map((_, index) => (
    <DigitInput
      key={index}
      disabled={disabled}
      ref={(node) => {
        digitsRef.current[index] = node;
        return () => {
          digitsRef.current[index] = null;
        };
      }}
      onInput={onInput(index)}
      onDelete={onDelete(index)}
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
