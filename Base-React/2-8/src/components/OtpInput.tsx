import { useState, useRef, useEffect } from 'react';

type OtpInputProps = {
  onComplete: (code: string) => void;
};

export default function OtpInput({ onComplete }: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (element: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = element.target.value;

    if (isNaN(Number(value))) return;


    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    value && index < 5 && inputRefs.current[index + 1]?.focus();
    if (newOtp.every(val => val !== '')) {
      onComplete(newOtp.join(''));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      {otp.map((data, index) => (
        <input
          key={index}
          type="text"
          ref={(el) => (inputRefs.current[index] = el)}
          value={data}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          style={{
            width: '40px',
            height: '50px',
            fontSize: '24px',
            textAlign: 'center',
          }}
        />
      ))}
    </div>
  );
}