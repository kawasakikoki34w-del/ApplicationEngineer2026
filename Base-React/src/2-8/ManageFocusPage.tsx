import { OtpInput } from "./OtpInput";

export function ManageFocusPage() {
  function onComplete(values: number[]) {
    console.log(values.join(""));
  }

  return (
    <div>
      <OtpInput lengths={[3, 4, 4]} onComplete={onComplete} />
    </div>
  );
}