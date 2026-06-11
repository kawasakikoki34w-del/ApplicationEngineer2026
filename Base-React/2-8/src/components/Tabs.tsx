import { useTabs } from '../hooks/useTabs';

const TAB_DATA = [
  { id: 'profile', label: 'プロフィール', content: 'プロフィールの設定画面' },
  { id: 'account', label: 'アカウント', content: 'アカウントの設定画面。' },
  { id: 'notifications', label: '通知', content: '通知の設定画面。' },
];

const TAB_IDS = TAB_DATA.map((tab) => tab.id);

export default function Tabs() {
  const { currentTabId, selectTab, handleKeyDown } = useTabs(TAB_IDS);

  const currentContent = TAB_DATA.find((tab) => tab.id === currentTabId)?.content;

  return (
    <div>
      <div 
        role="tablist" 
        onKeyDown={handleKeyDown}
        style={{ display: 'flex', gap: '4px', borderBottom: '2px solid #ccc' }}
      >
        {TAB_DATA.map((tab) => {
          const isSelected = currentTabId === tab.id;

          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectTab(tab.id)}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                backgroundColor: isSelected ? '#eee' : 'transparent',
                color: isSelected ? '#000' : 'inherit',
                border: 'none',
                borderBottom: isSelected ? '2px solid blue' : 'none',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div 
        role="tabpanel" 
        style={{ padding: '20px', border: '1px solid #ccc', borderTop: 'none' }}
      >
        {currentContent}
      </div>
    </div>
  );
}