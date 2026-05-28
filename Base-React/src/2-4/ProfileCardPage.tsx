import { ProfileCard } from "./ProfileCard";

export function ProfileCardPage() {
  const profiles = [
    {
      name: "山田 太郎",
      status: "会社員",
      description: "ああああああああ",
    },
    {
      name: "佐藤 理亜久斗",
      status: "学生",
      description: "ああああああああああああああああ",
    },
  ];

  return (
    <div>
      {profiles.map(profile => (
        <ProfileCard name={profile.name} status={profile.status} description={profile.description} />
      ))}
    </div>
  );
}