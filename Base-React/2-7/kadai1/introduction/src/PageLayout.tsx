import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export function PageLayout(props: Props) {
    const {children} = props;
    return(
        <section>
            <header>
                <h1>Todo List</h1>
            </header>
            <main>{children}</main>
        </section>
    );
}