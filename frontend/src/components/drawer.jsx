import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Drawer = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: BookOpen, label: 'Courses', path: '/courses' },
    { icon: Award, label: 'Grades', path: '/grades' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const toggleDrawer = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div
      className={`h-screen  bg-gray-600 text-white transition-all duration-300 ${isExpanded ? 'w-64' : 'w-20'
        } flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        {isExpanded && (
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
            LMS Pro
          </h1>
        )}
        <button
          onClick={toggleDrawer}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors ml-auto"
        >
          {isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                  ? 'bg-white/20 text-white shadow-lg'
                  : 'hover:bg-white/10 text-white/80 hover:text-white'
                }`}
            >
              <Icon size={20} className="flex-shrink-0" />
              {isExpanded && (
                <span className="font-medium">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        {isExpanded ? (
          <div className="text-xs text-white/60 text-center">
            © 2024 LMS Pro
          </div>
        ) : (
          <div className="w-full h-8 bg-white/10 rounded"></div>
        )}
      </div>
    </div>
  );
};

export default Drawer;
