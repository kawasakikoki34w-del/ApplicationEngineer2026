import type { ReactNode } from "react";
import { Greeting } from "./Greeting";

interface Props {
  name: string;
  children: ReactNode;
}

export function PageLayout(props: Props) {
  const { name, children } = props;
  return (
    <section>
      <header>
        <h1>Popular GitHub Repositories</h1>
        <span>
          <Greeting name={name} />
        </span>
      </header>
      <main>{children}</main>
    </section>
  );
}