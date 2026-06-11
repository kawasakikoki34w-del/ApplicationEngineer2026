interface ProfileCardProps {
  name: string;      
  title: string;     
  bio: string;       
}

export function ProfileCard(props: ProfileCardProps) {
  const { name, title, bio } = props;

  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "8px", margin: "8px" }}>
      <h2>{name}</h2>
      <p style={{ color: "#666", fontWeight: "bold" }}>{title}</p>
      <p>{bio}</p>
    </div>
  );
}