import React from "react";

interface TabsProps {
  activeTab: string;
  onChange: (tab: string) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, onChange }) => {
  const tabs = ["overview", "teams", "players", "draft"];

  return (
    <div className="bg-white rounded-lg shadow-md mb-6 p-2 flex gap-2">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
            activeTab === tab
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
