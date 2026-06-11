import { useState, useEffect } from 'react';

export default function AutoSaveForm() {
  const [text, setText] = useState<string>('');
  const [showToast, setShowToast] = useState<boolean>(false);

  useEffect(() => {
    const savedText = localStorage.getItem('autoSaveText');
    if (savedText) {
      setText(savedText);
    }
  }, []);

  useEffect(() => {
    if (text === '') return;

    const timerId = setTimeout(() => {
      localStorage.setItem('autoSaveText', text);
      setShowToast(true);                    
    }, 1000); 

    return () => {
      clearTimeout(timerId);
    };
  }, [text]); 

  useEffect(() => {
    if (!showToast) return;

    const toastTimer = setTimeout(() => {
      setShowToast(false); 
    }, 1000);

    return () => {
      clearTimeout(toastTimer); 
    };
  }, [showToast]); 

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        style={{ width: '100%', marginBottom: '10px' }}
        placeholder="ここに入力すると1秒後に自動保存されます..."
      />
      {showToast && (
        <div style={{
          backgroundColor: '#4CAF50', color: 'white', padding: '10px', borderRadius: '4px'
        }}>
          保存しました！
        </div>
      )}
    </div>
  );
}