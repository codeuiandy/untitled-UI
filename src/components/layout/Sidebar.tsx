import React from "react";
import {
  Home,
  LayoutDashboard,
  FolderOpen,
  CheckSquare,
  BarChart3,
  Users,
  HelpCircle,
  Settings,
  BarChart2,
  Layers,
  Flag,
  Chrome,
  LogOut,
  Search,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { Input } from "../ui/input";

interface SidebarProps {
  activeItem?: string;
}

const navigationItems = [
  { name: "Home", icon: Home, href: "#", count: null },
  { name: "Dashboard", icon: BarChart2, href: "#", count: 10 },
  { name: "Projects", icon: Layers, href: "#", count: null },
  { name: "Tasks", icon: CheckSquare, href: "#", count: null },
  { name: "Reporting", icon: Flag, href: "#", count: null },
  { name: "Users", icon: Users, href: "#", count: null },
  { name: "Support", icon: Chrome, href: "#", count: null },
  { name: "Settings", icon: Settings, href: "#", count: null },
];

const Sidebar: React.FC<SidebarProps> = ({ activeItem = "Settings" }) => {
  return (
    <div className="md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow pt-5 bg-white border-r border-gray-200">
        <div className="flex items-center flex-shrink-0 px-4">
          <div className="flex items-center gap-x-1.5">
            <div className="w-8 h-8">
              <img src="/logo.png" />
            </div>
            <span className="text-xl text-btext">Untitled UI</span>
          </div>
        </div>

        <div className="px-4 mt-4">
          <div className="flex items-center px-3 rounded-md border-gray-200 bg-white border shadow-sm focus-within:border-primary/50 focus-within:shadow-md">
            <Search className="h-4 w-4 text-gray-500" />
            <input
              className="text-sm p-2 max-w-md border-0 font-light focus:outline-none"
              placeholder="Search user"
            />
          </div>
        </div>

        <div className="mt-4 flex-grow flex flex-col gap-6">
          <nav className="flex-1 px-2 space-y-1">
            {navigationItems.map((item) => {
              const isActive = item.name === activeItem;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-gray-50 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <item.icon
                    className={cn(
                      "mr-3 h-5 w-5",
                      isActive ? "text-gray-500" : "text-gray-500"
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                  {item.count && (
                    <span className="ml-auto bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                      {item.count}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex-shrink-0 p-4 border-t border-gray-200">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-gray-900 mb-2">
                New features available!
              </div>
              <div className="text-sm text-gray-500 mb-3 font-normal">
                Check out the new dashboard view. Pages now load faster.
              </div>
              <div className="relative">
                <img
                  src="./sidebar-banner.png"
                  alt="Feature preview"
                  className="w-full h-32 object-cover rounded-md mb-3"
                />
                <img
                  src="./icons/play-button.png"
                  alt="Feature preview"
                  className="size-12 absolute bottom-2 left-2"
                />
              </div>
              <div className="flex space-x-2">
                <button className="text-xs text-gray-500 hover:text-gray-700">
                  Dismiss
                </button>
                <button className="text-xs text-primary hover:text-gray-700">
                  What's new?
                </button>
              </div>
            </div>

            <div className="flex w-full items-center mt-5 p-2 hover:bg-gray-50 cursor-pointer border-t border-zinc-100">
              <img
                src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
                alt="Olivia Rhye"
                className="w-8 h-8 rounded-full"
              />
              <div className="ml-3 flex-1">
                <div className="text-sm font-medium text-gray-900">
                  Olivia Rhye
                </div>
                <div className="text-xs text-gray-500">
                  olivia@untitledui.com
                </div>
              </div>
              <button className="p-2">
                <LogOut className="size-4 text-gray-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
