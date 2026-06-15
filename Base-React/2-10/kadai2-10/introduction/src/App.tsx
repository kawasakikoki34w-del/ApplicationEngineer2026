import { useState, Suspense } from 'react';
import { RepositoryList } from './RepositoryList';
import { fetchTrendingRepositories, type Repository } from './api';
const languages = ["Typescript", "JavaScript", "Python", "Rust", "Go"];
export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | undefined>(undefined);
  const [repoPromise, setRepoPromise] = useState<Promise<Repository[]>>(() => Promise.resolve([]));
  const handleLanguageChange = (lang: string | undefined) => {
    setSelectedLanguage(lang);
    if (!lang) {
      setRepoPromise(Promise.resolve([]));
    }
    else {
      setRepoPromise(fetchTrendingRepositories(lang));
    }
  }
  return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <h1 style={{ fontSize: 50, marginBottom: 20 }}>Popular GitHub Repositories</h1>
      <p style={{ marginBottom: 20 }}>Hello, AkaDeMiA!</p>
      <h2 style={{ fontSize: 25, marginBottom: 20 }}>
        {selectedLanguage ? `${selectedLanguage}が選択中` : "言語を選択してください"}
      </h2>
      <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 40 }}>
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => handleLanguageChange(lang)}
            style={{ border: "none", background: "#eeeeee", fontSize: 16, cursor: "pointer", padding: 8 }}
          >
            {lang}
          </button>
        ))}
      </div>
      <Suspense fallback={<p style={{ marginTop: 50 }}>データを取得しています</p>}>
        <RepositoryList selectedLanguage={selectedLanguage} promise={repoPromise} />
      </Suspense>
    </div>
  )
}