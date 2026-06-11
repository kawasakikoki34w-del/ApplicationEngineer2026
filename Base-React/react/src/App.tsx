import "./App.css";
import { PageLayout } from "./PageLayout";
import { RepositoryLanguageToolbar } from "./RepositoryLanguageToolbar";
import { RepositoryList } from "./RepositoryList";

function App() {
  return (
    <PageLayout name="AkaDeMiA">
      <RepositoryLanguageToolbar />
      <RepositoryList />
    </PageLayout>
  );
}

export default App;