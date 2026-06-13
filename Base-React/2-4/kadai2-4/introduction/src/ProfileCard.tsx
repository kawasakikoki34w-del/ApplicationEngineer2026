import type { CSSProperties } from 'react';
export interface ProfileCardProps {
    name: string;
    title: string;
    description: string;
}
export function ProfileCard(props: ProfileCardProps) {
    return (
        <div style={cardStyle}>
            <h2>{props.name}</h2>
            <p style={titleStyle}>{props.title}</p>
            <p>{props.description}</p>
        </div>
    );
}
const cardStyle: CSSProperties = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    backgroundColor: '#f9f9f9',
};
const titleStyle: CSSProperties = {
    color: '#888',
    fontWeight: 'bold',
    margin: "4px 0",
};