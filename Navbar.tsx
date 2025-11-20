import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Award, Zap, Coffee } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', icon: <Home size={20} />, label: 'Home' },
    { path: '/sweetener', icon: <Award size={20} />, label: 'Awards' },
    { path: '/foaming', icon: <Zap size={20} />, label: 'Activities' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border-2 border-ink rounded-full p-2 shadow-hard-sm">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`p-3 rounded-full transition-all duration-300 ${
              isActive(item.path) 
                ? 'bg-matcha text-ink border-2 border-ink -translate-y-2' 
                : 'hover:bg-cream text-gray-600'
            }`}
            title={item.label}
          >
            {item.icon}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
