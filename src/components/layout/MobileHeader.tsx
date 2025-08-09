import React from 'react';
import { Menu } from 'lucide-react';
import { Button } from '../ui/button';

interface MobileHeaderProps {
  onMenuClick: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ onMenuClick }) => {
  return (
    <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-1.5">
        <div className="w-8 h-8">
          <img src='/logo.png' />
        </div>
        <span className="text-xl text-btext">Untitled UI</span>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuClick}
        className="p-2"
        data-testid="mobile-menu-button"
      >
        <img src='/icons/menu-2.svg' className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default MobileHeader;