import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const NavDropdown = ({ title, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="flex items-center gap-1 text-[18px] font-medium tracking-[0.2px] text-gray-800 hover:text-srm-blue transition-colors px-3 py-2 group">
        {title}
        <ChevronDown 
          size={16} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-srm-blue' : 'text-gray-500'}`} 
        />
        {/* Hover underline animation */}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-srm-blue transition-all duration-300 group-hover:w-full"></span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 mt-1 w-60 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-white/20 overflow-hidden z-50"
          >
            <div className="py-2">
              {items.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="block px-4 py-2.5 text-[16px] text-gray-700 hover:bg-srm-blue/10 hover:text-srm-blue transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavDropdown;
