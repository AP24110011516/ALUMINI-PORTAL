import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, LogOut, Settings, User, LayoutDashboard, ExternalLink, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfileMenu = ({ userName, avatarUrl, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: <LayoutDashboard size={16} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <User size={16} />, label: 'My Profile', path: '/profile' },
    { icon: <ExternalLink size={16} />, label: 'LinkedIn Refresh', path: '#' },
    { icon: <BookOpen size={16} />, label: 'Mentorship', path: '#' },
    { icon: <Settings size={16} />, label: 'Settings', path: '#' },
  ];

  return (
    <div className="relative z-50">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full hover:bg-black/5 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-srm-blue flex items-center justify-center text-white overflow-hidden">
          {avatarUrl ? (
            <img src={avatarUrl} alt={userName} className="w-full h-full object-cover" />
          ) : (
            <span className="font-semibold text-sm">{userName.charAt(0)}</span>
          )}
        </div>
        <span className="text-sm font-medium text-gray-700 hidden md:block">{userName}</span>
        <ChevronDown size={14} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full right-0 mt-2 w-56 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-white/20 overflow-hidden"
          >
            <div className="py-2">
              <div className="px-4 py-3 border-b border-gray-100 mb-1">
                <p className="text-sm font-semibold text-gray-800">{userName}</p>
                <p className="text-xs text-gray-500 truncate">user@alumni.srmap.edu.in</p>
              </div>
              
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-srm-blue/10 hover:text-srm-blue transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              
              <div className="h-px bg-gray-100 my-1 mx-2"></div>
              
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileMenu;
