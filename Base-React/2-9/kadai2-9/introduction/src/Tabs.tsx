import { useTabs } from "./useTabs";
import { AutoSaveForm } from "./AutoSaveForm";
import { OtpInput } from "./OtpInput";
export function Tabs() {
    const { currentTab, getTabProps } = useTabs(2);
    const tabsData = [
        { label: "自動保存フォーム", component: <AutoSaveForm /> },
        { label: "OTP入力フォーム", component: <OtpInput onComplete={(v) => alert(v)} /> },
    ];
    return (
        <div>
            <div role="tablist" style={{ display: "flex", gap: 8, borderBottom: "1px solid black", paddingBottom: 8 }}>
                {tabsData.map((tab, index) => {
                    const isActive = currentTab === index;
                    return (
                        <button
                            key={index}
                            {...getTabProps(index)}
                            style={{
                                cursor: "pointer",
                                border: "none",
                                backgroundColor: "transparent",
                                borderBottom: isActive ? "2px solid #007bff" : "2px solid transparent",
                                color: isActive ? "#007bff" : "black",
                                fontWeight: isActive ? "bold" : "normal"
                            }}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>
            <div role="tabpanel" style={{ margin: 20 }}>
                {tabsData[currentTab].component}
            </div>
        </div>
    )
}