import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

const MobileMenu = ({ isOpen, onClose, navigation, onLogout, isLoggedIn, userName }) => {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (label) => {
    setExpandedSections(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-[280px] sm:w-[320px] bg-white shadow-2xl z-50 flex flex-col lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <Link to="/" onClick={onClose}>
                <img src={logo} alt="SRMAP Logo" className="h-10" />
              </Link>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 py-4 flex flex-col gap-1 px-3">
              {/* Home Link */}
              <Link 
                to="/" 
                onClick={onClose}
                className="px-4 py-3 rounded-xl text-gray-800 font-medium hover:bg-srm-blue/5 hover:text-srm-blue transition-colors"
              >
                Home
              </Link>

              {/* Navigation Dropdowns */}
              {navigation.map((item, index) => (
                <div key={index} className="flex flex-col">
                  {item.dropdown ? (
                    <>
                      <button 
                        onClick={() => toggleSection(item.label)}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-800 font-medium hover:bg-srm-blue/5 hover:text-srm-blue transition-colors"
                      >
                        {item.label}
                        {expandedSections[item.label] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                      <AnimatePresence>
                        {expandedSections[item.label] && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 pl-8 py-2">
                              {item.dropdown.map((subItem, subIndex) => (
                                <Link
                                  key={subIndex}
                                  to={subItem.path}
                                  onClick={onClose}
                                  className="px-4 py-2 rounded-lg text-gray-600 text-sm hover:bg-srm-blue/5 hover:text-srm-blue transition-colors"
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path || '#'}
                      onClick={onClose}
                      className="px-4 py-3 rounded-xl text-gray-800 font-medium hover:bg-srm-blue/5 hover:text-srm-blue transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Profile Section at bottom */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/50">
              {isLoggedIn ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-srm-blue flex items-center justify-center text-white font-semibold">
                      {userName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{userName}</p>
                      <Link to="/profile" onClick={onClose} className="text-xs text-srm-blue font-medium">View Profile</Link>
                    </div>
                  </div>
                  <button 
                    onClick={() => { onClose(); onLogout(); }}
                    className="w-full py-2.5 mt-2 bg-red-50 text-red-600 font-semibold rounded-xl hover:bg-red-100 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login"
                  onClick={onClose}
                  className="w-full flex items-center justify-center py-2.5 bg-srm-blue text-white font-semibold rounded-xl hover:bg-blue-800 transition-colors"
                >
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
