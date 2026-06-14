import { useRef, useState, useEffect } from 'react';
type OtpInputProps = {
  onComplete: (value: string) => void;
}
export function OtpInput({ onComplete }: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);
  const handleChange = (index: number, value: string) => {
    if (value && isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    if (newOtp.every((digit) => digit !== "")) {
      onComplete(newOtp.join(""));
    }
  }
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && index > 0) {
      if (otp[index] === "") {
        inputRefs.current[index - 1]?.focus();
      }
    }
  }
  return (
    <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
      {otp.map((digit, index) => (
        <input
          ref={(el) => { inputRefs.current[index] = el; }}
          key={index}
          type="text"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          style={{ width: 40, height: 40, fontSize: 24, textAlign: 'center' }}
        />
      ))}
    </div>
  )
}