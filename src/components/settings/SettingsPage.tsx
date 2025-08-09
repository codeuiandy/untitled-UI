import React, { useState } from "react";
import SettingsTabs from "./SettingsTabs";
import UserRolesSection from "./UserRolesSection";
import UserRolesTable from "./UserRolesTable";

interface SettingsPageProps {
  isMobile?: boolean;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ isMobile = false }) => {
  const [activeTab, setActiveTab] = useState("roles");

  return (
    <div className="flex-1 space-y-6 py-4 md:p-8">
      <div className="space-y-1.5 px-4">
        <h1 className="text-2xl text-gray-900">Settings</h1>
        <p className="text-gtext font-light">
          Manage your team and preferences here.
        </p>
      </div>

      <div className="overflow-x-auto px-4">
        <SettingsTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isMobile={isMobile}
        />
      </div>

      {activeTab === "roles" && (
        <div className="space-y-6">
          <UserRolesSection />
          <UserRolesTable />
        </div>
      )}

      {activeTab !== "roles" && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} settings
            coming soon...
          </p>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
