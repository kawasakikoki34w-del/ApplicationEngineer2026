import { useState } from "react";
import { LanguageFilterButton } from "./components/LanguageFilterButton";

export function RepositoryLanguageToolbar() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | undefined>(undefined);
  const languages = ["TypeScript", "JavaScript", "Python", "Rust", "Go"];

  function handleSelect(pressedLanguage: string) {
    setSelectedLanguage(pressedLanguage)
  }

  return (
    <section>
      <h2>{selectedLanguage === undefined ? "表示する言語を選択" : `${selectedLanguage}が選択中`}</h2>
      <div>
        {languages.map((language) => (
          <LanguageFilterButton
            key={language}
            language={language}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </section>
  );
}