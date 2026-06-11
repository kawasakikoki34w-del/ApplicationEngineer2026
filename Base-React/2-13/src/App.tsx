import "./App.css";
import { PageLayout } from "./PageLayout";
import { RepositoryLanguageToolbar } from "./components/RepositoryLanguageToolbar";
import RepositoryDetail from "./components/RepositoryDetail"
import { RepositoryList } from "./RepositoryList";
import { useState, Suspense,use } from "react";
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useParams
} from "react-router-dom";
import { fetchRepositoryDetail, type Repository } from "./tools/api";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PageLayout name="AkaDeMiA"><Outlet /></PageLayout>,
    children: [
      { index: true, element: <RepositoryListPage /> },
      { path: "/repositories/:owner/:name", element: <RepositoryDetailPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}


const promiseCache = new Map<string, Promise<Repository>>()

function getPromise(owner: string,name:string): Promise<Repository> {
  if (!promiseCache.has(owner+"/"+name)) {
    promiseCache.set(owner+"/"+name, fetchRepositoryDetail(owner,name))
  }
  return promiseCache.get(owner+"/"+name)!
}


function RepositoryDetailPage() {
  const { owner, name } = useParams()
  if (!owner || !name) throw new Error("what")
  const promise = getPromise(owner, name)
  const data = use(promise)
  console.log(data)
  return (
    <Suspense>
      <RepositoryDetail properties={data} />
    </Suspense>
  ) 
}

function RepositoryListPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | undefined>(undefined)
  return (
    <div>
      <RepositoryLanguageToolbar selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage} />
      <Suspense fallback={[]}>
        <RepositoryList language={selectedLanguage} />
      </Suspense>
    </div>
  );
}