import React, { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import MobileHeader from "./components/layout/MobileHeader";
import SettingsPage from "./components/settings/SettingsPage";

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="md:h-screen bg-[#F9FAFB] md:flex md:overflow-hidden">
      {/* Mobile Header */}
      <MobileHeader onMenuClick={handleMobileMenuToggle} />

      {/* Sidebar */}
      <div className="hidden md:flex">
        <Sidebar activeItem="Settings" />
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
          data-testid="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`md:hidden fixed inset-y-0 overflow-y-auto left-0 z-50 w-64 bg-white transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        data-testid="mobile-sidebar"
      >
        <Sidebar activeItem="Settings" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-[#F9FAFB]">
          <SettingsPage isMobile={window.innerWidth < 768} />
        </main>
      </div>
    </div>
  );
}

export default App;