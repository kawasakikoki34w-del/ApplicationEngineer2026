import { useState, useEffect } from 'react';
type AutoSaveFormData = {
  content: string;
}
export function AutoSaveForm() {
  const [formData, setFormData] = useState<AutoSaveFormData>({
    content: "",
  });
  const [isSaved, setIsSaved] = useState(false);
  useEffect(() => {
    setIsSaved(false);
    const timerId = setTimeout(() => {
      localStorage.setItem('AutoSavedData', formData.content);
      setIsSaved(true);
    }, 1000);
    return () => {
      clearTimeout(timerId);
    };
  }, [formData.content]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
      <textarea
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        style={{
          width: "50%",
          padding: 12,
          fontSize: 16,
          borderRadius: 6,
        }}
      />
      {isSaved && <div>保存しました</div>}
    </div>
  );
}