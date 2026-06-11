import type { CSSProperties } from "react";
import { ProfileCard } from "./ProfileCard";

interface Profile {
    id: string;
    name: string;
    title: string;
    intro: string;
}

const profiles: Profile[] = [
    {
        id : "p01",
        name: "たろう",
        title: "大学生",
        intro: "あああああああああああああああああああああああああ"
    },
    {
        id : "p02",
        name: "じろう",
        title: "高校生",
        intro: "いいいいいいいいいいいいいいいいいいいいいいいいい"
    },
    {
        id : "p03",
        name: "さぶろう",
        title: "中学生",
        intro: "ううううううううううううううううううううううううう"
    }
];

export function ProfileList() {
    return (
        <div style={list}>
            {profiles.map((profile) => (
                <ProfileCard
                key={profile.id}
                name={profile.name}
                title={profile.title}
                intro={profile.intro}
                />
            ))}
        </div>
    );
}

const list: CSSProperties = {
  padding: "24px 0",
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr 1fr 1fr",
}