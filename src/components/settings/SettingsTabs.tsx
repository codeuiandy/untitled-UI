import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

interface SettingsTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  isMobile?: boolean;
}

const settingsTabs = [
  { value: 'details', label: 'My details' },
  { value: 'profile', label: 'Profile' },
  { value: 'password', label: 'Password' },
  { value: 'team', label: 'Team' },
  { value: 'plan', label: 'Plan' },
  { value: 'roles', label: 'Roles' },
  { value: 'notifications', label: 'Notifications' },
  { value: 'integrations', label: 'Integrations' },
  { value: 'api', label: 'API' },
];

const SettingsTabs: React.FC<SettingsTabsProps> = ({ 
  activeTab, 
  onTabChange, 
  isMobile = false 
}) => {
  return (
    <div className="flex w-max bg-white border border-[#D0D5DD] rounded-lg">
      {settingsTabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onTabChange(tab.value)}
          className={`flex-shrink-0 px-4 py-2 text-sm transition-colors border border-t-0 border-b-0 border-l-0 border-r-[#D0D5DD] ${
            activeTab === tab.value
              ? 'bg-[#F9FAFB] text-[#1D2939] shadow-sm'
              : 'text-[#344054] hover:text-[#1D2939]'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default SettingsTabs;