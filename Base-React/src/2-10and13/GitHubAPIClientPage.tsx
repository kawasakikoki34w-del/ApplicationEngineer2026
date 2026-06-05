import { useState } from "react";
import { RepositoryList } from "./RepositoryList";

const LANGUAGES = [
  "C",
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "Go",
  "Rust",
] as const;

type LanguageType = (typeof LANGUAGES)[number];

export function GitHubAPIClientPage() {
  const [selectedLanguage, setLanguage] = useState<LanguageType>();

  return (
    <div>
      <nav>
        {LANGUAGES.map((language) => (
          <button onClick={() => setLanguage(language)}>{language}</button>
        ))}
      </nav>
      <div>
        {
          selectedLanguage === undefined
          ? <p>言語を選択してください</p>
          : <p>{selectedLanguage}を選択中</p>
        }
      </div>
      {
        selectedLanguage === undefined
        ? <p>言語が選択されていません</p>
        : <RepositoryList language={selectedLanguage} />
      }
    </div>
  )
}