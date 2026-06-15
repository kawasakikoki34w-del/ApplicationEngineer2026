import { useState, Suspense } from 'react';
import { RepositoryList } from './RepositoryList';
export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | undefined>(undefined);
  return (
    <div>
      <button onClick={() => setSelectedLanguage("typescript")}>Typescript</button>
      <button onClick={() => setSelectedLanguage("python")}>Python</button>
      <button onClick={() => setSelectedLanguage(undefined)}>クリア</button>
      <Suspense>
        <RepositoryList selectedLanguage={selectedLanguage} />
      </Suspense>
    </div>
  )
}