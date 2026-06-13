import type { CSSProperties } from 'react';
import { ProfileCard } from './ProfileCard';
export default function App() {
    return (
        <div style={appStyle}>
            <ProfileCard
                name="name1"
                title="title1"
                description="description1"
            />
            <ProfileCard
                name="name2"
                title="title2"
                description="description2"
            />
        </div>
    );
}
const appStyle: CSSProperties = {
    display: 'flex',
    gap: '20px',
    padding: '20px',
    flexDirection: 'column',
};
