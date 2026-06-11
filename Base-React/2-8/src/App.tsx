import AutoSaveForm from './components/AutoSaveForm';
import OtpInput from './components/OtpInput';
import Tabs from './components/Tabs';

export default function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>React 課題</h1>

      <section style={{ marginBottom: '40px' }}>
        <h2>課題1: 自動保存フォーム</h2>
        <AutoSaveForm />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>課題2: フォーカス管理 </h2>
        <OtpInput onComplete={(code) => console.log('6ケタコード:', code)} />
      </section> 

      <section>
        <h2>課題3: カスタムフック</h2>
        <Tabs />
      </section>
    </div>
  );
}