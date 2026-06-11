import { ProfileCard } from "./ProfileCard";

export default function App() {
  return (
    <div>
      <h1>メンバー紹介</h1>
      
      {/* パターン1: エンジニア */}
      <ProfileCard 
        name="山田 太郎" 
        title="Frontend Engineer" 
        bio="TypeScriptとReactが大好きです。休日は個人開発をしています。" 
      />

      {/* パターン2: デザイナー */}
      <ProfileCard 
        name="佐藤 アリス" 
        title="UI/UX Designer" 
        bio="使いやすさと美しさを両立するデザインを追求しています。" 
      />

      {/* パターン3: マネージャー */}
      <ProfileCard 
        name="鈴木 一郎" 
        title="Project Manager" 
        bio="チームの生産性を最大化するのが私の仕事です。趣味はサウナアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアアア。" 
      />
    </div>
  );
}