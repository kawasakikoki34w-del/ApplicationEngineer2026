import {
  Link,
  Outlet,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import './App.css'
import { ProfileCardPage } from "./2-4/ProfileCardPage";
import { TodoListPage } from "./2-6/TodoListPage";
import { ContactFormPage } from "./2-6/ContactFormPage";
import { AutoSaveFormPage } from "./2-8/AutoSaveFormPage";
import { ManageFocusPage } from "./2-8/ManageFocusPage";
import { CustomHookPage } from "./2-8/CustomHookPage";
import { GitHubAPIClientPage } from "./2-10and13/GitHubAPIClientPage";
import { ConfigureRouterPage } from "./2-10and13/ConfigureRouterPage";
import type { CSSProperties } from "react";
import { RepositoryDetailPage } from "./2-10and13/RepositoryDetailPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "exercise2-4", element: <ProfileCardPage /> },
      { path: "exercise2-6-1", element: <TodoListPage /> },
      { path: "exercise2-6-2", element: <ContactFormPage /> },
      { path: "exercise2-8-1", element: <AutoSaveFormPage />},
      { path: "exercise2-8-2", element: <ManageFocusPage /> },
      { path: "exercise2-8-3", element: <CustomHookPage /> },
      { path: "exercise2-10", element: <GitHubAPIClientPage /> },
      { path: "exercise2-13", element: <ConfigureRouterPage /> },
      { path: "repositories/:owner/:name", element: <RepositoryDetailPage /> }
    ],
  }
]);

function App() {
  return <RouterProvider router={router} />
}

function Layout() {
  return (
    <main>
      <header style={{marginBottom: "50px"}}>
        <h1>Base-React</h1>
        <Link to="/">ホーム</Link>
      </header>
      <Outlet />
    </main>
  );
}


  const numberList = [
    "2-4",
    "2-6-1",
    "2-6-2",
    "2-8-1",
    "2-8-2",
    "2-8-3",
    "2-10",
    "2-13",
  ];

function HomePage() {
  return (
    <div style={layout}>
      {numberList.map((n) => (
        <Link to={`exercise${n}`} style={link}>
          <div style={linkTextWrapper}>
            {n}
          </div>
        </Link>
      ))}
    </div>
  );
}

const layout: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr 1fr",
  gap: "20px",
  margin: "20px",
};

const link: CSSProperties = {
  textDecoration: "none",
  display: "inline-block",
  color: "inherit",
};

const linkTextWrapper: CSSProperties = {
  aspectRatio: "5/1",
  border: "2px solid grey",
  borderRadius: "10000px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

export default App
