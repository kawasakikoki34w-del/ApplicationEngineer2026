interface Props {
  name: string;
}

export function Greeting(props: Props) {
  const { name } = props;

  return <div>Hello, {name}!</div>;
}